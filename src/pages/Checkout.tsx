import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Banknote,
  Check,
  ChevronRight,
  CreditCard,
  Gift,
  Info,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
  X,
} from 'lucide-react';
import { useCartDetails } from '../hooks/useCart';
import { isRazorpayConfigured, startRazorpayCheckout } from '../lib/payments';
import { usePageMeta } from '../lib/seo';
import {
  COD_HANDLING_FEE,
  FREE_SHIPPING_THRESHOLD,
  INDIAN_STATES,
  STANDARD_SHIPPING_FEE,
  applyPromoCode,
  cn,
  formatINR,
  generateOrderId,
  isValidEmail,
  isValidIndianPhone,
  isValidPincode,
} from '../lib/utils';
import { useShopStore, type Order, type OrderCustomer, type PaymentMethod } from '../store/shopStore';
import { Button } from '../components/ui/Button';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { EASE_LUX } from '../components/ui/Reveal';

interface FormState {
  name: string;
  email: string;
  phone: string;
  address: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  giftNote: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  address: '',
  landmark: '',
  city: '',
  state: '',
  pincode: '',
  giftNote: '',
};

function validateForm(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!isValidEmail(form.email)) errors.email = 'Enter a valid email so we can send your order updates.';
  if (!isValidIndianPhone(form.phone)) errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (form.address.trim().length < 8) errors.address = 'Please enter your full street address.';
  if (form.city.trim().length < 2) errors.city = 'Please enter your city.';
  if (!form.state) errors.state = 'Please select your state.';
  if (!isValidPincode(form.pincode)) errors.pincode = 'Enter a valid 6-digit PIN code.';
  return errors;
}

export default function Checkout() {
  usePageMeta('Secure Checkout', 'Complete your Aurelle Candles order with Cash on Delivery or online payment.');

  const navigate = useNavigate();
  const { items, subtotal, amountForFreeShipping, freeShippingProgress } = useCartDetails();
  const updateQuantity = useShopStore((state) => state.updateQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const clearCart = useShopStore((state) => state.clearCart);
  const addOrder = useShopStore((state) => state.addOrder);
  const user = useShopStore((state) => state.user);
  const setUser = useShopStore((state) => state.setUser);

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoMessage, setPromoMessage] = useState<{ tone: 'error' | 'success'; text: string } | null>(null);
  const [processing, setProcessing] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Prefill contact details for signed-in shoppers and keep the email in sync.
  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      name: prev.name || user.name,
      email: prev.email || user.email,
    }));
  }, [user]);

  // If the bag is edited so the subtotal drops below the promo minimum, drop the promo.
  useEffect(() => {
    if (!appliedPromo) return;
    const result = applyPromoCode(appliedPromo.code, subtotal);
    if (!result.ok) {
      setAppliedPromo(null);
      setPromoMessage({ tone: 'error', text: `${appliedPromo.code} was removed — ${result.message}` });
    } else if (result.discount !== appliedPromo.discount) {
      setAppliedPromo({ code: result.promo.code, discount: result.discount });
    }
  }, [subtotal, appliedPromo]);

  const discount = appliedPromo?.discount ?? 0;
  const merchandiseTotal = Math.max(0, subtotal - discount);
  const shipping = items.length === 0 ? 0 : merchandiseTotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const codFee = paymentMethod === 'cod' ? COD_HANDLING_FEE : 0;
  const total = merchandiseTotal + shipping + codFee;

  const invalidFieldCount = useMemo(() => Object.keys(validateForm(form)).length, [form]);

  const updateField = (field: keyof FormState, value: string) => {
    const next = { ...form, [field]: value };
    if (field === 'pincode') next.pincode = value.replace(/\D/g, '').slice(0, 6);
    if (field === 'phone') next.phone = value.replace(/[^\d+\s-]/g, '').slice(0, 14);
    setForm(next);
    setSubmitError(null);
    if (touched[field]) {
      const fieldError = validateForm(next)[field];
      setErrors((prev) => ({ ...prev, [field]: fieldError }));
    }
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateForm(form)[field];
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const handleApplyPromo = () => {
    const result = applyPromoCode(promoInput, subtotal);
    if (!result.ok) {
      setAppliedPromo(null);
      setPromoMessage({ tone: 'error', text: result.message });
      return;
    }
    setAppliedPromo({ code: result.promo.code, discount: result.discount });
    setPromoMessage({ tone: 'success', text: `${result.promo.code} applied — ${result.promo.label}.` });
    setPromoInput('');
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoMessage(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateForm(form);
    setErrors(validation);
    setTouched({
      name: true,
      email: true,
      phone: true,
      address: true,
      city: true,
      state: true,
      pincode: true,
    });

    if (Object.keys(validation).length > 0) {
      const firstInvalid = (['name', 'email', 'phone', 'address', 'city', 'state', 'pincode'] as const).find(
        (field) => validation[field],
      );
      if (firstInvalid) {
        document.getElementById(`checkout-${firstInvalid}`)?.focus();
      }
      return;
    }

    if (items.length === 0) return;

    const orderId = generateOrderId();
    const customer: OrderCustomer = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      landmark: form.landmark.trim() || undefined,
      city: form.city.trim(),
      state: form.state,
      pincode: form.pincode.trim(),
    };

    const orderItems = items.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      sizeLabel: item.size.label,
      sizeWeight: item.size.weight,
      image: item.product.images[0].src,
      price: item.size.price,
      quantity: item.quantity,
    }));

    const baseOrder: Omit<Order, 'paymentMethod' | 'paymentStatus' | 'paymentId'> = {
      id: orderId,
      createdAt: new Date().toISOString(),
      items: orderItems,
      subtotal,
      discount,
      shipping,
      codFee,
      total,
      promoCode: appliedPromo?.code,
      customer,
      status: 'Confirmed',
      giftNote: form.giftNote.trim() || undefined,
    };

    if (paymentMethod === 'razorpay') {
      if (!isRazorpayConfigured) {
        setSubmitError('Online payments are not configured for this store yet. Please choose Cash on Delivery.');
        return;
      }
      setProcessing(true);
      try {
        const result = await startRazorpayCheckout({
          orderId,
          amountInRupees: total,
          customer: { name: customer.name, email: customer.email, phone: customer.phone },
        });
        addOrder({ ...baseOrder, paymentMethod: 'razorpay', paymentStatus: 'paid', paymentId: result.paymentId });
        if (!user) setUser({ name: customer.name, email: customer.email });
        clearCart();
        navigate(`/order-confirmation/${orderId}`, { replace: true });
      } catch (error) {
        setSubmitError(
          error instanceof Error
            ? error.message
            : 'We could not complete the online payment. Please try again or choose Cash on Delivery.',
        );
        setProcessing(false);
      }
      return;
    }

    // Cash on Delivery — creates a local order in this browser.
    addOrder({ ...baseOrder, paymentMethod: 'cod', paymentStatus: 'pending' });
    if (!user) setUser({ name: customer.name, email: customer.email });
    clearCart();
    navigate(`/order-confirmation/${orderId}`, { replace: true });
  };

  // Empty bag state
  if (items.length === 0) {
    return (
      <div className="bg-ivory">
        <section className="shell flex min-h-[72svh] flex-col items-center justify-center pb-20 pt-36 text-center sm:pt-44">
          <span className="flex size-20 items-center justify-center rounded-full bg-cream" aria-hidden="true">
            <ShoppingBag className="size-7 text-brown" strokeWidth={1.1} />
          </span>
          <p className="eyebrow mt-7 justify-center text-brown">Checkout</p>
          <h1 className="mt-4 font-serif text-[2.5rem] font-medium leading-[1.03] tracking-[-0.015em] text-ink sm:text-[3.2rem]">
            Your bag is feeling <em className="font-light italic text-brown">a little empty.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm font-light leading-[1.85] text-muted">
            Add a candle or two to your bag and we’ll have your order on its way in no time.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Button to="/shop" arrow magnetic>
              Explore the Collection
            </Button>
            <Button to="/collections" variant="outline" arrow magnetic>
              Browse Collections
            </Button>
          </div>
        </section>
      </div>
    );
  }

  const fieldClass = (field: keyof FormState) => cn('field', errors[field] && touched[field] && 'border-[#a6503f]');

  const renderError = (field: keyof FormState) =>
    touched[field] && errors[field] ? (
      <p id={`checkout-${field}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-snug text-clay">
        <Info className="mt-0.5 size-3 shrink-0" strokeWidth={1.8} aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null;

  const ariaProps = (field: keyof FormState) => ({
    'aria-invalid': Boolean(touched[field] && errors[field]),
    'aria-describedby': touched[field] && errors[field] ? `checkout-${field}-error` : undefined,
  });

  return (
    <div className="bg-ivory">
      <div className="shell pb-20 pt-28 sm:pt-32 lg:pt-36">
        {/* Breadcrumb + heading */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight className="size-3" strokeWidth={1.6} aria-hidden="true" />
          <Link to="/shop" className="transition-colors hover:text-ink">
            Shop
          </Link>
          <ChevronRight className="size-3" strokeWidth={1.6} aria-hidden="true" />
          <span className="text-ink">Checkout</span>
        </nav>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-brown">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Almost There
            </p>
            <h1 className="mt-4 font-serif text-[2.5rem] font-medium leading-[1.0] tracking-[-0.015em] text-ink sm:text-[3.2rem]">
              Secure <em className="font-light italic text-brown">Checkout</em>
            </h1>
          </div>
          <p className="inline-flex items-center gap-2 text-[11.5px] font-light text-muted">
            <Lock className="size-3.5 text-brown" strokeWidth={1.6} aria-hidden="true" />
            Your details stay private and are stored only on this device in preview mode.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left: details */}
          <div className="space-y-10 lg:col-span-7">
            {/* Contact */}
            <section aria-labelledby="checkout-contact-heading">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-[1.15rem] italic text-gold">01</span>
                <h2 id="checkout-contact-heading" className="font-serif text-[1.75rem] leading-none text-ink">
                  Contact Details
                </h2>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-name" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Ananya Mehta"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    onBlur={() => handleBlur('name')}
                    className={fieldClass('name')}
                    {...ariaProps('name')}
                  />
                  {renderError('name')}
                </div>
                <div>
                  <label htmlFor="checkout-email" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    onBlur={() => handleBlur('email')}
                    className={fieldClass('email')}
                    {...ariaProps('email')}
                  />
                  {renderError('email')}
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                    Mobile Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    onBlur={() => handleBlur('phone')}
                    className={fieldClass('phone')}
                    {...ariaProps('phone')}
                  />
                  {renderError('phone')}
                </div>
              </div>
            </section>

            {/* Shipping address */}
            <section aria-labelledby="checkout-address-heading">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-[1.15rem] italic text-gold">02</span>
                <h2 id="checkout-address-heading" className="font-serif text-[1.75rem] leading-none text-ink">
                  Shipping Address
                </h2>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-address" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                    Street Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    autoComplete="address-line1"
                    placeholder="Flat / house number, building, street, area"
                    value={form.address}
                    onChange={(event) => updateField('address', event.target.value)}
                    onBlur={() => handleBlur('address')}
                    className={fieldClass('address')}
                    {...ariaProps('address')}
                  />
                  {renderError('address')}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-landmark" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                    Landmark <span className="font-normal normal-case tracking-normal text-muted">(optional)</span>
                  </label>
                  <input
                    id="checkout-landmark"
                    type="text"
                    autoComplete="address-line2"
                    placeholder="Near a park, metro station, etc."
                    value={form.landmark}
                    onChange={(event) => updateField('landmark', event.target.value)}
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-pincode" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                    PIN Code
                  </label>
                  <input
                    id="checkout-pincode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    placeholder="6-digit PIN code"
                    value={form.pincode}
                    onChange={(event) => updateField('pincode', event.target.value)}
                    onBlur={() => handleBlur('pincode')}
                    className={fieldClass('pincode')}
                    {...ariaProps('pincode')}
                  />
                  {renderError('pincode')}
                </div>
                <div>
                  <label htmlFor="checkout-city" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="e.g. Mumbai"
                    value={form.city}
                    onChange={(event) => updateField('city', event.target.value)}
                    onBlur={() => handleBlur('city')}
                    className={fieldClass('city')}
                    {...ariaProps('city')}
                  />
                  {renderError('city')}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-state" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                    State
                  </label>
                  <div className="relative">
                    <select
                      id="checkout-state"
                      autoComplete="address-level1"
                      value={form.state}
                      onChange={(event) => {
                        updateField('state', event.target.value);
                        setTouched((prev) => ({ ...prev, state: true }));
                        setErrors((prev) => ({ ...prev, state: undefined }));
                      }}
                      onBlur={() => handleBlur('state')}
                      className={cn(fieldClass('state'), 'cursor-pointer appearance-none pr-10', !form.state && 'text-muted/70')}
                      {...ariaProps('state')}
                    >
                      <option value="">Select your state</option>
                      {INDIAN_STATES.map((state) => (
                        <option key={state} value={state} className="text-ink">
                          {state}
                        </option>
                      ))}
                    </select>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 8"
                      className="pointer-events-none absolute right-4 top-1/2 h-2 w-3 -translate-y-1/2 text-brown"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="m1 1.5 5 5 5-5" />
                    </svg>
                  </div>
                  {renderError('state')}
                </div>
              </div>
            </section>

            {/* Gift note */}
            <section aria-labelledby="checkout-gift-heading">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-[1.15rem] italic text-gold">03</span>
                <h2 id="checkout-gift-heading" className="font-serif text-[1.75rem] leading-none text-ink">
                  A Little Something Extra
                </h2>
              </div>
              <div className="mt-5">
                <label htmlFor="checkout-giftnote" className="mb-1.5 flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                  <Gift className="size-3.5 text-brown" strokeWidth={1.6} aria-hidden="true" />
                  Gift Note <span className="font-normal normal-case tracking-normal text-muted">(optional · handwritten on our letterpress card)</span>
                </label>
                <textarea
                  id="checkout-giftnote"
                  rows={3}
                  maxLength={200}
                  placeholder="“For slow Sundays.” — we’ll write it by hand and leave the invoice out."
                  value={form.giftNote}
                  onChange={(event) => updateField('giftNote', event.target.value)}
                  className="field resize-none"
                />
                <p className="mt-1.5 text-right text-[10.5px] font-light text-muted">{form.giftNote.length} / 200</p>
              </div>
            </section>

            {/* Payment */}
            <section aria-labelledby="checkout-payment-heading">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-[1.15rem] italic text-gold">04</span>
                <h2 id="checkout-payment-heading" className="font-serif text-[1.75rem] leading-none text-ink">
                  Payment Method
                </h2>
              </div>

              <div className="mt-5 space-y-3" role="radiogroup" aria-labelledby="checkout-payment-heading">
                {/* Cash on Delivery */}
                <label
                  className={cn(
                    'flex cursor-pointer items-start gap-4 rounded-[2px] border p-4 transition-all duration-400 sm:p-5',
                    paymentMethod === 'cod' ? 'border-espresso bg-cream/45 shadow-[0_14px_34px_-28px_rgba(53,39,31,0.5)]' : 'border-espresso/15 hover:border-espresso/35',
                  )}
                >
                  <input
                    type="radio"
                    name="payment-method"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => {
                      setPaymentMethod('cod');
                      setSubmitError(null);
                    }}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-0.5 inline-flex size-[18px] shrink-0 items-center justify-center rounded-full border transition-colors',
                      paymentMethod === 'cod' ? 'border-espresso' : 'border-espresso/30',
                    )}
                  >
                    {paymentMethod === 'cod' && <span className="size-2 rounded-full bg-espresso" />}
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ivory text-brown shadow-[0_6px_16px_-10px_rgba(53,39,31,0.4)]">
                    <Banknote className="size-[18px]" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[13.5px] font-medium text-ink">Cash on Delivery</span>
                      <span className="text-[11px] font-light text-muted">+ {formatINR(COD_HANDLING_FEE)} handling fee</span>
                    </span>
                    <span className="mt-1.5 block text-[12.5px] font-light leading-relaxed text-muted">
                      Pay in cash when your parcel arrives. Available on most Indian PIN codes — our delivery partner
                      will call before visiting.
                    </span>
                  </span>
                </label>

                {/* Razorpay */}
                <label
                  className={cn(
                    'flex items-start gap-4 rounded-[2px] border p-4 transition-all duration-400 sm:p-5',
                    !isRazorpayConfigured
                      ? 'cursor-not-allowed border-espresso/10 bg-cream/20 opacity-80'
                      : paymentMethod === 'razorpay'
                        ? 'cursor-pointer border-espresso bg-cream/45 shadow-[0_14px_34px_-28px_rgba(53,39,31,0.5)]'
                        : 'cursor-pointer border-espresso/15 hover:border-espresso/35',
                  )}
                >
                  <input
                    type="radio"
                    name="payment-method"
                    value="razorpay"
                    checked={paymentMethod === 'razorpay'}
                    disabled={!isRazorpayConfigured}
                    onChange={() => {
                      setPaymentMethod('razorpay');
                      setSubmitError(null);
                    }}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-0.5 inline-flex size-[18px] shrink-0 items-center justify-center rounded-full border transition-colors',
                      paymentMethod === 'razorpay' ? 'border-espresso' : 'border-espresso/30',
                    )}
                  >
                    {paymentMethod === 'razorpay' && <span className="size-2 rounded-full bg-espresso" />}
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ivory text-brown shadow-[0_6px_16px_-10px_rgba(53,39,31,0.4)]">
                    <CreditCard className="size-[18px]" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex flex-wrap items-center gap-2 text-[13.5px] font-medium text-ink">
                        UPI, Cards & Net Banking
                        <span className="rounded-full border border-brown/25 px-2 py-0.5 text-[8.5px] font-medium uppercase tracking-[0.14em] text-brown">
                          Razorpay
                        </span>
                      </span>
                      {!isRazorpayConfigured && (
                        <span className="rounded-[2px] bg-espresso/[0.07] px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
                          Not configured
                        </span>
                      )}
                    </span>
                    <span className="mt-1.5 block text-[12.5px] font-light leading-relaxed text-muted">
                      {isRazorpayConfigured
                        ? 'Pay securely via UPI, credit or debit card, or net banking. Your payment is verified on our server before your order is confirmed.'
                        : 'Online payments are not active in this preview. Add your Razorpay key and order/verify endpoints in the environment to enable UPI, cards and net banking.'}
                    </span>
                  </span>
                </label>
              </div>

              <p className="mt-4 flex items-start gap-2 text-[11.5px] font-light leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-brown" strokeWidth={1.5} aria-hidden="true" />
                {isRazorpayConfigured
                  ? 'Payments are processed by Razorpay. Aurelle never sees or stores your card details.'
                  : 'Preview mode: only Cash on Delivery is active. No real payment is taken online.'}
              </p>
            </section>
          </div>

          {/* Right: order summary */}
          <aside className="lg:col-span-5" aria-label="Order summary">
            <div className="lg:sticky lg:top-28">
              <div className="rounded-[2px] border border-espresso/[0.1] bg-cream/40 p-5 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-serif text-[1.8rem] leading-none text-ink">Order Summary</h2>
                  <span className="text-[11px] font-light text-muted">
                    {items.reduce((totalItems, item) => totalItems + item.quantity, 0)} items
                  </span>
                </div>

                {/* Free shipping meter */}
                <div className="mt-5 rounded-[2px] bg-ivory/80 px-4 py-3.5">
                  <div className="flex items-center gap-2.5 text-[12px] leading-snug text-ink">
                    <Truck className="size-4 shrink-0 text-brown" strokeWidth={1.5} aria-hidden="true" />
                    {amountForFreeShipping > 0 ? (
                      <p>
                        Add <strong className="font-medium">{formatINR(amountForFreeShipping)}</strong> more for
                        complimentary shipping.
                      </p>
                    ) : (
                      <p>You’ve unlocked complimentary shipping across India.</p>
                    )}
                  </div>
                  <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-espresso/10">
                    <motion.div
                      className="h-full rounded-full bg-gold"
                      initial={false}
                      animate={{ width: `${freeShippingProgress}%` }}
                      transition={{ duration: 0.7, ease: EASE_LUX }}
                    />
                  </div>
                </div>

                {/* Items */}
                <ul className="mt-5 divide-y divide-espresso/[0.08]">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4">
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="relative block h-[98px] w-[78px] shrink-0 overflow-hidden rounded-[2px] bg-cream"
                        aria-label={`View ${item.product.name}`}
                      >
                        <img
                          src={item.product.images[0].src}
                          alt={item.product.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-espresso text-[10px] font-medium text-ivory">
                          {item.quantity}
                        </span>
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Link
                              to={`/product/${item.product.slug}`}
                              className="block font-serif text-[1.2rem] leading-[1.15] text-ink transition-colors hover:text-brown"
                            >
                              {item.product.name}
                            </Link>
                            <p className="mt-1 text-[11px] font-light text-muted">
                              {item.size.label} · {item.size.weight}
                            </p>
                          </div>
                          <span className="shrink-0 text-[13px] font-medium tabular-nums text-ink">
                            {formatINR(item.lineTotal)}
                          </span>
                        </div>
                        <div className="mt-auto flex items-center justify-between gap-3 pt-2.5">
                          <QuantityStepper
                            value={item.quantity}
                            onChange={(value) => updateQuantity(item.key, value)}
                            size="sm"
                            label={`Quantity for ${item.product.name}`}
                          />
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.product.name} from bag`}
                            className="inline-flex size-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-cream hover:text-clay"
                          >
                            <X className="size-3.5" strokeWidth={1.6} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Promo code */}
                <div className="mt-4 border-t border-espresso/[0.08] pt-5">
                  {appliedPromo ? (
                    <div className="flex items-center justify-between gap-3 rounded-[2px] border border-gold/50 bg-gold/10 px-3.5 py-3">
                      <span className="flex items-center gap-2.5 text-[12.5px] text-ink">
                        <Tag className="size-3.5 text-brown" strokeWidth={1.6} aria-hidden="true" />
                        <span>
                          <strong className="font-medium tracking-[0.06em]">{appliedPromo.code}</strong> applied
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={handleRemovePromo}
                        className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-brown underline decoration-brown/30 underline-offset-4 transition-colors hover:text-espresso"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2.5">
                      <label htmlFor="checkout-promo" className="sr-only">
                        Promo code
                      </label>
                      <input
                        id="checkout-promo"
                        type="text"
                        value={promoInput}
                        onChange={(event) => {
                          setPromoInput(event.target.value.toUpperCase());
                          setPromoMessage(null);
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') {
                            event.preventDefault();
                            handleApplyPromo();
                          }
                        }}
                        placeholder="Promo code"
                        autoComplete="off"
                        className="field h-11 flex-1 bg-ivory/70 text-[12.5px] tracking-[0.08em] uppercase placeholder:normal-case placeholder:tracking-normal"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="inline-flex h-11 shrink-0 items-center justify-center rounded-[2px] border border-espresso/25 px-5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  <AnimatePresence initial={false}>
                    {promoMessage && (
                      <motion.p
                        key={promoMessage.text}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        role={promoMessage.tone === 'error' ? 'alert' : 'status'}
                        className={cn(
                          'mt-2 flex items-start gap-1.5 text-[11.5px] leading-snug',
                          promoMessage.tone === 'error' ? 'text-clay' : 'text-brown',
                        )}
                      >
                        {promoMessage.tone === 'success' && <Check className="mt-0.5 size-3 shrink-0" strokeWidth={2} aria-hidden="true" />}
                        {promoMessage.text}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {!appliedPromo && !promoMessage && (
                    <p className="mt-2 text-[11px] font-light text-muted">
                      Try <button type="button" onClick={() => setPromoInput('WARM10')} className="font-medium text-brown underline decoration-brown/30 underline-offset-2 hover:text-espresso">WARM10</button> for 10% off orders above ₹999.
                    </p>
                  )}
                </div>

                {/* Totals */}
                <dl className="mt-5 space-y-2.5 border-t border-espresso/[0.08] pt-5 text-[13px]">
                  <div className="flex items-center justify-between">
                    <dt className="font-light text-muted">Subtotal</dt>
                    <dd className="font-medium tabular-nums text-ink">{formatINR(subtotal)}</dd>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-brown">
                      <dt className="font-light">Discount ({appliedPromo?.code})</dt>
                      <dd className="font-medium tabular-nums">− {formatINR(discount)}</dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <dt className="font-light text-muted">Shipping</dt>
                    <dd className="font-medium tabular-nums text-ink">
                      {shipping === 0 ? <span className="text-brown">Complimentary</span> : formatINR(shipping)}
                    </dd>
                  </div>
                  {paymentMethod === 'cod' && (
                    <div className="flex items-center justify-between">
                      <dt className="font-light text-muted">COD handling fee</dt>
                      <dd className="font-medium tabular-nums text-ink">{formatINR(codFee)}</dd>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between border-t border-espresso/10 pt-3.5">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">Total</dt>
                    <dd className="font-serif text-[2rem] font-medium leading-none tabular-nums text-ink">{formatINR(total)}</dd>
                  </div>
                </dl>
                <p className="mt-2 text-right text-[10.5px] font-light text-muted">Inclusive of all taxes</p>

                <AnimatePresence initial={false}>
                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p role="alert" className="mt-4 flex items-start gap-2 rounded-[2px] border border-clay/30 bg-clay/[0.06] px-3.5 py-3 text-[12px] leading-relaxed text-clay">
                        <Info className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                        {submitError}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {invalidFieldCount > 0 && Object.keys(touched).length > 0 && (
                  <p className="mt-4 text-[11.5px] font-light text-clay" role="status">
                    Please review the highlighted fields above.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={processing}
                  className="mt-5 inline-flex h-[3.35rem] w-full items-center justify-center gap-2.5 rounded-[2px] bg-espresso px-8 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ivory shadow-[0_14px_30px_-18px_rgba(53,39,31,0.7)] transition-colors duration-500 hover:bg-brown disabled:pointer-events-none disabled:opacity-60"
                >
                  {processing ? (
                    <>
                      <span className="size-3.5 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory" aria-hidden="true" />
                      Opening Secure Payment…
                    </>
                  ) : paymentMethod === 'cod' ? (
                    <>
                      <ShoppingBag className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                      Place Order · {formatINR(total)}
                    </>
                  ) : (
                    <>
                      <Lock className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                      Pay Securely · {formatINR(total)}
                    </>
                  )}
                </button>

                <p className="mt-3.5 text-center text-[11px] font-light leading-relaxed text-muted">
                  {paymentMethod === 'cod'
                    ? 'By placing your order you agree to our Terms & Conditions. You’ll pay in cash on delivery.'
                    : 'By paying you agree to our Terms & Conditions. Payments are handled securely by Razorpay.'}
                </p>

                <Link
                  to="/shop"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
                >
                  <ArrowLeft className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Continue Shopping
                </Link>
              </div>

              <ul className="mt-5 grid grid-cols-2 gap-3 text-[11px] font-light leading-snug text-muted">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="size-4 shrink-0 text-brown" strokeWidth={1.5} aria-hidden="true" />
                  Secure & private checkout
                </li>
                <li className="flex items-center gap-2">
                  <Truck className="size-4 shrink-0 text-brown" strokeWidth={1.5} aria-hidden="true" />
                  Dispatched in 24–48 hours
                </li>
              </ul>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
