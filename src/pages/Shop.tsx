import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { collections, getCollectionName, type CollectionId } from '../data/collections';
import { PRICE_BOUNDS, products, type Product } from '../data/products';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { usePageMeta } from '../lib/seo';
import { cn, formatINR } from '../lib/utils';
import { useUiStore } from '../store/uiStore';
import { ProductCard } from '../components/product/ProductCard';
import { EASE_LUX } from '../components/ui/Reveal';

type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'newest';

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Arrivals' },
];

const PAGE_SIZE = 8;
const PRICE_MIN = Math.floor(PRICE_BOUNDS.min / 100) * 100;
const PRICE_MAX = Math.ceil(PRICE_BOUNDS.max / 100) * 100;

function parseSort(value: string | null): SortKey {
  return sortOptions.some((option) => option.value === value) ? (value as SortKey) : 'popular';
}

function parseCollection(value: string | null): CollectionId | 'all' {
  return collections.some((collection) => collection.id === value) ? (value as CollectionId) : 'all';
}

function productMatchesQuery(product: Product, query: string): boolean {
  if (!query) return true;
  const haystack = [
    product.name,
    product.tagline,
    product.description,
    getCollectionName(product.collection),
    ...product.tags,
    ...product.notes.top,
    ...product.notes.heart,
    ...product.notes.base,
  ]
    .join(' ')
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

/**
 * The price shown on product cards (Classic size). Sorting and the price filter
 * both use this value so the order on screen always matches the visible prices.
 */
function displayPrice(product: Product): number {
  return product.price;
}

interface FilterContentProps {
  query: string;
  onQueryChange: (value: string) => void;
  collection: CollectionId | 'all';
  onCollectionChange: (value: CollectionId | 'all') => void;
  maxPrice: number;
  onMaxPriceChange: (value: number) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  resultCount: number;
}

function FilterContent({
  query,
  onQueryChange,
  collection,
  onCollectionChange,
  maxPrice,
  onMaxPriceChange,
  onReset,
  hasActiveFilters,
  resultCount,
}: FilterContentProps) {
  const countFor = (id: CollectionId | 'all') =>
    id === 'all'
      ? products.length
      : products.filter((product) => product.collection === id && displayPrice(product) <= maxPrice && productMatchesQuery(product, query))
          .length;

  return (
    <div className="space-y-9">
      <div>
        <h3 className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-muted">Search</h3>
        <div className="relative mt-3.5">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted/70"
            strokeWidth={1.5}
          />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search candles, notes…"
            aria-label="Search products"
            className="field h-11 pl-10 pr-9 text-[13px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-ink"
            >
              <X className="size-3.5" strokeWidth={1.6} />
            </button>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-muted">Collections</h3>
        <ul className="mt-4 space-y-1">
          {[{ id: 'all' as const, name: 'All Candles' }, ...collections].map((entry) => {
            const active = collection === entry.id;
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => onCollectionChange(entry.id)}
                  aria-pressed={active}
                  className={cn(
                    'group flex w-full items-center justify-between gap-3 rounded-[2px] px-2.5 py-2.5 text-left text-[13.5px] transition-colors duration-300',
                    active ? 'bg-espresso text-ivory' : 'text-ink/80 hover:bg-cream/70 hover:text-ink',
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'inline-flex size-3.5 items-center justify-center rounded-full border transition-colors',
                        active ? 'border-gold bg-gold' : 'border-espresso/25 group-hover:border-espresso/50',
                      )}
                    >
                      {active && <span className="size-1.5 rounded-full bg-espresso" />}
                    </span>
                    {entry.name}
                  </span>
                  <span
                    className={cn(
                      'text-[10.5px] tabular-nums',
                      active ? 'text-ivory/60' : 'text-muted/75',
                    )}
                  >
                    {countFor(entry.id)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <h3 className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-muted">Price</h3>
          <span className="text-[11.5px] font-light text-ink">Under {formatINR(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={100}
          value={maxPrice}
          onChange={(event) => onMaxPriceChange(Number(event.target.value))}
          aria-label="Maximum price"
          className="mt-4 h-1 w-full cursor-pointer appearance-none rounded-full bg-espresso/12 accent-espresso"
        />
        <div className="mt-2 flex justify-between text-[10.5px] font-light text-muted">
          <span>{formatINR(PRICE_MIN)}</span>
          <span>{formatINR(PRICE_MAX)}</span>
        </div>
      </div>

      {/* Fragrance mood tags */}
      <div>
        <h3 className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-muted">A Quiet Promise</h3>
        <ul className="mt-4 space-y-2.5 text-[12.5px] font-light leading-relaxed text-muted">
          <li className="flex items-start gap-2.5">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            100% natural soy wax, hand-poured in small batches
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            Complimentary shipping on orders above ₹1,499
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            Cash on Delivery across India
          </li>
        </ul>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-brown underline decoration-brown/30 underline-offset-4 transition-colors hover:text-espresso"
        >
          Reset all filters
          <span className="sr-only">({resultCount} results currently shown)</span>
        </button>
      )}
    </div>
  );
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filtersOpen = useUiStore((state) => state.filtersOpen);
  const openFilters = useUiStore((state) => state.openFilters);
  const closeFilters = useUiStore((state) => state.closeFilters);

  const [mobileQuery, setMobileQuery] = useState(searchParams.get('q') ?? '');
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [pending, setPending] = useState(false);
  const pendingTimer = useRef<number | null>(null);

  useLockBodyScroll(filtersOpen);

  const queryParam = searchParams.get('q') ?? '';
  const collection = parseCollection(searchParams.get('collection'));
  const sort = parseSort(searchParams.get('sort'));

  usePageMeta(
    collection === 'all' ? 'Shop All Candles' : `${getCollectionName(collection)} — Shop`,
    'Explore hand-poured luxury soy candles from Aurelle Candles. Filter by collection and price to find your signature scent.',
  );

  // Keep the local search box in sync when the URL changes (e.g. from the header search overlay).
  useEffect(() => {
    setMobileQuery(queryParam);
  }, [queryParam]);

  // Debounce the search box into the URL so typing feels instant but history stays tidy.
  useEffect(() => {
    if (mobileQuery === queryParam) return;
    const timer = window.setTimeout(() => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (mobileQuery.trim()) next.set('q', mobileQuery.trim());
          else next.delete('q');
          return next;
        },
        { replace: true },
      );
    }, 260);
    return () => window.clearTimeout(timer);
  }, [mobileQuery, queryParam, setSearchParams]);

  const triggerPending = useCallback(() => {
    setPending(true);
    if (pendingTimer.current) window.clearTimeout(pendingTimer.current);
    pendingTimer.current = window.setTimeout(() => setPending(false), 320);
  }, []);

  useEffect(
    () => () => {
      if (pendingTimer.current) window.clearTimeout(pendingTimer.current);
    },
    [],
  );

  const updateParam = (key: string, value: string | null) => {
    triggerPending();
    setVisibleCount(PAGE_SIZE);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value === null || value === '') next.delete(key);
      else next.set(key, value);
      return next;
    });
  };

  const handleCollectionChange = (value: CollectionId | 'all') => {
    updateParam('collection', value === 'all' ? null : value);
  };

  const handleSortChange = (value: SortKey) => {
    updateParam('sort', value === 'popular' ? null : value);
  };

  const handleMaxPriceChange = (value: number) => {
    triggerPending();
    setVisibleCount(PAGE_SIZE);
    setMaxPrice(value);
  };

  const handleQueryChange = (value: string) => {
    setVisibleCount(PAGE_SIZE);
    setMobileQuery(value);
  };

  const handleReset = () => {
    triggerPending();
    setMaxPrice(PRICE_MAX);
    setVisibleCount(PAGE_SIZE);
    setMobileQuery('');
    setSearchParams({}, { replace: true });
  };

  const filtered = useMemo(() => {
    const list = products.filter((product) => {
      if (collection !== 'all' && product.collection !== collection) return false;
      if (displayPrice(product) > maxPrice) return false;
      return productMatchesQuery(product, queryParam.trim());
    });

    const sorted = [...list];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => displayPrice(a) - displayPrice(b));
        break;
      case 'price-desc':
        sorted.sort((a, b) => displayPrice(b) - displayPrice(a));
        break;
      case 'newest':
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      default:
        sorted.sort((a, b) => b.popularity - a.popularity);
    }
    return sorted;
  }, [collection, maxPrice, queryParam, sort]);

  const visible = filtered.slice(0, visibleCount);
  const hasActiveFilters = Boolean(queryParam) || collection !== 'all' || maxPrice < PRICE_MAX;
  const activeCollection = collections.find((entry) => entry.id === collection);

  // Lock body scroll + Escape handling for the mobile filter drawer
  useEffect(() => {
    if (!filtersOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeFilters();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtersOpen, closeFilters]);

  const filterProps: FilterContentProps = {
    query: mobileQuery,
    onQueryChange: handleQueryChange,
    collection,
    onCollectionChange: handleCollectionChange,
    maxPrice,
    onMaxPriceChange: handleMaxPriceChange,
    onReset: handleReset,
    hasActiveFilters,
    resultCount: filtered.length,
  };

  return (
    <div className="bg-ivory">
      {/* Page header */}
      <section className="relative overflow-hidden border-b border-espresso/[0.07] bg-cream/60 pb-12 pt-32 sm:pb-14 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[360px] w-[360px] rounded-full opacity-70"
          style={{ background: 'radial-gradient(circle, rgba(230,216,197,0.9) 0%, transparent 68%)' }}
        />
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <ChevronRight className="size-3" strokeWidth={1.6} aria-hidden="true" />
            <span className="text-ink">{activeCollection ? activeCollection.name : 'Shop All'}</span>
          </nav>
          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                {activeCollection ? `Collection N° ${activeCollection.index}` : 'The Boutique'}
              </p>
              <h1 className="mt-4 font-serif text-[2.6rem] font-medium leading-[1.0] tracking-[-0.015em] text-ink sm:text-[3.4rem] lg:text-[4rem]">
                {activeCollection ? activeCollection.name : (
                  <>
                    Hand-Poured <em className="font-light italic text-brown">Favourites</em>
                  </>
                )}
              </h1>
            </div>
            <p className="max-w-md text-sm font-light leading-[1.85] text-muted">
              {activeCollection
                ? activeCollection.longDescription
                : 'From slow-burning vanillas to smoky ouds and sculptural pillars — explore every scent in the Aurelle atelier.'}
            </p>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12 xl:gap-16">
            {/* Desktop filters */}
            <aside className="hidden w-[248px] shrink-0 lg:block" aria-label="Product filters">
              <div className="sticky top-28">
                <FilterContent {...filterProps} />
              </div>
            </aside>

            {/* Grid */}
            <div className="min-w-0 flex-1">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-espresso/[0.08] pb-4">
                <p className="text-[12px] font-light tracking-[0.02em] text-muted">
                  Showing <span className="font-medium text-ink">{visible.length}</span> of{' '}
                  <span className="font-medium text-ink">{filtered.length}</span>{' '}
                  {filtered.length === 1 ? 'candle' : 'candles'}
                  {queryParam && (
                    <>
                      {' '}
                      for “<span className="text-ink">{queryParam}</span>”
                    </>
                  )}
                </p>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={openFilters}
                    className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-espresso/15 px-4 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-espresso lg:hidden"
                  >
                    <SlidersHorizontal className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                    Filters
                    {hasActiveFilters && <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />}
                  </button>

                  <label htmlFor="shop-sort" className="sr-only">
                    Sort products
                  </label>
                  <div className="relative">
                    <select
                      id="shop-sort"
                      value={sort}
                      onChange={(event) => handleSortChange(event.target.value as SortKey)}
                      className="h-10 cursor-pointer appearance-none rounded-[2px] border border-espresso/15 bg-transparent pl-4 pr-9 text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-espresso focus:border-espresso focus:outline-none"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 8"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-2 w-3 -translate-y-1/2 text-brown"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="m1 1.5 5 5 5-5" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Active filter chips */}
              {hasActiveFilters && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {collection !== 'all' && (
                    <button
                      type="button"
                      onClick={() => handleCollectionChange('all')}
                      className="inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-cream/60 py-1.5 pl-3.5 pr-2.5 text-[11px] text-ink transition-colors hover:border-espresso"
                    >
                      {getCollectionName(collection)}
                      <X className="size-3" strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  )}
                  {queryParam && (
                    <button
                      type="button"
                      onClick={() => handleQueryChange('')}
                      className="inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-cream/60 py-1.5 pl-3.5 pr-2.5 text-[11px] text-ink transition-colors hover:border-espresso"
                    >
                      “{queryParam}”
                      <X className="size-3" strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  )}
                  {maxPrice < PRICE_MAX && (
                    <button
                      type="button"
                      onClick={() => handleMaxPriceChange(PRICE_MAX)}
                      className="inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-cream/60 py-1.5 pl-3.5 pr-2.5 text-[11px] text-ink transition-colors hover:border-espresso"
                    >
                      Under {formatINR(maxPrice)}
                      <X className="size-3" strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}

              {/* Results */}
              {pending ? (
                <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3" aria-hidden="true">
                  {Array.from({ length: Math.min(Math.max(visibleCount, 6), 6) }).map((_, index) => (
                    <div key={index}>
                      <div className="skeleton aspect-[4/5] rounded-[2px]" />
                      <div className="skeleton mt-4 h-3 w-1/3 rounded-full" />
                      <div className="skeleton mt-3 h-5 w-2/3 rounded-full" />
                      <div className="skeleton mt-3 h-3 w-1/4 rounded-full" />
                    </div>
                  ))}
                </div>
              ) : visible.length > 0 ? (
                <>
                  <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-14">
                    {visible.map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index % PAGE_SIZE} />
                    ))}
                  </div>

                  {visible.length < filtered.length && (
                    <div className="mt-14 flex flex-col items-center gap-3">
                      <p className="text-[11px] font-light tracking-[0.04em] text-muted">
                        You’ve viewed {visible.length} of {filtered.length} candles
                      </p>
                      <div className="h-px w-40 overflow-hidden bg-espresso/10">
                        <div
                          className="h-full bg-gold transition-[width] duration-700"
                          style={{ width: `${Math.round((visible.length / filtered.length) * 100)}%` }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          triggerPending();
                          window.setTimeout(() => setVisibleCount((count) => count + PAGE_SIZE), 180);
                        }}
                        className="mt-3 inline-flex h-[3rem] items-center justify-center rounded-[2px] border border-espresso/25 px-8 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:border-espresso hover:bg-espresso hover:text-ivory"
                      >
                        Load More
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="mt-8 rounded-[2px] border border-espresso/[0.08] bg-cream/50 px-6 py-16 text-center sm:px-12 sm:py-20">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-gold/40 text-gold" aria-hidden="true">
                    ✦
                  </span>
                  <h2 className="mt-6 font-serif text-[2rem] leading-tight text-ink sm:text-[2.3rem]">
                    No candles match that search — yet.
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-muted">
                    Try a broader search like “vanilla”, “rose” or “gift”, or clear your filters to see the full
                    collection.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex h-12 items-center justify-center rounded-[2px] bg-espresso px-7 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brown"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile filters drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              key="filters-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeFilters}
              className="fixed inset-0 z-[90] bg-espresso/50 backdrop-blur-[3px] lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              key="filters-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Filter products"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.55, ease: EASE_LUX }}
              className="fixed inset-y-0 left-0 z-[95] flex h-dvh w-full max-w-[380px] flex-col bg-ivory shadow-lux lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-espresso/[0.08] px-6 py-5">
                <h2 className="font-serif text-[1.8rem] leading-none text-ink">Refine</h2>
                <button
                  type="button"
                  onClick={closeFilters}
                  aria-label="Close filters"
                  className="inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream"
                >
                  <X className="size-5" strokeWidth={1.4} />
                </button>
              </div>
              <div className="no-scrollbar flex-1 overflow-y-auto px-6 py-6">
                <FilterContent {...filterProps} />
              </div>
              <div className="border-t border-espresso/[0.08] bg-ivory px-6 py-4">
                <button
                  type="button"
                  onClick={closeFilters}
                  className="inline-flex h-[3rem] w-full items-center justify-center rounded-[2px] bg-espresso font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brown"
                >
                  Show {filtered.length} {filtered.length === 1 ? 'Candle' : 'Candles'}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
