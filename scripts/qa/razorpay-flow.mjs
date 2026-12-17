// Verifies the Razorpay integration path against mock endpoints (no real money, no real keys).
// Requires a dev server started with:
//   VITE_RAZORPAY_KEY_ID=rzp_test_dummy
//   VITE_RAZORPAY_ORDER_ENDPOINT=http://127.0.0.1:5174/__mock/order
//   VITE_RAZORPAY_VERIFY_ENDPOINT=http://127.0.0.1:5174/__mock/verify
// Usage: node scripts/qa/razorpay-flow.mjs
import { chromium } from 'playwright-core';

const base = 'http://127.0.0.1:5174';
const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function runScenario(name, { verifyOk }) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  await ctx.addInitScript(() => {
    sessionStorage.setItem('aurelle-loader-seen', '1');
    localStorage.setItem(
      'aurelle-shop-v1',
      JSON.stringify({
        state: {
          cart: [{ key: 'midnight-oud__classic', productId: 'midnight-oud', sizeId: 'classic', quantity: 1 }],
          wishlist: [],
          orders: [],
          user: null,
          subscribers: [],
        },
        version: 1,
      }),
    );
    // Minimal stand-in for Razorpay Checkout so the flow can be exercised offline.
    window.__razorpayOptions = null;
    window.Razorpay = class {
      constructor(options) {
        window.__razorpayOptions = options;
        this.handlers = {};
      }
      on(event, handler) {
        this.handlers[event] = handler;
      }
      open() {
        const opts = window.__razorpayOptions;
        if (opts.order_id !== 'order_mock_123') return;
        setTimeout(() => {
          opts.handler({
            razorpay_order_id: opts.order_id,
            razorpay_payment_id: 'pay_mock_456',
            razorpay_signature: 'sig_mock_789',
          });
        }, 80);
      }
    };
  });
  const page = await ctx.newPage();
  const calls = { order: null, verify: null };
  await page.route('**/__mock/order', async (route) => {
    calls.order = JSON.parse(route.request().postData() || '{}');
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ id: 'order_mock_123', amount: calls.order.amount, currency: 'INR' }),
    });
  });
  await page.route('**/__mock/verify', async (route) => {
    calls.verify = JSON.parse(route.request().postData() || '{}');
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(verifyOk ? { verified: true } : { verified: false }),
    });
  });

  await page.goto(base + '/checkout', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  const razor = page.locator('input[name="payment-method"][value="razorpay"]');
  const disabled = await razor.isDisabled();
  const body = await page.locator('body').innerText();
  if (disabled) throw new Error('Razorpay option is still disabled even though env vars are set');
  if (/Not configured/i.test(body)) throw new Error('"Not configured" badge should be gone when env vars are set');

  await page.fill('#checkout-name', 'Ananya Mehta');
  await page.fill('#checkout-email', 'ananya@example.com');
  await page.fill('#checkout-phone', '9876543210');
  await page.fill('#checkout-address', '14 Rosewood Lane, Bandra West');
  await page.fill('#checkout-pincode', '400050');
  await page.fill('#checkout-city', 'Mumbai');
  const stateTag = await page.locator('#checkout-state').evaluate((el) => el.tagName);
  if (stateTag === 'SELECT') await page.selectOption('#checkout-state', { label: 'Maharashtra' }).catch(() => page.selectOption('#checkout-state', 'Maharashtra'));
  else await page.fill('#checkout-state', 'Maharashtra');

  await page.locator('label:has(input[name="payment-method"][value="razorpay"])').click();
  await page.waitForTimeout(300);
  const submit = page.locator('form:has(#checkout-name) button[type="submit"]');
  await submit.scrollIntoViewIfNeeded();
  const submitLabel = await submit.innerText();
  if (!/Pay Securely/i.test(submitLabel)) throw new Error(`submit button should say Pay Securely, got "${submitLabel}"`);

  await submit.click();

  if (verifyOk) {
    await page.waitForURL((url) => url.pathname.startsWith('/order-confirmation/'), { timeout: 8000 });
    await page.waitForTimeout(1000);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('aurelle-shop-v1') || '{}'));
    const order = stored?.state?.orders?.[0];
    // Midnight Oud Classic ₹1,199 + ₹99 standard shipping (below the ₹1,499 free-shipping threshold) → paise
    const expectedAmount = (1199 + 99) * 100;
    const checks = {
      orderCallAmount: calls.order?.amount === expectedAmount,
      orderCallCurrency: calls.order?.currency === 'INR',
      orderCallReceipt: /^AUR-/.test(calls.order?.receipt || ''),
      verifyGotPaymentId: calls.verify?.razorpay_payment_id === 'pay_mock_456',
      verifyGotOrderId: calls.verify?.razorpay_order_id === 'order_mock_123',
      verifyGotSignature: calls.verify?.razorpay_signature === 'sig_mock_789',
      verifyGotAurelleId: calls.verify?.orderId === calls.order?.receipt,
      orderSavedPaid: order?.paymentMethod === 'razorpay' && order?.paymentStatus === 'paid' && order?.paymentId === 'pay_mock_456',
      cartCleared: stored.state.cart.length === 0,
      confirmationHeading: /Thank you, Ananya/i.test(await page.locator('body').innerText()),
    };
    console.log(name, JSON.stringify(checks, null, 2));
    if (Object.values(checks).some((value) => !value)) throw new Error('Razorpay success-path checks failed');
  } else {
    await page.waitForTimeout(1800);
    const text = await page.locator('body').innerText();
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('aurelle-shop-v1') || '{}'));
    const checks = {
      stillOnCheckout: new URL(page.url()).pathname === '/checkout',
      errorShown: /could not verify|contact hello@aurellecandles\.in/i.test(text),
      noOrderSaved: stored.state.orders.length === 0,
      cartIntact: stored.state.cart.length === 1,
      submitReEnabled: !(await submit.isDisabled()),
    };
    console.log(name, JSON.stringify(checks, null, 2));
    if (Object.values(checks).some((value) => !value)) throw new Error('Razorpay failure-path checks failed');
  }
  await ctx.close();
}

let failed = false;
try {
  await runScenario('success path', { verifyOk: true });
} catch (error) {
  failed = true;
  console.log('FAIL success path:', error.message);
}
try {
  await runScenario('verification-failure path', { verifyOk: false });
} catch (error) {
  failed = true;
  console.log('FAIL failure path:', error.message);
}
await browser.close();
process.exitCode = failed ? 1 : 0;
