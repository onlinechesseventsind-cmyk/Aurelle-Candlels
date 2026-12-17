import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, ShoppingBag, Truck, X } from 'lucide-react';
import { useCartDetails } from '../../hooks/useCart';
import { formatINR } from '../../lib/utils';
import { useShopStore } from '../../store/shopStore';
import { useUiStore } from '../../store/uiStore';
import { Button } from '../ui/Button';
import { QuantityStepper } from '../ui/QuantityStepper';
import { EASE_LUX } from '../ui/Reveal';

export function CartDrawer() {
  const cartOpen = useUiStore((state) => state.cartOpen);
  const closeCart = useUiStore((state) => state.closeCart);
  const updateQuantity = useShopStore((state) => state.updateQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const toast = useUiStore((state) => state.toast);
  const { items, count, subtotal, amountForFreeShipping, freeShippingProgress } = useCartDetails();

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cartOpen, closeCart]);

  const handleRemove = (key: string, name: string, sizeLabel: string) => {
    removeFromCart(key);
    toast(`${name} (${sizeLabel}) removed from your bag.`);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={closeCart}
            className="fixed inset-0 z-[90] bg-espresso/50 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          <motion.aside
            key="cart-panel"
            id="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: EASE_LUX }}
            className="fixed inset-y-0 right-0 z-[95] flex h-dvh w-full max-w-[470px] flex-col bg-ivory text-ink shadow-lux"
          >
            <div className="flex items-start justify-between px-6 pb-5 pt-6 sm:px-7">
              <div>
                <p className="eyebrow text-muted">Your Selection</p>
                <h2 className="mt-1.5 font-serif text-[2rem] leading-none">
                  Shopping Bag{' '}
                  <span className="align-middle font-sans text-xs font-normal tracking-[0.08em] text-muted">
                    ({count})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-cream"
              >
                <X className="size-5" strokeWidth={1.4} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 pb-20 text-center">
                <span className="relative flex size-24 items-center justify-center rounded-full bg-cream">
                  <ShoppingBag className="size-8 text-brown" strokeWidth={1.1} aria-hidden="true" />
                  <span className="absolute right-4 top-4 text-sm text-gold" aria-hidden="true">✦</span>
                </span>
                <h3 className="mt-7 font-serif text-[2rem] leading-[1.08] text-ink">
                  Your bag is waiting
                  <br />
                  for a little warmth.
                </h3>
                <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-muted">
                  Begin with a bestseller or explore our gift-ready sets — each one hand-poured in small batches.
                </p>
                <Button to="/shop" onClick={closeCart} className="mt-7" arrow magnetic>
                  Explore the Collection
                </Button>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-muted underline decoration-espresso/20 underline-offset-4 transition-colors hover:text-ink"
                >
                  Continue browsing
                </button>
              </div>
            ) : (
              <>
                {/* Complimentary shipping meter */}
                <div className="bg-cream/65 px-6 py-4 sm:px-7">
                  <div className="flex items-center gap-2.5 text-[12px] leading-snug text-ink">
                    <Truck className="size-4 shrink-0 text-brown" strokeWidth={1.5} aria-hidden="true" />
                    {amountForFreeShipping > 0 ? (
                      <p>
                        You’re <strong className="font-medium">{formatINR(amountForFreeShipping)}</strong> away from
                        complimentary shipping.
                      </p>
                    ) : (
                      <p>You’ve unlocked complimentary shipping across India.</p>
                    )}
                  </div>
                  <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-espresso/10">
                    <motion.div
                      className="h-full rounded-full bg-gold"
                      initial={false}
                      animate={{ width: `${freeShippingProgress}%` }}
                      transition={{ duration: 0.7, ease: EASE_LUX }}
                    />
                  </div>
                </div>

                <ul className="no-scrollbar flex-1 divide-y divide-espresso/[0.08] overflow-y-auto px-6 sm:px-7">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24, height: 0, paddingTop: 0, paddingBottom: 0 }}
                        transition={{ duration: 0.35, ease: EASE_LUX }}
                        className="flex gap-4 py-5"
                      >
                        <Link
                          to={`/product/${item.product.slug}`}
                          onClick={closeCart}
                          className="block h-[112px] w-[88px] shrink-0 overflow-hidden rounded-[2px] bg-cream"
                          aria-label={`View ${item.product.name}`}
                        >
                          <img
                            src={item.product.images[0].src}
                            alt={item.product.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <Link
                                to={`/product/${item.product.slug}`}
                                onClick={closeCart}
                                className="block font-serif text-[1.25rem] leading-[1.15] text-ink transition-colors hover:text-brown"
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

                          <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                            <QuantityStepper
                              value={item.quantity}
                              onChange={(value) => updateQuantity(item.key, value)}
                              size="sm"
                              label={`Quantity for ${item.product.name}`}
                            />
                            <button
                              type="button"
                              onClick={() => handleRemove(item.key, item.product.name, item.size.label)}
                              className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted underline decoration-espresso/20 underline-offset-4 transition-colors hover:text-clay"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="border-t border-espresso/[0.08] bg-ivory px-6 pb-6 pt-5 sm:px-7">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted">Subtotal</span>
                    <span className="font-serif text-[1.75rem] leading-none text-ink">{formatINR(subtotal)}</span>
                  </div>
                  <p className="mt-2 text-[11px] font-light leading-relaxed text-muted">
                    Taxes included. Shipping is calculated at checkout. Complimentary shipping on orders above ₹1,499.
                  </p>

                  <Button to="/checkout" onClick={closeCart} fullWidth className="mt-5" arrow>
                    Proceed to Checkout
                  </Button>

                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-3.5 w-full text-center text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
                  >
                    Continue Shopping
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-4 border-t border-espresso/[0.07] pt-4 text-[10px] font-light text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="size-3.5 text-brown" strokeWidth={1.5} aria-hidden="true" />
                      Secure checkout
                    </span>
                    <span className="h-3 w-px bg-espresso/15" aria-hidden="true" />
                    <span>Cash on Delivery available</span>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
