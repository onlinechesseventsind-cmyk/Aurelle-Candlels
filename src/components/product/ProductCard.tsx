import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { getCollectionName } from '../../data/collections';
import { getDefaultSize, type Product } from '../../data/products';
import { cn, formatINR } from '../../lib/utils';
import { useShopStore } from '../../store/shopStore';
import { useUiStore } from '../../store/uiStore';
import { ProductBadge } from './Badge';
import { StarRating } from '../ui/StarRating';
import { EASE_LUX } from '../ui/Reveal';

interface ProductCardProps {
  product: Product;
  index?: number;
  className?: string;
  compact?: boolean;
}

export function ProductCard({ product, index = 0, className, compact = false }: ProductCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const defaultSize = getDefaultSize(product);
  const wishlisted = useShopStore((state) => state.wishlist.includes(product.id));
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const addToCart = useShopStore((state) => state.addToCart);
  const openCart = useUiStore((state) => state.openCart);
  const toast = useUiStore((state) => state.toast);

  const secondaryImage = product.images[1] ?? product.images[0];

  const handleQuickAdd = () => {
    addToCart(product.id, defaultSize.id, 1);
    openCart();
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    toast(
      added ? `${product.name} saved to your wishlist.` : `${product.name} removed from your wishlist.`,
      added ? 'success' : 'default',
    );
  };

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px 0px -40px 0px' }}
      transition={{ duration: 0.75, delay: Math.min(index, 7) * 0.07, ease: EASE_LUX }}
      className={cn('group/card relative flex flex-col', className)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-cream">
        <Link
          to={`/product/${product.slug}`}
          className="absolute inset-0 z-10 rounded-[2px] focus-visible:outline-offset-4"
          aria-label={`View ${product.name}`}
        >
          <span className="sr-only">{product.name}</span>
        </Link>

        <img
          src={product.images[0].src}
          alt={product.images[0].alt}
          loading="lazy"
          decoding="async"
          width={900}
          height={1125}
          className="h-full w-full object-cover transition-[transform,opacity] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.045] group-hover/card:opacity-0"
        />
        <img
          src={secondaryImage.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          width={900}
          height={1125}
          className="absolute inset-0 h-full w-full scale-[1.06] object-cover opacity-0 transition-[transform,opacity] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-100 group-hover/card:opacity-100"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover/card:opacity-100"
        />

        {product.badge && <ProductBadge badge={product.badge} className="absolute left-3.5 top-3.5 z-20 sm:left-4 sm:top-4" />}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          className={cn(
            'absolute right-3.5 top-3.5 z-20 inline-flex size-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-4 sm:top-4 sm:size-10',
            wishlisted
              ? 'bg-ivory text-clay shadow-[0_6px_20px_-8px_rgba(53,39,31,0.4)]'
              : 'bg-ivory/80 text-espresso hover:bg-ivory hover:text-clay',
          )}
        >
          <motion.span
            key={String(wishlisted)}
            initial={shouldReduceMotion ? false : { scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 16 }}
            className="inline-flex"
          >
            <Heart className={cn('size-[15px] transition-colors duration-300', wishlisted && 'fill-current')} strokeWidth={1.6} />
          </motion.span>
        </button>

        {/* Desktop quick add — glides in on hover or keyboard focus */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden translate-y-3 p-4 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/card:pointer-events-auto group-focus-within/card:translate-y-0 group-focus-within/card:opacity-100 group-hover/card:pointer-events-auto group-hover/card:translate-y-0 group-hover/card:opacity-100 md:block">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-ivory/95 px-4 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-espresso shadow-[0_12px_30px_-16px_rgba(53,39,31,0.65)] backdrop-blur-md transition-colors duration-400 hover:bg-espresso hover:text-ivory"
          >
            <Plus className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
            Quick Add · {formatINR(defaultSize.price)}
          </button>
        </div>

        {/* Mobile quick add */}
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Quick add ${product.name} to bag`}
          className="absolute bottom-3 right-3 z-20 inline-flex size-10 items-center justify-center rounded-full bg-ivory/95 text-espresso shadow-[0_8px_22px_-10px_rgba(53,39,31,0.6)] backdrop-blur-md transition-colors active:bg-espresso active:text-ivory md:hidden"
        >
          <Plus className="size-4" strokeWidth={1.7} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
            {getCollectionName(product.collection)}
          </p>
          <div className="flex items-center gap-1.5">
            <StarRating rating={product.rating} size={11} />
            <span className="text-[10px] font-medium tabular-nums text-muted">({product.reviewCount})</span>
          </div>
        </div>

        <h3 className={cn('mt-2 font-serif leading-[1.15] text-ink', compact ? 'text-[1.2rem]' : 'text-[1.32rem] sm:text-[1.42rem]')}>
          <Link
            to={`/product/${product.slug}`}
            className="transition-colors duration-300 hover:text-brown focus-visible:outline-offset-4"
          >
            {product.name}
          </Link>
        </h3>

        {!compact && (
          <p className="mt-1.5 line-clamp-2 text-[12.5px] font-light leading-relaxed text-muted">
            {product.description.split('.')[0]}.
          </p>
        )}

        <div className="mt-2.5 flex items-baseline gap-2.5">
          <span className="font-sans text-[13.5px] font-medium tracking-[0.02em] text-ink">
            {formatINR(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="font-sans text-[11.5px] font-light text-muted/80 line-through">
              {formatINR(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
