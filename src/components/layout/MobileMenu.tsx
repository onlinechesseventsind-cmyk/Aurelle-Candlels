import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Heart, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { collections } from '../../data/collections';
import { useCartDetails } from '../../hooks/useCart';
import { useShopStore } from '../../store/shopStore';
import { useUiStore } from '../../store/uiStore';
import { Logo } from '../ui/Logo';
import { EASE_LUX } from '../ui/Reveal';

const primaryLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Journal', to: '/journal' },
];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.16 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_LUX } },
};

export function MobileMenu() {
  const menuOpen = useUiStore((state) => state.menuOpen);
  const closeMenu = useUiStore((state) => state.closeMenu);
  const openCart = useUiStore((state) => state.openCart);
  const openSearch = useUiStore((state) => state.openSearch);
  const cartCount = useCartDetails().count;
  const wishlistCount = useShopStore((state) => state.wishlist.length);
  const wishlist = useShopStore((state) => state.wishlist);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, closeMenu]);

  return (
    <AnimatePresence>
      {menuOpen && (
        <>
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={closeMenu}
            className="fixed inset-0 z-[70] bg-espresso/45 backdrop-blur-[3px] lg:hidden"
            aria-hidden="true"
          />

          <motion.aside
            key="menu-panel"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.62, ease: EASE_LUX }}
            className="fixed inset-y-0 right-0 z-[75] flex h-dvh w-full max-w-[430px] flex-col bg-ivory text-ink shadow-lux lg:hidden"
          >
            <div className="flex items-center justify-between px-6 pb-4 pt-5">
              <Logo onClick={closeMenu} />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream"
              >
                <X className="size-5" strokeWidth={1.4} />
              </button>
            </div>

            <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-8 pt-3">
              <motion.nav aria-label="Mobile navigation" variants={listVariants} initial="hidden" animate="show">
                {primaryLinks.map((link, index) => (
                  <motion.div key={link.to} variants={itemVariants} className="border-b border-espresso/[0.08]">
                    <Link
                      to={link.to}
                      onClick={closeMenu}
                      className="group flex items-baseline gap-4 py-4"
                    >
                      <span className="font-sans text-[9px] font-medium tracking-[0.2em] text-gold">
                        0{index + 1}
                      </span>
                      <span className="font-serif text-[2rem] leading-none tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-brown">
                        {link.label}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="ml-auto size-4 -translate-x-1 text-muted opacity-0 transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100"
                        strokeWidth={1.4}
                      />
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>

              <motion.div
                variants={listVariants}
                initial="hidden"
                animate="show"
                className="mt-7"
              >
                <motion.p variants={itemVariants} className="eyebrow text-muted">
                  Explore Collections
                </motion.p>
                <motion.div variants={itemVariants} className="mt-3.5 grid grid-cols-2 gap-2.5">
                  {collections.map((collection) => (
                    <Link
                      key={collection.id}
                      to={`/shop?collection=${collection.id}`}
                      onClick={closeMenu}
                      className="group relative aspect-[5/4] overflow-hidden rounded-[2px] bg-cream"
                    >
                      <img
                        src={collection.image}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/15 to-transparent" />
                      <span className="absolute inset-x-0 bottom-0 p-3 font-serif text-[1.05rem] leading-tight text-ivory">
                        {collection.name}
                      </span>
                    </Link>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                variants={listVariants}
                initial="hidden"
                animate="show"
                className="mt-8 grid grid-cols-3 gap-2 border-y border-espresso/[0.08] py-4"
              >
                <motion.button
                  variants={itemVariants}
                  type="button"
                  onClick={() => {
                    closeMenu();
                    window.setTimeout(openSearch, 260);
                  }}
                  className="flex flex-col items-center gap-1.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink/80 transition-colors hover:text-brown"
                >
                  <Search className="size-[18px]" strokeWidth={1.5} />
                  Search
                </motion.button>
                <motion.div variants={itemVariants}>
                  <Link
                    to="/wishlist"
                    onClick={closeMenu}
                    className="flex flex-col items-center gap-1.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink/80 transition-colors hover:text-brown"
                  >
                    <span className="relative">
                      <Heart className="size-[18px]" strokeWidth={1.5} />
                      {wishlist.length > 0 && (
                        <span className="absolute -right-2 -top-1.5 flex size-4 items-center justify-center rounded-full bg-gold text-[8px] font-semibold text-espresso">
                          {wishlistCount}
                        </span>
                      )}
                    </span>
                    Wishlist
                  </Link>
                </motion.div>
                <motion.button
                  variants={itemVariants}
                  type="button"
                  onClick={() => {
                    closeMenu();
                    window.setTimeout(openCart, 260);
                  }}
                  className="flex flex-col items-center gap-1.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink/80 transition-colors hover:text-brown"
                >
                  <span className="relative">
                    <ShoppingBag className="size-[18px]" strokeWidth={1.5} />
                    {cartCount > 0 && (
                      <span className="absolute -right-2 -top-1.5 flex size-4 items-center justify-center rounded-full bg-gold text-[8px] font-semibold text-espresso">
                        {cartCount}
                      </span>
                    )}
                  </span>
                  Bag
                </motion.button>
              </motion.div>

              <motion.div variants={listVariants} initial="hidden" animate="show" className="mt-6 flex flex-col gap-4">
                <motion.div variants={itemVariants} className="flex items-center justify-between">
                  <Link
                    to="/account"
                    onClick={closeMenu}
                    className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-brown"
                  >
                    <UserRound className="size-4" strokeWidth={1.5} />
                    My Account
                  </Link>
                  <Link
                    to="/contact"
                    onClick={closeMenu}
                    className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-brown"
                  >
                    Contact
                  </Link>
                </motion.div>
                <motion.div variants={itemVariants} className="flex items-center gap-5 text-[11px] font-light text-muted">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-brown">
                    Instagram
                  </a>
                  <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-brown">
                    Pinterest
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-brown">
                    Facebook
                  </a>
                </motion.div>
                <motion.p variants={itemVariants} className="mt-2 font-serif text-[1.2rem] italic text-muted">
                  Light your moments. Feel the difference.
                </motion.p>
              </motion.div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
