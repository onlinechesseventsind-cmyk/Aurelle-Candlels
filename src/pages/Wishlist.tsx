import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { getDefaultSize, getProductById, type Product } from '../data/products';
import { usePageMeta } from '../lib/seo';
import { useShopStore } from '../store/shopStore';
import { useUiStore } from '../store/uiStore';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/ui/Button';

export default function Wishlist() {
  usePageMeta('Your Wishlist', 'Candles you have saved for later at Aurelle Candles.');

  const wishlist = useShopStore((state) => state.wishlist);
  const addToCart = useShopStore((state) => state.addToCart);
  const openCart = useUiStore((state) => state.openCart);
  const toast = useUiStore((state) => state.toast);

  const savedProducts = wishlist
    .map((id) => getProductById(id))
    .filter((product): product is Product => Boolean(product));

  const handleAddAll = () => {
    if (savedProducts.length === 0) return;
    savedProducts.forEach((product) => addToCart(product.id, getDefaultSize(product).id, 1));
    toast(
      `${savedProducts.length} ${savedProducts.length === 1 ? 'candle' : 'candles'} moved to your bag.`,
      'success',
    );
    openCart();
  };

  return (
    <div className="bg-ivory">
      <section className="relative overflow-hidden border-b border-espresso/[0.07] bg-cream/60 pb-12 pt-32 sm:pb-14 sm:pt-40">
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Wishlist</span>
          </nav>
          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Saved for Later
              </p>
              <h1 className="mt-4 font-serif text-[2.6rem] font-medium leading-[1.0] tracking-[-0.015em] text-ink sm:text-[3.3rem] lg:text-[3.8rem]">
                Your <em className="font-light italic text-brown">Wishlist</em>
              </h1>
            </div>
            <p className="max-w-xs text-sm font-light leading-[1.85] text-muted">
              {savedProducts.length > 0
                ? `${savedProducts.length} ${savedProducts.length === 1 ? 'candle' : 'candles'} saved on this device. They’ll be here when you return.`
                : 'Tap the heart on any candle to keep it close for later.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="shell">
          {savedProducts.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-[2px] border border-espresso/[0.08] bg-cream/40 px-6 py-16 text-center sm:px-12 sm:py-20">
              <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-ivory shadow-card" aria-hidden="true">
                <Heart className="size-7 text-clay" strokeWidth={1.2} />
              </span>
              <h2 className="mt-7 font-serif text-[2.1rem] leading-[1.08] text-ink sm:text-[2.4rem]">
                Nothing saved <em className="font-light italic text-brown">just yet.</em>
              </h2>
              <p className="mx-auto mt-3 max-w-sm text-sm font-light leading-[1.85] text-muted">
                Wander through the boutique and tap the heart on the scents that speak to you — your wishlist stays
                saved right here in your browser.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                <Button to="/shop" arrow magnetic>
                  Explore the Collection
                </Button>
                <Button to="/collections" variant="outline" arrow magnetic>
                  Browse Collections
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-espresso/[0.08] pb-5">
                <p className="text-[12px] font-light text-muted">
                  <span className="font-medium text-ink">{savedProducts.length}</span>{' '}
                  {savedProducts.length === 1 ? 'item' : 'items'} saved
                </p>
                <button
                  type="button"
                  onClick={handleAddAll}
                  className="inline-flex h-11 items-center justify-center gap-2.5 rounded-[2px] bg-espresso px-6 font-sans text-[10.5px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors duration-500 hover:bg-brown"
                >
                  <ShoppingBag className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                  Add All to Bag
                </button>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
                {savedProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
