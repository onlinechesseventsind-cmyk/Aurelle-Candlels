import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, UserRound } from 'lucide-react';
import { collections } from '../../data/collections';
import { useCartDetails } from '../../hooks/useCart';
import { cn } from '../../lib/utils';
import { useShopStore } from '../../store/shopStore';
import { useUiStore } from '../../store/uiStore';
import { Logo } from '../ui/Logo';
import { EASE_LUX } from '../ui/Reveal';

const navItems = [
  { label: 'Home', to: '/', match: (path: string) => path === '/' },
  { label: 'Shop', to: '/shop', match: (path: string) => path.startsWith('/shop') || path.startsWith('/product') },
  { label: 'Collections', to: '/collections', match: (path: string) => path.startsWith('/collections'), dropdown: true },
  { label: 'Our Story', to: '/our-story', match: (path: string) => path.startsWith('/our-story') },
  { label: 'Journal', to: '/journal', match: (path: string) => path.startsWith('/journal') },
];

export function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  const cartCount = useCartDetails().count;
  const wishlistCount = useShopStore((state) => state.wishlist.length);
  const openCart = useUiStore((state) => state.openCart);
  const openSearch = useUiStore((state) => state.openSearch);
  const openMenu = useUiStore((state) => state.openMenu);

  const isHome = location.pathname === '/';
  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setCollectionsOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!collectionsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCollectionsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [collectionsOpen]);

  const iconButtonClass = cn(
    'relative inline-flex size-10 items-center justify-center rounded-full transition-colors duration-300',
    solid ? 'text-ink hover:bg-espresso/[0.06]' : 'text-ivory hover:bg-ivory/10',
  );

  const countBadgeClass = (count: number) =>
    cn(
      'absolute right-0 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[9px] font-semibold leading-none tabular-nums transition-colors duration-500',
      count > 0
        ? 'bg-gold text-espresso'
        : solid
          ? 'bg-espresso/10 text-espresso/70'
          : 'bg-ivory/20 text-ivory/85',
    );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        solid ? 'text-ink' : 'text-ivory',
      )}
    >
      {/* Announcement strip — tucks away on scroll */}
      <div
        className={cn(
          'overflow-hidden bg-espresso text-ivory transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100',
          !solid && 'bg-espresso/45 backdrop-blur-md',
        )}
      >
        <div className="shell flex h-9 items-center justify-center gap-6 text-[9.5px] font-medium uppercase tracking-[0.2em] text-ivory/85 sm:justify-between">
          <span className="hidden items-center gap-2 lg:inline-flex">
            <span className="text-goldlight" aria-hidden="true">✦</span>
            Hand-poured in small batches
          </span>
          <span className="text-center">Complimentary shipping on orders above ₹1,499</span>
          <Link
            to="/journal"
            className="hidden items-center gap-2 transition-colors duration-300 hover:text-goldlight lg:inline-flex"
          >
            Read the Journal
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Primary navigation */}
      <div
        className={cn(
          'relative transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          solid
            ? 'bg-ivory/95 shadow-[0_1px_0_rgba(53,39,31,0.08)] backdrop-blur-xl'
            : 'bg-transparent',
        )}
      >
        <div className="shell relative flex h-[66px] items-center justify-between md:h-[78px]">
          <Logo tone={solid ? 'dark' : 'light'} />

          <nav
            aria-label="Primary navigation"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex xl:gap-10"
          >
            {navItems.map((item) => {
              const active = item.match(location.pathname);

              if (item.dropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setCollectionsOpen(true)}
                    onMouseLeave={() => setCollectionsOpen(false)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setCollectionsOpen(false);
                      }
                    }}
                  >
                    <button
                      type="button"
                      className="nav-link gap-1.5"
                      data-active={active || collectionsOpen}
                      aria-expanded={collectionsOpen}
                      aria-haspopup="true"
                      aria-controls="collections-mega-menu"
                      onClick={() => setCollectionsOpen(true)}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          'size-3 transition-transform duration-500',
                          collectionsOpen && 'rotate-180',
                        )}
                        strokeWidth={1.6}
                      />
                    </button>

                    <AnimatePresence>
                      {collectionsOpen && (
                        <motion.div
                          id="collections-mega-menu"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.35, ease: EASE_LUX }}
                          className="absolute left-1/2 top-full z-50 w-[820px] -translate-x-1/2 pt-5"
                        >
                          <div className="grid grid-cols-[1.15fr_0.85fr] gap-7 rounded-[2px] border border-espresso/[0.07] bg-ivory p-7 text-ink shadow-lux">
                            <div className="flex flex-col">
                              <p className="eyebrow text-muted">Shop by Collection</p>
                              <div className="mt-5 grid flex-1 grid-cols-2 gap-x-6 gap-y-3">
                                {collections.map((collection) => (
                                  <Link
                                    key={collection.id}
                                    to={`/shop?collection=${collection.id}`}
                                    className="group/item flex items-center gap-3.5 rounded-[2px] p-2 transition-colors duration-300 hover:bg-cream/70"
                                  >
                                    <span className="relative block h-[68px] w-[54px] shrink-0 overflow-hidden rounded-[2px] bg-cream">
                                      <img
                                        src={collection.image}
                                        alt=""
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:scale-110"
                                      />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block font-serif text-[1.2rem] leading-tight text-ink transition-colors duration-300 group-hover/item:text-brown">
                                        {collection.name}
                                      </span>
                                      <span className="mt-0.5 block text-[11.5px] font-light leading-snug text-muted">
                                        {collection.tagline}
                                      </span>
                                    </span>
                                  </Link>
                                ))}
                              </div>
                              <Link
                                to="/collections"
                                className="mt-4 inline-flex w-fit items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-brown transition-colors hover:text-espresso"
                              >
                                View all collections
                                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                              </Link>
                            </div>

                            <Link
                              to="/shop?collection=minimalist"
                              className="group/feature relative block min-h-[250px] overflow-hidden rounded-[2px] bg-cream"
                            >
                              <img
                                src="/images/collection-minimalist.webp"
                                alt="A glowing minimalist candle on a stone pedestal"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/feature:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/25 to-transparent" />
                              <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                                <p className="font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-goldlight">
                                  The Minimalist Edit
                                </p>
                                <p className="mt-1.5 font-serif text-[1.6rem] leading-[1.08]">
                                  Quiet forms for a calmer home.
                                </p>
                                <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em]">
                                  Discover
                                  <span aria-hidden="true" className="transition-transform duration-300 group-hover/feature:translate-x-1">→</span>
                                </span>
                              </div>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link key={item.label} to={item.to} className="nav-link" data-active={active}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              className={cn(iconButtonClass, 'hidden min-[420px]:inline-flex')}
              onClick={openSearch}
              aria-label="Search products"
            >
              <Search className="size-[18px]" strokeWidth={1.5} />
            </button>

            <Link
              to="/account"
              className={cn(iconButtonClass, 'hidden sm:inline-flex')}
              aria-label="Your account"
            >
              <UserRound className="size-[18px]" strokeWidth={1.5} />
            </Link>

            <Link to="/wishlist" className={iconButtonClass} aria-label={`Wishlist, ${wishlistCount} items`}>
              <Heart className="size-[18px]" strokeWidth={1.5} />
              {wishlistCount > 0 && <span className={countBadgeClass(wishlistCount)}>{wishlistCount}</span>}
            </Link>

            <button
              type="button"
              className={iconButtonClass}
              onClick={openCart}
              aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <ShoppingBag className="size-[18px]" strokeWidth={1.5} />
              <span className={countBadgeClass(cartCount)}>{cartCount}</span>
            </button>

            <button
              type="button"
              className={cn(iconButtonClass, 'lg:hidden')}
              onClick={openMenu}
              aria-label="Open menu"
            >
              <Menu className="size-[19px]" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
