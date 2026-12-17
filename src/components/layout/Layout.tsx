import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { useUiStore } from '../../store/uiStore';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileMenu } from './MobileMenu';
import { ScrollProgress } from './ScrollProgress';
import { SearchOverlay } from './SearchOverlay';
import { Toasts } from '../ui/Toasts';

/**
 * Shared site chrome. `children` receives the animated page outlet so the
 * header, footer and drawers stay mounted across route changes.
 */
export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const cartOpen = useUiStore((state) => state.cartOpen);
  const searchOpen = useUiStore((state) => state.searchOpen);
  const menuOpen = useUiStore((state) => state.menuOpen);

  useLockBodyScroll(cartOpen || searchOpen || menuOpen);

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
    useUiStore.getState().closeOverlays();
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-ivory">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-[2px] focus:bg-espresso focus:px-5 focus:py-3 focus:text-[11px] focus:uppercase focus:tracking-[0.18em] focus:text-ivory"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      <CartDrawer />
      <SearchOverlay />
      <MobileMenu />
      <Toasts />
    </div>
  );
}
