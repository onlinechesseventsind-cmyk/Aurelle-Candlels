import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  ChevronRight,
  Heart,
  Info,
  Leaf,
  MapPin,
  Package,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { getCollection, getCollectionName } from '../data/collections';
import {
  getDefaultSize,
  getProductBySlug,
  getRelatedProducts,
  type Product,
  type ProductSize,
} from '../data/products';
import { getSampleReviewsForProduct } from '../data/reviews';
import { usePageMeta } from '../lib/seo';
import { addWorkingDays, cn, formatINR, formatLongDate, formatShortDate, isValidPincode } from '../lib/utils';
import { useShopStore } from '../store/shopStore';
import { useUiStore } from '../store/uiStore';
import { ProductBadge } from '../components/product/Badge';
import { ProductCard } from '../components/product/ProductCard';
import { Accordion, type AccordionItem } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { EASE_LUX, Reveal } from '../components/ui/Reveal';
import { StarRating } from '../components/ui/StarRating';
import { NotFoundContent } from './NotFound';

function parseSize(product: Product, sizeId: string | null): ProductSize {
  return product.sizes.find((size) => size.id === sizeId) ?? getDefaultSize(product);
}

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return <NotFoundContent />;
  }

  return <ProductDetail key={product.id} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const defaultSize = getDefaultSize(product);
  const collection = getCollection(product.collection);
  const related = useMemo(() => getRelatedProducts(product, 4), [product]);
  const reviews = useMemo(() => getSampleReviewsForProduct(product.id), [product.id]);

  const [sizeId, setSizeId] = useState<ProductSize['id']>(defaultSize.id);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [justAdded, setJustAdded] = useState(false);
  const addedTimer = useRef<number | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const wishlisted = useShopStore((state) => state.wishlist.includes(product.id));
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const addToCart = useShopStore((state) => state.addToCart);
  const openCart = useUiStore((state) => state.openCart);
  const toast = useUiStore((state) => state.toast);

  const size = parseSize(product, sizeId);
  const noteLabels = product.noteLabels ?? ['Top Notes', 'Heart Notes', 'Base Notes'];
  const notesHeading = product.collection === 'gift' ? 'Inside the Box' : 'Fragrance Notes';

  usePageMeta(
    product.name,
    `${product.tagline} ${product.description.slice(0, 130)}`,
  );

  useEffect(() => {
    setSizeId(defaultSize.id);
    setQuantity(1);
    setActiveImage(0);
    setPincode('');
    setPincodeResult(null);
    setJustAdded(false);
  }, [product.id, defaultSize.id]);

  useEffect(
    () => () => {
      if (addedTimer.current) window.clearTimeout(addedTimer.current);
    },
    [],
  );

  const handleAdd = (openDrawer = true) => {
    addToCart(product.id, size.id, quantity);
    if (openDrawer) {
      openCart();
    } else {
      setJustAdded(true);
      toast(`${quantity} × ${product.name} (${size.label}) added to your bag.`, 'success');
      if (addedTimer.current) window.clearTimeout(addedTimer.current);
      addedTimer.current = window.setTimeout(() => setJustAdded(false), 2200);
    }
  };

  const handleBuyNow = () => {
    addToCart(product.id, size.id, quantity);
    navigate('/checkout');
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    toast(
      added ? `${product.name} saved to your wishlist.` : `${product.name} removed from your wishlist.`,
      added ? 'success' : 'default',
    );
  };

  const handlePinCheck = () => {
    const clean = pincode.trim();
    if (!isValidPincode(clean)) {
      setPincodeResult({ ok: false, message: 'Please enter a valid 6-digit Indian PIN code.' });
      return;
    }
    const metro = /^[1-5]/.test(clean);
    const days = metro ? 3 : 5;
    const estimate = addWorkingDays(new Date(), days);
    setPincodeResult({
      ok: true,
      message: `Delivery available to ${clean} — estimated by ${formatLongDate(estimate)}. Cash on Delivery available.`,
    });
  };

  const handleZoomMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${Math.max(0, Math.min(100, x))}% ${Math.max(0, Math.min(100, y))}%`);
  };

  const handleGalleryScroll = () => {
    const track = galleryRef.current;
    if (!track) return;
    const index = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    if (index !== activeImage) setActiveImage(Math.max(0, Math.min(product.images.length - 1, index)));
  };

  const selectImage = (index: number) => {
    setActiveImage(index);
    const track = galleryRef.current;
    if (track && track.scrollWidth > track.clientWidth + 8) {
      const card = track.children[index] as HTMLElement | undefined;
      if (card) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
      }
    }
  };

  const accordionItems: AccordionItem[] = [
    {
      id: 'description',
      title: 'Description',
      content: (
        <div className="space-y-3">
          <p>{product.description}</p>
          <p className="text-muted/85">{product.tagline}</p>
        </div>
      ),
    },
    {
      id: 'notes',
      title: notesHeading,
      content: (
        <dl className="space-y-4">
          {[product.notes.top, product.notes.heart, product.notes.base].map((notes, index) => (
            <div key={noteLabels[index]} className="grid grid-cols-[110px_1fr] gap-4 sm:grid-cols-[140px_1fr]">
              <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-brown">
                {noteLabels[index]}
              </dt>
              <dd className="text-[13.5px] font-light leading-relaxed text-muted">{notes.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: 'ingredients',
      title: 'Ingredients & Materials',
      content: (
        <ul className="space-y-2.5">
          {product.ingredients.map((ingredient) => (
            <li key={ingredient} className="flex items-start gap-2.5">
              <Leaf className="mt-1 size-3.5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <span>{ingredient}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'care',
      title: 'Burn & Care Guide',
      content: (
        <div className="space-y-3">
          <p>
            Trim the wick to 5 mm before every burn. On first lighting, let the wax melt evenly to the edge of the
            vessel — around two hours for Classic — to prevent tunnelling.
          </p>
          <p>
            Never burn for longer than four hours at a time, and discontinue use when 10 mm of wax remains. Always
            place on a heat-resistant surface, away from drafts, children and pets.
          </p>
          <p>
            Once finished, wash the vessel with warm soapy water and repurpose it as a planter, brush pot or keepsake
            jar.
          </p>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'Shipping & Returns',
      content: (
        <div className="space-y-3">
          <p>
            In-stock orders are dispatched within 24–48 working hours. Complimentary shipping on orders above ₹1,499;
            a flat fee of ₹99 applies below that. Cash on Delivery is available across most Indian PIN codes.
          </p>
          <p>
            Damaged or faulty items are replaced or refunded — just write to us within 48 hours with a photograph.
            Unused, unlit candles in original packaging can be returned within 7 days. Read our{' '}
            <Link to="/info/shipping-policy" className="text-brown underline decoration-brown/30 underline-offset-4 hover:text-espresso">
              Shipping Policy
            </Link>{' '}
            and{' '}
            <Link to="/info/returns-refunds" className="text-brown underline decoration-brown/30 underline-offset-4 hover:text-espresso">
              Returns & Refunds
            </Link>{' '}
            for full details.
          </p>
        </div>
      ),
    },
  ];

  const trustPoints = [
    { icon: Truck, title: 'Free Shipping', copy: 'On orders above ₹1,499' },
    { icon: ShieldCheck, title: 'Secure Checkout', copy: 'COD available pan-India' },
    { icon: Package, title: 'Gift-Ready Packaging', copy: 'Handwritten note on request' },
    { icon: RefreshCcw, title: 'Easy Returns', copy: '7-day unused returns' },
  ];

  const averageSampleRating = reviews.length
    ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length
    : product.rating;

  return (
    <div className="bg-ivory">
      <div className="shell pb-16 pt-28 sm:pt-32 lg:pt-36">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight className="size-3" strokeWidth={1.6} aria-hidden="true" />
          <Link to="/shop" className="transition-colors hover:text-ink">
            Shop
          </Link>
          <ChevronRight className="size-3" strokeWidth={1.6} aria-hidden="true" />
          <Link to={`/shop?collection=${product.collection}`} className="transition-colors hover:text-ink">
            {getCollectionName(product.collection)}
          </Link>
          <ChevronRight className="size-3" strokeWidth={1.6} aria-hidden="true" />
          <span className="text-ink">{product.name}</span>
        </nav>

        {/* Gallery + details */}
        <div className="mt-7 grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-4 sm:flex-row-reverse sm:gap-4 lg:gap-5">
              {/* Thumbnails (desktop) */}
              <div className="hidden shrink-0 flex-col gap-3 sm:flex">
                {product.images.map((image, index) => (
                  <button
                    key={image.src + index}
                    type="button"
                    onClick={() => selectImage(index)}
                    aria-label={`View image ${index + 1} of ${product.images.length}`}
                    aria-pressed={activeImage === index}
                    className={cn(
                      'relative block h-[92px] w-[74px] overflow-hidden rounded-[2px] bg-cream transition-all duration-500 lg:h-[104px] lg:w-[84px]',
                      activeImage === index
                        ? 'ring-1 ring-espresso ring-offset-2 ring-offset-ivory'
                        : 'opacity-70 hover:opacity-100',
                    )}
                  >
                    <img
                      src={image.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main gallery — swipeable on touch, zoomable on desktop pointer */}
              <div className="relative min-w-0 flex-1">
                <div
                  ref={galleryRef}
                  onScroll={handleGalleryScroll}
                  className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-[2px] bg-cream sm:block sm:overflow-visible"
                >
                  {product.images.map((image, index) => (
                    <div
                      key={image.src + index}
                      className={cn(
                        'relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden rounded-[2px] bg-cream sm:aspect-[5/6]',
                        index !== activeImage && 'sm:hidden',
                      )}
                    >
                      {index === activeImage ? (
                        <div
                          className="h-full w-full cursor-zoom-in overflow-hidden"
                          onMouseEnter={() => setZoom(true)}
                          onMouseLeave={() => setZoom(false)}
                          onMouseMove={handleZoomMove}
                        >
                          <img
                            src={image.src}
                            alt={image.alt}
                            width={1000}
                            height={1200}
                            decoding="async"
                            fetchPriority={index === 0 ? 'high' : 'auto'}
                            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                            style={{
                              transformOrigin: zoomOrigin,
                              transform: zoom && !shouldReduceMotion ? 'scale(1.7)' : 'scale(1)',
                              transitionDuration: zoom ? '180ms' : '700ms',
                            }}
                          />
                        </div>
                      ) : (
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      )}

                      <AnimatePresence>
                        {index === activeImage && product.badge && (
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute left-4 top-4 z-10"
                          >
                            <ProductBadge badge={product.badge} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>

                {/* Mobile dots */}
                <div className="mt-4 flex items-center justify-center gap-1.5 sm:hidden" aria-hidden="true">
                  {product.images.map((image, index) => (
                    <button
                      key={image.src + index}
                      type="button"
                      tabIndex={-1}
                      onClick={() => selectImage(index)}
                      className={cn(
                        'h-1 rounded-full transition-all duration-500',
                        activeImage === index ? 'w-6 bg-espresso' : 'w-2 bg-espresso/20',
                      )}
                    />
                  ))}
                </div>

                <p className="mt-4 hidden items-center gap-2 text-[10.5px] font-light tracking-[0.04em] text-muted sm:flex">
                  <span className="inline-block size-1 rounded-full bg-gold" aria-hidden="true" />
                  Hover over the image to admire the details up close
                </p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-brown">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                {collection?.name ?? getCollectionName(product.collection)}
              </p>

              <h1 className="mt-3.5 font-serif text-[2.3rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-[2.8rem] xl:text-[3.05rem]">
                {product.name}
              </h1>
              <p className="mt-2.5 font-serif text-[1.3rem] italic leading-snug text-brown">{product.tagline}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <StarRating rating={product.rating} size={14} showValue />
                <span className="text-[11.5px] font-light text-muted">
                  {product.reviewCount} reviews
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brown/20 px-2.5 py-1 text-[8.5px] font-medium uppercase tracking-[0.16em] text-brown">
                  <Info className="size-2.5" strokeWidth={2} aria-hidden="true" />
                  Sample rating
                </span>
              </div>

              {/* Price */}
              <div className="mt-6 flex flex-wrap items-baseline gap-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={size.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_LUX }}
                    className="font-serif text-[2.2rem] font-medium leading-none text-ink"
                  >
                    {formatINR(size.price)}
                  </motion.span>
                </AnimatePresence>
                {product.compareAtPrice && size.id === 'classic' && (
                  <span className="text-[15px] font-light text-muted/80 line-through">
                    {formatINR(product.compareAtPrice)}
                  </span>
                )}
                {product.compareAtPrice && size.id === 'classic' && (
                  <span className="rounded-[2px] bg-gold/20 px-2 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-brown">
                    Save {formatINR(product.compareAtPrice - size.price)}
                  </span>
                )}
                <span className="w-full text-[11px] font-light text-muted">MRP inclusive of all taxes</span>
              </div>

              <p className="mt-5 text-[14px] font-light leading-[1.85] text-muted">{product.description}</p>

              {/* Sizes */}
              <fieldset className="mt-7">
                <legend className="flex w-full items-baseline justify-between gap-4">
                  <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-ink">
                    Choose Your Size
                  </span>
                  <span className="text-[11px] font-light text-muted">Selected: {size.label} · {size.weight}</span>
                </legend>
                <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                  {product.sizes.map((option) => {
                    const active = option.id === sizeId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSizeId(option.id)}
                        aria-pressed={active}
                        className={cn(
                          'relative flex flex-col items-start rounded-[2px] border px-3.5 py-3 text-left transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          active
                            ? 'border-espresso bg-espresso text-ivory shadow-[0_14px_30px_-20px_rgba(53,39,31,0.7)]'
                            : 'border-espresso/15 text-ink hover:border-espresso/45 hover:bg-cream/50',
                        )}
                      >
                        <span className="font-serif text-[1.2rem] leading-none">{option.label}</span>
                        <span className={cn('mt-1.5 text-[10.5px] font-light', active ? 'text-ivory/65' : 'text-muted')}>
                          {option.weight}
                        </span>
                        <span className="mt-2 text-[12px] font-medium tabular-nums">{formatINR(option.price)}</span>
                        {active && (
                          <span className="absolute right-2.5 top-2.5 flex size-4 items-center justify-center rounded-full bg-gold text-espresso">
                            <Check className="size-2.5" strokeWidth={2.4} aria-hidden="true" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 flex items-center gap-2 text-[11.5px] font-light text-muted">
                  <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
                  {product.collection === 'gift'
                    ? `${size.label} · ${size.weight} · Ready to gift`
                    : `Approximate burn time: ${size.burnTime}`}
                </p>
              </fieldset>

              {/* Quantity + actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <QuantityStepper value={quantity} onChange={setQuantity} label={`Quantity for ${product.name}`} className="h-[3.1rem]" />
                <Button onClick={() => handleAdd(true)} size="lg" className="min-w-[168px] flex-1" arrow>
                  Add to Bag
                </Button>
                <button
                  type="button"
                  onClick={handleWishlist}
                  aria-pressed={wishlisted}
                  aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                  className={cn(
                    'inline-flex size-[3.1rem] shrink-0 items-center justify-center rounded-[2px] border transition-all duration-400',
                    wishlisted
                      ? 'border-clay/40 bg-clay/[0.06] text-clay'
                      : 'border-espresso/18 text-ink hover:border-clay/50 hover:text-clay',
                  )}
                >
                  <motion.span
                    key={String(wishlisted)}
                    initial={shouldReduceMotion ? false : { scale: 0.7 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 16 }}
                    className="inline-flex"
                  >
                    <Heart className={cn('size-[18px]', wishlisted && 'fill-current')} strokeWidth={1.5} />
                  </motion.span>
                </button>
              </div>
              <button
                type="button"
                onClick={handleBuyNow}
                className="mt-3 inline-flex h-[3.1rem] w-full items-center justify-center gap-2 rounded-[2px] border border-espresso/25 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:border-espresso hover:bg-cream"
              >
                <ShoppingBag className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                Buy It Now
              </button>
              <div className="mt-2 min-h-[1.25rem] text-center" aria-live="polite">
                {justAdded && (
                  <p className="inline-flex items-center gap-1.5 text-[11.5px] font-light text-brown">
                    <Check className="size-3.5" strokeWidth={1.8} aria-hidden="true" />
                    Added to your bag — {quantity} × {size.label}
                  </p>
                )}
              </div>

              {/* Pincode check */}
              <div className="mt-6 rounded-[2px] border border-espresso/[0.1] bg-cream/45 p-4 sm:p-5">
                <label htmlFor="pincode-check" className="flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-ink">
                  <MapPin className="size-3.5 text-brown" strokeWidth={1.5} aria-hidden="true" />
                  Check delivery to your PIN code
                </label>
                <div className="mt-3 flex gap-2.5">
                  <input
                    id="pincode-check"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(event) => {
                      setPincode(event.target.value.replace(/\D/g, '').slice(0, 6));
                      setPincodeResult(null);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') handlePinCheck();
                    }}
                    placeholder="e.g. 400001"
                    aria-invalid={pincodeResult ? !pincodeResult.ok : undefined}
                    aria-describedby={pincodeResult ? 'pincode-result' : undefined}
                    className="field h-11 flex-1 bg-ivory/70 text-[13px] tracking-[0.08em]"
                  />
                  <button
                    type="button"
                    onClick={handlePinCheck}
                    className="inline-flex h-11 shrink-0 items-center justify-center rounded-[2px] bg-espresso px-5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-brown"
                  >
                    Check
                  </button>
                </div>
                {pincodeResult && (
                  <p
                    id="pincode-result"
                    role={pincodeResult.ok ? 'status' : 'alert'}
                    className={cn(
                      'mt-3 flex items-start gap-2 text-[12px] leading-relaxed',
                      pincodeResult.ok ? 'text-brown' : 'text-clay',
                    )}
                  >
                    {pincodeResult.ok ? (
                      <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    ) : (
                      <Info className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    )}
                    <span>{pincodeResult.message}</span>
                  </p>
                )}
              </div>

              {/* Trust points */}
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
                {trustPoints.map((point) => {
                  const Icon = point.icon;
                  return (
                    <li key={point.title} className="flex items-start gap-3">
                      <Icon className="mt-0.5 size-[18px] shrink-0 text-brown" strokeWidth={1.4} aria-hidden="true" />
                      <div>
                        <p className="text-[12px] font-medium tracking-[0.01em] text-ink">{point.title}</p>
                        <p className="mt-0.5 text-[11px] font-light leading-snug text-muted">{point.copy}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Accordions */}
        <div className="mt-16 grid gap-10 border-t border-espresso/[0.08] pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-16 lg:pt-14">
          <div className="lg:col-span-5">
            <p className="eyebrow text-brown">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              The Details
            </p>
            <h2 className="mt-4 font-serif text-[2.2rem] font-medium leading-[1.04] tracking-[-0.015em] text-ink sm:text-[2.7rem]">
              Everything you’d like <em className="font-light italic text-brown">to know.</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm font-light leading-[1.85] text-muted">
              From the notes inside to the way we pack your parcel — a closer look at what makes this candle
              special.
            </p>
            <div className="mt-7 hidden overflow-hidden rounded-[2px] lg:block">
              <img
                src={product.images[product.images.length - 1].src}
                alt={product.images[product.images.length - 1].alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <Accordion items={accordionItems} />
          </div>
        </div>

        {/* Reviews (sample) */}
        <section className="mt-16 lg:mt-24" aria-labelledby="product-reviews-heading">
          <div className="flex flex-col gap-6 border-t border-espresso/[0.08] pt-10 sm:flex-row sm:items-end sm:justify-between lg:pt-14">
            <div>
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Kind Words
              </p>
              <h2 id="product-reviews-heading" className="mt-4 font-serif text-[2.2rem] font-medium leading-[1.04] tracking-[-0.015em] text-ink sm:text-[2.7rem]">
                What people are <em className="font-light italic text-brown">saying.</em>
              </h2>
            </div>
            <div className="flex items-center gap-4 rounded-[2px] border border-espresso/[0.1] bg-cream/50 px-5 py-3.5">
              <span className="font-serif text-[2.2rem] leading-none text-ink">{averageSampleRating.toFixed(1)}</span>
              <div>
                <StarRating rating={averageSampleRating} size={13} />
                <p className="mt-1 text-[10.5px] font-light text-muted">Based on sample feedback</p>
              </div>
            </div>
          </div>

          <p className="mt-6 inline-flex items-start gap-2.5 rounded-[2px] border border-brown/20 bg-cream/40 px-4 py-2.5 text-[11.5px] font-light leading-relaxed text-brown">
            <Info className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <span>
              <strong className="font-medium">Sample reviews — for preview.</strong> These are illustrative examples,
              not verified purchases. Verified customer reviews will appear here once connected.
            </span>
          </p>

          {reviews.length > 0 ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review, index) => (
                <Reveal key={review.id} delay={index * 0.06}>
                  <article className="flex h-full flex-col rounded-[2px] border border-espresso/[0.08] bg-ivory p-6 shadow-[0_16px_40px_-36px_rgba(53,39,31,0.35)]">
                    <div className="flex items-center justify-between gap-3">
                      <StarRating rating={review.rating} size={12} />
                      <span className="rounded-full border border-brown/20 px-2.5 py-1 font-sans text-[8.5px] font-medium uppercase tracking-[0.16em] text-brown/80">
                        Sample
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-[1.35rem] leading-[1.2] text-ink">“{review.title}”</h3>
                    <p className="mt-2.5 flex-1 text-[13px] font-light leading-[1.85] text-muted">{review.body}</p>
                    <footer className="mt-5 flex items-center justify-between gap-3 border-t border-espresso/[0.08] pt-4">
                      <p className="text-[12px] font-medium text-ink">
                        {review.name} <span className="ml-1 font-normal text-muted/80">· {review.location}</span>
                      </p>
                      <time dateTime={review.date} className="shrink-0 text-[10.5px] font-light text-muted/80">
                        {formatShortDate(review.date)}
                      </time>
                    </footer>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[2px] border border-dashed border-espresso/15 bg-cream/30 px-6 py-10 text-center">
              <p className="font-serif text-[1.5rem] text-ink">No sample reviews for this candle yet.</p>
              <p className="mx-auto mt-2 max-w-md text-[13px] font-light leading-relaxed text-muted">
                Be the first to share your thoughts once verified reviews are enabled — or explore our other
                bestsellers to read their sample notes.
              </p>
              <Link to="/shop" className="mt-4 inline-block text-[10.5px] font-medium uppercase tracking-[0.18em] text-brown underline decoration-brown/30 underline-offset-4 hover:text-espresso">
                Browse all candles
              </Link>
            </div>
          )}
        </section>

        {/* Related */}
        <section className="mt-20 lg:mt-28" aria-labelledby="related-heading">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                You May Also Love
              </p>
              <h2 id="related-heading" className="mt-4 font-serif text-[2.2rem] font-medium leading-[1.04] tracking-[-0.015em] text-ink sm:text-[2.7rem]">
                Complete the <em className="font-light italic text-brown">ritual.</em>
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:text-brown"
            >
              View all candles
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
            {related.map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile sticky add-to-bag bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-espresso/10 bg-ivory/95 px-4 py-3 backdrop-blur-lg lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-[1.05rem] leading-tight text-ink">{product.name}</p>
            <p className="text-[11px] font-light text-muted">
              {size.label} · {formatINR(size.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleAdd(true)}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[2px] bg-espresso px-6 font-sans text-[10.5px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors active:bg-brown"
          >
            <ShoppingBag className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
            Add to Bag
          </button>
        </div>
      </div>
      {/* Spacer so the sticky bar never covers footer content on mobile */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </div>
  );
}
