import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, CreditCard, Gift, Home, MapPin, Package, Phone, Receipt, Truck } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { addWorkingDays, formatINR, formatLongDate } from '../lib/utils';
import { useShopStore } from '../store/shopStore';
import { Button } from '../components/ui/Button';
import { EASE_LUX } from '../components/ui/Reveal';

export default function OrderConfirmation() {
  usePageMeta('Order Confirmed', 'Thank you for your Aurelle Candles order.');
  const { orderId } = useParams<{ orderId: string }>();
  const shouldReduceMotion = useReducedMotion();
  const order = useShopStore((state) => state.orders.find((entry) => entry.id === orderId));

  if (!order) {
    return (
      <div className="bg-ivory">
        <section className="shell flex min-h-[72svh] flex-col items-center justify-center pb-20 pt-36 text-center sm:pt-44">
          <span className="flex size-20 items-center justify-center rounded-full bg-cream" aria-hidden="true">
            <Receipt className="size-7 text-brown" strokeWidth={1.1} />
          </span>
          <p className="eyebrow mt-7 justify-center text-brown">Order Lookup</p>
          <h1 className="mt-4 font-serif text-[2.5rem] font-medium leading-[1.03] tracking-[-0.015em] text-ink sm:text-[3.2rem]">
            We couldn’t find <em className="font-light italic text-brown">that order.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm font-light leading-[1.85] text-muted">
            Orders in this preview are saved in the browser where they were placed. If you placed this order on a
            different device or cleared your browser data, it won’t appear here. Visit your account to see orders
            placed on this device.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Button to="/account" arrow magnetic>
              View My Orders
            </Button>
            <Button to="/shop" variant="outline" arrow magnetic>
              Continue Shopping
            </Button>
          </div>
        </section>
      </div>
    );
  }

  const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);
  const estimatedDelivery = addWorkingDays(new Date(order.createdAt), 5);
  const paymentLabel = order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Paid online via Razorpay';
  const paymentStatusLabel =
    order.paymentMethod === 'cod' ? 'Payable on delivery' : order.paymentStatus === 'paid' ? 'Payment received' : 'Payment pending';

  return (
    <div className="bg-ivory">
      <div className="shell-narrow pb-20 pt-32 sm:pt-40">
        {/* Success header */}
        <div className="text-center">
          <motion.span
            initial={shouldReduceMotion ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.05 }}
            className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-espresso text-ivory shadow-[0_20px_44px_-22px_rgba(53,39,31,0.7)]"
            aria-hidden="true"
          >
            <motion.span
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_LUX }}
              className="inline-flex"
            >
              <Check className="size-8" strokeWidth={1.4} />
            </motion.span>
            <span className="absolute -right-1 -top-1 text-sm text-gold">✦</span>
          </motion.span>

          <p className="eyebrow mt-7 justify-center text-brown">
            <span className="h-px w-7 bg-gold" aria-hidden="true" />
            Order {order.id}
            <span className="h-px w-7 bg-gold" aria-hidden="true" />
          </p>
          <h1 className="mx-auto mt-4 max-w-2xl font-serif text-[2.6rem] font-medium leading-[1.02] tracking-[-0.018em] text-ink sm:text-[3.4rem]">
            Thank you, {order.customer.name.split(' ')[0]}. <em className="font-light italic text-brown">It’s on its way.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-[1.85] text-muted">
            Your order is confirmed and our studio has been notified. A confirmation has been saved against{' '}
            <span className="text-ink">{order.customer.email}</span> — we’ll keep you updated as it travels to you.
          </p>
        </div>

        {/* Preview notice */}
        <div className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-[2px] border border-brown/20 bg-cream/45 px-4 py-3.5 text-[12px] font-light leading-relaxed text-brown">
          <Package className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <p>
            <strong className="font-medium">Preview environment:</strong> this order is recorded locally in your
            browser. No email or SMS has been sent and no payment has been captured
            {order.paymentMethod === 'cod' ? ' — cash is due on delivery.' : '.'}
          </p>
        </div>

        {/* Info cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[2px] border border-espresso/[0.09] bg-cream/30 p-5">
            <p className="flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
              <Receipt className="size-3.5 text-brown" strokeWidth={1.5} aria-hidden="true" />
              Order Number
            </p>
            <p className="mt-2.5 font-serif text-[1.4rem] leading-none text-ink">{order.id}</p>
            <p className="mt-2 text-[11.5px] font-light text-muted">Placed {formatLongDate(new Date(order.createdAt))}</p>
          </div>
          <div className="rounded-[2px] border border-espresso/[0.09] bg-cream/30 p-5">
            <p className="flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
              <Truck className="size-3.5 text-brown" strokeWidth={1.5} aria-hidden="true" />
              Estimated Delivery
            </p>
            <p className="mt-2.5 font-serif text-[1.4rem] leading-none text-ink">{formatLongDate(estimatedDelivery)}</p>
            <p className="mt-2 text-[11.5px] font-light text-muted">Dispatched within 24–48 working hours</p>
          </div>
          <div className="rounded-[2px] border border-espresso/[0.09] bg-cream/30 p-5">
            <p className="flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
              <CreditCard className="size-3.5 text-brown" strokeWidth={1.5} aria-hidden="true" />
              Payment
            </p>
            <p className="mt-2.5 font-serif text-[1.3rem] leading-tight text-ink">{paymentLabel}</p>
            <p className="mt-2 text-[11.5px] font-light text-muted">{paymentStatusLabel}</p>
          </div>
          <div className="rounded-[2px] border border-espresso/[0.09] bg-cream/30 p-5">
            <p className="flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
              <MapPin className="size-3.5 text-brown" strokeWidth={1.5} aria-hidden="true" />
              Shipping To
            </p>
            <p className="mt-2.5 font-serif text-[1.3rem] leading-tight text-ink">{order.customer.city}</p>
            <p className="mt-2 text-[11.5px] font-light leading-relaxed text-muted">
              {order.customer.state} · {order.customer.pincode}
            </p>
          </div>
        </div>

        {/* Items + address */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <section className="rounded-[2px] border border-espresso/[0.09] lg:col-span-7" aria-labelledby="order-items-heading">
            <div className="flex items-baseline justify-between border-b border-espresso/[0.08] px-5 py-4 sm:px-6">
              <h2 id="order-items-heading" className="font-serif text-[1.6rem] leading-none text-ink">
                Your Order
              </h2>
              <span className="text-[11px] font-light text-muted">
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </span>
            </div>
            <ul className="divide-y divide-espresso/[0.07] px-5 sm:px-6">
              {order.items.map((item, index) => (
                <li key={`${item.productId}-${item.sizeLabel}-${index}`} className="flex items-center gap-4 py-4">
                  <Link
                    to="/shop"
                    className="block h-[84px] w-[68px] shrink-0 overflow-hidden rounded-[2px] bg-cream"
                    aria-label={`View ${item.name}`}
                  >
                    <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-[1.2rem] leading-tight text-ink">{item.name}</p>
                    <p className="mt-1 text-[11.5px] font-light text-muted">
                      {item.sizeLabel} · {item.sizeWeight} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 text-[13px] font-medium tabular-nums text-ink">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="space-y-2.5 border-t border-espresso/[0.08] px-5 py-5 text-[13px] sm:px-6">
              <div className="flex justify-between">
                <dt className="font-light text-muted">Subtotal</dt>
                <dd className="font-medium tabular-nums text-ink">{formatINR(order.subtotal)}</dd>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-brown">
                  <dt className="font-light">Discount{order.promoCode ? ` (${order.promoCode})` : ''}</dt>
                  <dd className="font-medium tabular-nums">− {formatINR(order.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="font-light text-muted">Shipping</dt>
                <dd className="font-medium tabular-nums text-ink">
                  {order.shipping === 0 ? 'Complimentary' : formatINR(order.shipping)}
                </dd>
              </div>
              {order.codFee > 0 && (
                <div className="flex justify-between">
                  <dt className="font-light text-muted">COD handling fee</dt>
                  <dd className="font-medium tabular-nums text-ink">{formatINR(order.codFee)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-espresso/10 pt-3.5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">Total</dt>
                <dd className="font-serif text-[1.9rem] font-medium leading-none tabular-nums text-ink">
                  {formatINR(order.total)}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-[2px] border border-espresso/[0.09] bg-cream/25 p-5 sm:p-6 lg:col-span-5" aria-labelledby="order-address-heading">
            <h2 id="order-address-heading" className="font-serif text-[1.6rem] leading-none text-ink">
              Delivery Details
            </h2>

            <div className="mt-5 space-y-5 text-[13px] leading-relaxed">
              <div>
                <p className="flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
                  <Home className="size-3.5 text-brown" strokeWidth={1.5} aria-hidden="true" />
                  Shipping Address
                </p>
                <address className="mt-2 not-italic text-ink">
                  <span className="font-medium">{order.customer.name}</span>
                  <br />
                  <span className="font-light text-muted">
                    {order.customer.address}
                    {order.customer.landmark ? `, ${order.customer.landmark}` : ''}
                    <br />
                    {order.customer.city}, {order.customer.state} — {order.customer.pincode}
                    <br />
                    India
                  </span>
                </address>
              </div>

              <div className="border-t border-espresso/[0.08] pt-5">
                <p className="flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
                  <Phone className="size-3.5 text-brown" strokeWidth={1.5} aria-hidden="true" />
                  Contact
                </p>
                <p className="mt-2 text-ink">{order.customer.phone}</p>
                <p className="text-[12.5px] font-light text-muted">{order.customer.email}</p>
              </div>

              {order.giftNote && (
                <div className="border-t border-espresso/[0.08] pt-5">
                  <p className="flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
                    <Gift className="size-3.5 text-brown" strokeWidth={1.5} aria-hidden="true" />
                    Handwritten Gift Note
                  </p>
                  <p className="mt-2 font-serif text-[1.2rem] italic leading-snug text-ink">“{order.giftNote}”</p>
                </div>
              )}
            </div>

            <div className="mt-6 rounded-[2px] bg-ivory/80 px-4 py-3.5 text-[12px] font-light leading-relaxed text-muted">
              Need to change something? Write to{' '}
              <a
                href={`mailto:hello@aurellecandles.in?subject=Order%20${order.id}`}
                className="text-brown underline decoration-brown/30 underline-offset-4 hover:text-espresso"
              >
                hello@aurellecandles.in
              </a>{' '}
              quoting <span className="font-medium text-ink">{order.id}</span> before your parcel is dispatched.
            </div>
          </section>
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap justify-center gap-3.5">
          <Button to="/shop" arrow magnetic>
            Continue Shopping
          </Button>
          <Button to="/account" variant="outline" arrow magnetic>
            View My Orders
          </Button>
        </div>
      </div>
    </div>
  );
}
