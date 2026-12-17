import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Heart,
  Info,
  LogOut,
  Package,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { cn, formatINR, formatShortDate, getInitials, isValidEmail } from '../lib/utils';
import { useShopStore, type Order } from '../store/shopStore';
import { useUiStore } from '../store/uiStore';
import { Button } from '../components/ui/Button';
import { EASE_LUX, Reveal } from '../components/ui/Reveal';

type Mode = 'signin' | 'create';

function OrderCard({ order }: { order: Order }) {
  const [expanded, setExpanded] = useState(false);
  const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);

  return (
    <article className="rounded-[2px] border border-espresso/[0.09] bg-ivory">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-espresso/[0.07] bg-cream/35 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
          <div>
            <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">Order</p>
            <p className="mt-0.5 font-serif text-[1.3rem] leading-none text-ink">{order.id}</p>
          </div>
          <div>
            <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">Placed</p>
            <p className="mt-1 text-[12.5px] font-light text-ink">{formatShortDate(order.createdAt)}</p>
          </div>
          <div>
            <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">Total</p>
            <p className="mt-1 text-[12.5px] font-medium text-ink">{formatINR(order.total)}</p>
          </div>
        </div>
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.16em]',
            order.status === 'Delivered'
              ? 'bg-sage/15 text-sage'
              : order.status === 'Cancelled'
                ? 'bg-clay/10 text-clay'
                : 'bg-gold/20 text-brown',
          )}
        >
          <span className="size-1 rounded-full bg-current" aria-hidden="true" />
          {order.status}
        </span>
      </div>

      <div className="px-5 py-5 sm:px-6">
        <ul className="space-y-4">
          {order.items.slice(0, expanded ? order.items.length : 2).map((item, index) => (
            <li key={`${item.productId}-${item.sizeLabel}-${index}`} className="flex items-center gap-4">
              <span className="block h-[68px] w-[54px] shrink-0 overflow-hidden rounded-[2px] bg-cream">
                <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-[1.15rem] leading-tight text-ink">{item.name}</p>
                <p className="mt-1 text-[11px] font-light text-muted">
                  {item.sizeLabel} · {item.sizeWeight} · Qty {item.quantity}
                </p>
              </div>
              <span className="shrink-0 text-[12.5px] font-medium tabular-nums text-ink">
                {formatINR(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        {order.items.length > 2 && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="mt-4 text-[10.5px] font-medium uppercase tracking-[0.16em] text-brown underline decoration-brown/30 underline-offset-4 transition-colors hover:text-espresso"
          >
            {expanded ? 'Show fewer items' : `Show all ${order.items.length} items`}
          </button>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-espresso/[0.07] pt-4">
          <p className="text-[11.5px] font-light text-muted">
            {order.paymentMethod === 'cod'
              ? 'Cash on Delivery · payable on arrival'
              : `Paid online${order.paymentId ? ` · ${order.paymentId}` : ''}`}
            {' · '}
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </p>
          <Link
            to={`/order-confirmation/${order.id}`}
            className="group inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-brown"
          >
            View Details
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Account() {
  usePageMeta('Your Account', 'Sign in to your Aurelle Candles account to view your orders and saved candles.');

  const user = useShopStore((state) => state.user);
  const orders = useShopStore((state) => state.orders);
  const wishlist = useShopStore((state) => state.wishlist);
  const setUser = useShopStore((state) => state.setUser);
  const signOut = useShopStore((state) => state.signOut);
  const toast = useUiStore((state) => state.toast);

  const [mode, setMode] = useState<Mode>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};
    if (mode === 'create' && name.trim().length < 2) nextErrors.name = 'Please tell us your name.';
    if (!isValidEmail(email)) nextErrors.email = 'Please enter a valid email address.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const fallbackName =
      mode === 'signin'
        ? email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (char) => char.toUpperCase())
        : name.trim();

    setUser({ name: fallbackName || 'Aurelle Friend', email });
    toast(`Welcome${mode === 'create' ? '' : ' back'}, ${fallbackName.split(' ')[0] || 'friend'}.`, 'success');
    setName('');
    setEmail('');
    setErrors({});
  };

  const handleSignOut = () => {
    signOut();
    toast('You’ve been signed out on this device.');
  };

  const totalSpent = orders.reduce((total, order) => total + order.total, 0);

  return (
    <div className="bg-ivory">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-espresso/[0.07] bg-cream/60 pb-12 pt-32 sm:pb-14 sm:pt-40">
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">My Account</span>
          </nav>
          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                {user ? 'Welcome Back' : 'Your Sanctuary'}
              </p>
              <h1 className="mt-4 font-serif text-[2.6rem] font-medium leading-[1.0] tracking-[-0.015em] text-ink sm:text-[3.3rem] lg:text-[3.8rem]">
                {user ? (
                  <>
                    Hello, <em className="font-light italic text-brown">{user.name.split(' ')[0]}.</em>
                  </>
                ) : (
                  <>
                    My <em className="font-light italic text-brown">Account</em>
                  </>
                )}
              </h1>
            </div>
            <p className="max-w-sm text-sm font-light leading-[1.85] text-muted">
              {user
                ? 'Keep track of your orders, revisit your wishlist and make yourself at home.'
                : 'Sign in with your email to view your orders and keep your favourite candles close at hand.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="shell">
          <AnimatePresence mode="wait" initial={false}>
            {user ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE_LUX }}
                className="grid gap-8 lg:grid-cols-12 lg:gap-10"
              >
                {/* Sidebar */}
                <aside className="space-y-5 lg:col-span-4 xl:col-span-3">
                  <div className="rounded-[2px] border border-espresso/[0.09] bg-cream/35 p-6">
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="flex size-14 shrink-0 items-center justify-center rounded-full bg-espresso font-serif text-[1.25rem] text-ivory"
                      >
                        {getInitials(user.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-serif text-[1.45rem] leading-tight text-ink">{user.name}</p>
                        <p className="mt-0.5 truncate text-[12px] font-light text-muted">{user.email}</p>
                      </div>
                    </div>

                    <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-espresso/[0.08] pt-5">
                      <div>
                        <dd className="font-serif text-[1.9rem] leading-none text-ink">{orders.length}</dd>
                        <dt className="mt-1.5 text-[9.5px] font-medium uppercase tracking-[0.16em] text-muted">
                          Orders placed
                        </dt>
                      </div>
                      <div>
                        <dd className="font-serif text-[1.9rem] leading-none text-ink">{wishlist.length}</dd>
                        <dt className="mt-1.5 text-[9.5px] font-medium uppercase tracking-[0.16em] text-muted">
                          Saved candles
                        </dt>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-espresso/20 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-400 hover:border-espresso hover:bg-espresso hover:text-ivory"
                    >
                      <LogOut className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                      Sign Out
                    </button>
                  </div>

                  <nav aria-label="Account links" className="rounded-[2px] border border-espresso/[0.09] p-2">
                    <Link
                      to="/wishlist"
                      className="group flex items-center justify-between gap-3 rounded-[2px] px-4 py-3 text-[12.5px] text-ink transition-colors hover:bg-cream/60"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Heart className="size-4 text-brown" strokeWidth={1.5} aria-hidden="true" />
                        My Wishlist
                      </span>
                      <span className="text-[11px] text-muted">{wishlist.length}</span>
                    </Link>
                    <Link
                      to="/shop"
                      className="group flex items-center justify-between gap-3 rounded-[2px] px-4 py-3 text-[12.5px] text-ink transition-colors hover:bg-cream/60"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Sparkles className="size-4 text-brown" strokeWidth={1.5} aria-hidden="true" />
                        Shop New Arrivals
                      </span>
                      <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                    <Link
                      to="/contact"
                      className="group flex items-center justify-between gap-3 rounded-[2px] px-4 py-3 text-[12.5px] text-ink transition-colors hover:bg-cream/60"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <ShieldCheck className="size-4 text-brown" strokeWidth={1.5} aria-hidden="true" />
                        Help & Support
                      </span>
                      <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </nav>

                  <div className="flex items-start gap-2.5 rounded-[2px] border border-brown/20 bg-cream/30 px-4 py-3.5 text-[11.5px] font-light leading-relaxed text-brown">
                    <Info className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <p>
                      <strong className="font-medium">Local preview account.</strong> Your profile and orders live only
                      in this browser. Connect Supabase Auth and a database for real, secure accounts.
                    </p>
                  </div>
                </aside>

                {/* Orders */}
                <div className="lg:col-span-8 xl:col-span-9">
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-espresso/[0.08] pb-5">
                    <div>
                      <p className="eyebrow text-brown">Order History</p>
                      <h2 className="mt-3 font-serif text-[2.1rem] leading-none text-ink sm:text-[2.4rem]">Your Orders</h2>
                    </div>
                    {orders.length > 0 && (
                      <p className="text-[12px] font-light text-muted">
                        <span className="font-medium text-ink">{orders.length}</span>{' '}
                        {orders.length === 1 ? 'order' : 'orders'} ·{' '}
                        <span className="font-medium text-ink">{formatINR(totalSpent)}</span> in total
                      </p>
                    )}
                  </div>

                  {orders.length === 0 ? (
                    <div className="mt-8 rounded-[2px] border border-dashed border-espresso/15 bg-cream/25 px-6 py-14 text-center sm:px-10">
                      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-ivory shadow-card" aria-hidden="true">
                        <Package className="size-6 text-brown" strokeWidth={1.3} />
                      </span>
                      <h3 className="mt-6 font-serif text-[1.9rem] leading-tight text-ink">
                        No orders <em className="font-light italic text-brown">just yet.</em>
                      </h3>
                      <p className="mx-auto mt-2.5 max-w-sm text-sm font-light leading-relaxed text-muted">
                        When you place an order it will appear here, with everything you need to track its journey to
                        your doorstep.
                      </p>
                      <div className="mt-6">
                        <Button to="/shop" arrow magnetic>
                          Find Your First Candle
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-6 space-y-5">
                      {orders.map((order) => (
                        <OrderCard key={order.id} order={order} />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="auth"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE_LUX }}
                className="grid gap-10 lg:grid-cols-12 lg:gap-16"
              >
                {/* Benefits */}
                <div className="lg:col-span-6 xl:col-span-7">
                  <Reveal>
                    <p className="eyebrow text-brown">
                      <span className="h-px w-7 bg-gold" aria-hidden="true" />
                      A Little Closer
                    </p>
                    <h2 className="mt-5 max-w-lg font-serif text-[2.3rem] font-medium leading-[1.04] tracking-[-0.015em] text-ink sm:text-[2.9rem]">
                      A quieter way to <em className="font-light italic text-brown">shop and reorder.</em>
                    </h2>
                    <p className="mt-4 max-w-md text-sm font-light leading-[1.85] text-muted">
                      Sign in to keep your details close, revisit your orders and pick up right where you left off.
                    </p>
                  </Reveal>

                  <div className="mt-9 grid gap-5 sm:grid-cols-2">
                    {[
                      {
                        icon: Package,
                        title: 'Order history',
                        copy: 'See every order you’ve placed on this device, with totals and delivery details.',
                      },
                      {
                        icon: Heart,
                        title: 'Saved favourites',
                        copy: 'Your wishlist stays with you so the candles you love are never more than a tap away.',
                      },
                      {
                        icon: Sparkles,
                        title: 'Faster checkout',
                        copy: 'Your name and email are filled in automatically when you’re signed in.',
                      },
                      {
                        icon: ShieldCheck,
                        title: 'Private by design',
                        copy: 'No password is needed in this preview — everything stays in your own browser.',
                      },
                    ].map((benefit, index) => {
                      const Icon = benefit.icon;
                      return (
                        <Reveal key={benefit.title} delay={index * 0.07}>
                          <div className="flex items-start gap-3.5 rounded-[2px] border border-espresso/[0.08] bg-cream/25 p-4">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-brown">
                              <Icon className="size-[17px]" strokeWidth={1.4} aria-hidden="true" />
                            </span>
                            <div>
                              <h3 className="font-serif text-[1.3rem] leading-tight text-ink">{benefit.title}</h3>
                              <p className="mt-1.5 text-[12px] font-light leading-relaxed text-muted">{benefit.copy}</p>
                            </div>
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>
                </div>

                {/* Auth form */}
                <div className="lg:col-span-6 xl:col-span-5">
                  <div className="rounded-[2px] border border-espresso/[0.1] bg-cream/40 p-6 shadow-[0_24px_60px_-44px_rgba(53,39,31,0.4)] sm:p-8">
                    <div className="grid grid-cols-2 gap-1 rounded-[2px] bg-ivory/70 p-1" role="tablist" aria-label="Account mode">
                      {(['signin', 'create'] as const).map((entry) => (
                        <button
                          key={entry}
                          type="button"
                          role="tab"
                          aria-selected={mode === entry}
                          onClick={() => {
                            setMode(entry);
                            setErrors({});
                          }}
                          className={cn(
                            'h-10 rounded-[2px] font-sans text-[10.5px] font-medium uppercase tracking-[0.16em] transition-all duration-400',
                            mode === entry ? 'bg-espresso text-ivory shadow-sm' : 'text-muted hover:text-ink',
                          )}
                        >
                          {entry === 'signin' ? 'Sign In' : 'Create Account'}
                        </button>
                      ))}
                    </div>

                    <h3 className="mt-7 font-serif text-[2rem] leading-none text-ink">
                      {mode === 'signin' ? (
                        <>
                          Welcome <em className="font-light italic text-brown">back.</em>
                        </>
                      ) : (
                        <>
                          Join the <em className="font-light italic text-brown">warmth.</em>
                        </>
                      )}
                    </h3>
                    <p className="mt-2.5 text-[12.5px] font-light leading-relaxed text-muted">
                      {mode === 'signin'
                        ? 'Enter your email to pick up where you left off. No password needed in this preview.'
                        : 'Tell us your name and email — your account is created instantly on this device.'}
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                      <AnimatePresence initial={false}>
                        {mode === 'create' && (
                          <motion.div
                            key="name-field"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: EASE_LUX }}
                            className="overflow-hidden"
                          >
                            <label htmlFor="account-name" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                              Full Name
                            </label>
                            <input
                              id="account-name"
                              type="text"
                              autoComplete="name"
                              placeholder="e.g. Ananya Mehta"
                              value={name}
                              onChange={(event) => {
                                setName(event.target.value);
                                setErrors((prev) => ({ ...prev, name: undefined }));
                              }}
                              aria-invalid={Boolean(errors.name)}
                              aria-describedby={errors.name ? 'account-name-error' : undefined}
                              className="field"
                            />
                            {errors.name && (
                              <p id="account-name-error" role="alert" className="mt-1.5 text-[11.5px] text-clay">
                                {errors.name}
                              </p>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div>
                        <label htmlFor="account-email" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                          Email Address
                        </label>
                        <input
                          id="account-email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(event) => {
                            setEmail(event.target.value);
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'account-email-error' : undefined}
                          className="field"
                        />
                        {errors.email && (
                          <p id="account-email-error" role="alert" className="mt-1.5 text-[11.5px] text-clay">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="inline-flex h-[3.1rem] w-full items-center justify-center gap-2.5 rounded-[2px] bg-espresso px-7 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ivory shadow-[0_14px_30px_-18px_rgba(53,39,31,0.7)] transition-colors duration-500 hover:bg-brown"
                      >
                        <UserRound className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                        {mode === 'signin' ? 'Sign In' : 'Create My Account'}
                      </button>
                    </form>

                    <p className="mt-5 flex items-start gap-2 text-[11px] font-light leading-relaxed text-muted">
                      <Info className="mt-0.5 size-3.5 shrink-0 text-brown" strokeWidth={1.6} aria-hidden="true" />
                      <span>
                        Preview accounts are stored locally in your browser without a password. Real authentication is
                        enabled once Supabase is connected.
                      </span>
                    </p>

                    {mode === 'signin' && (
                      <p className="mt-4 border-t border-espresso/[0.08] pt-4 text-center text-[12px] font-light text-muted">
                        New to Aurelle?{' '}
                        <button
                          type="button"
                          onClick={() => {
                            setMode('create');
                            setErrors({});
                          }}
                          className="font-medium text-brown underline decoration-brown/30 underline-offset-4 transition-colors hover:text-espresso"
                        >
                          Create an account
                        </button>
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
