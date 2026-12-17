/**
 * Razorpay integration layer.
 *
 * Online payments stay switched off until real credentials are supplied through
 * environment variables. Nothing here should be treated as a working payment
 * flow until it has been configured and tested end-to-end with a backend that
 * creates orders and verifies signatures.
 *
 * Required environment variables (see .env.example):
 *   VITE_RAZORPAY_KEY_ID              – Razorpay Key ID (rzp_test_… / rzp_live_…)
 *   VITE_RAZORPAY_ORDER_ENDPOINT      – POST endpoint that creates a Razorpay order
 *                                       and returns { id, amount, currency }
 *   VITE_RAZORPAY_VERIFY_ENDPOINT     – POST endpoint that verifies the payment signature
 *
 * Never put RAZORPAY_KEY_SECRET in a VITE_ variable; it belongs on the server
 * (for example in a Supabase Edge Function).
 */

export const paymentConfig = {
  keyId: (import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined)?.trim() ?? '',
  orderEndpoint: (import.meta.env.VITE_RAZORPAY_ORDER_ENDPOINT as string | undefined)?.trim() ?? '',
  verifyEndpoint: (import.meta.env.VITE_RAZORPAY_VERIFY_ENDPOINT as string | undefined)?.trim() ?? '',
};

export const isRazorpayConfigured = Boolean(
  paymentConfig.keyId && paymentConfig.orderEndpoint && paymentConfig.verifyEndpoint,
);

interface RazorpaySuccess {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  notes: Record<string, string>;
  theme: { color: string };
  handler: (response: RazorpaySuccess) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (payload: { error?: { description?: string } }) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

let scriptPromise: Promise<boolean> | null = null;

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<boolean>((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => {
      scriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });
  return scriptPromise;
}

export interface CheckoutCustomer {
  name: string;
  email: string;
  phone: string;
}

export interface RazorpayCheckoutInput {
  orderId: string;
  amountInRupees: number;
  customer: CheckoutCustomer;
}

export interface RazorpayCheckoutResult {
  paymentId: string;
  orderId: string;
}

/**
 * Creates a Razorpay order via your backend, opens Razorpay Checkout and verifies
 * the payment signature server-side. Throws a user-safe Error on any failure.
 */
export async function startRazorpayCheckout({
  orderId,
  amountInRupees,
  customer,
}: RazorpayCheckoutInput): Promise<RazorpayCheckoutResult> {
  if (!isRazorpayConfigured) {
    throw new Error('Online payments are not configured for this store yet.');
  }

  const loaded = await loadRazorpayScript();
  if (!loaded || !window.Razorpay) {
    throw new Error('We could not load the payment window. Please check your connection or choose Cash on Delivery.');
  }

  let gatewayOrder: { id: string; amount: number; currency: string };
  try {
    const response = await fetch(paymentConfig.orderEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: Math.round(amountInRupees * 100),
        currency: 'INR',
        receipt: orderId,
      }),
    });
    if (!response.ok) throw new Error('order-create-failed');
    gatewayOrder = (await response.json()) as { id: string; amount: number; currency: string };
    if (!gatewayOrder?.id) throw new Error('order-create-failed');
  } catch {
    throw new Error('We could not start the online payment. Please try again or choose Cash on Delivery.');
  }

  return new Promise<RazorpayCheckoutResult>((resolve, reject) => {
    const razorpay = new window.Razorpay!({
      key: paymentConfig.keyId,
      amount: gatewayOrder.amount,
      currency: gatewayOrder.currency ?? 'INR',
      name: 'Aurelle Candles',
      description: `Order ${orderId}`,
      order_id: gatewayOrder.id,
      prefill: {
        name: customer.name,
        email: customer.email,
        contact: customer.phone,
      },
      notes: { aurelle_order_id: orderId },
      theme: { color: '#35271F' },
      handler: async (payment) => {
        try {
          const verify = await fetch(paymentConfig.verifyEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...payment, orderId }),
          });
          const result = (await verify.json().catch(() => ({}))) as { verified?: boolean };
          if (!verify.ok || !result.verified) throw new Error('verification-failed');
          resolve({ paymentId: payment.razorpay_payment_id, orderId });
        } catch {
          reject(
            new Error(
              'Your payment may have gone through, but we could not verify it. Please contact hello@aurellecandles.in with your order reference before retrying.',
            ),
          );
        }
      },
      modal: {
        ondismiss: () => reject(new Error('Payment was cancelled. Your bag is still saved — you can try again whenever you are ready.')),
      },
    });

    razorpay.on('payment.failed', (payload) => {
      reject(new Error(payload.error?.description || 'The payment could not be completed. Please try another method.'));
    });

    razorpay.open();
  });
}
