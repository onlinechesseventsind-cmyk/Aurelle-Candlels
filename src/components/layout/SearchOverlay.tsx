import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { getCollectionName } from '../../data/collections';
import { getBestsellers, products } from '../../data/products';
import { formatINR } from '../../lib/utils';
import { useUiStore } from '../../store/uiStore';
import { EASE_LUX } from '../ui/Reveal';

const popularSearches = ['Vanilla', 'Oud', 'Rose', 'Amber', 'Gift'];

export function SearchOverlay() {
  const searchOpen = useUiStore((state) => state.searchOpen);
  const closeSearch = useUiStore((state) => state.closeSearch);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  const normalized = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (normalized.length < 2) return [];
    return products
      .filter((product) => {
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
        return haystack.includes(normalized);
      })
      .sort((a, b) => b.popularity - a.popularity);
  }, [normalized]);

  const trending = useMemo(() => getBestsellers(3), []);

  useEffect(() => {
    if (!searchOpen) {
      const reset = window.setTimeout(() => setQuery(''), 350);
      return () => window.clearTimeout(reset);
    }
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 220);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [searchOpen, closeSearch]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!query.trim()) return;
    closeSearch();
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  const handleSelect = () => {
    closeSearch();
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          key="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search Aurelle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_LUX }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-ivory/[0.985] backdrop-blur-xl"
        >
          <motion.div
            initial={{ y: 22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 10, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUX, delay: 0.05 }}
            className="shell mx-auto flex min-h-dvh max-w-[1180px] flex-col pb-20 pt-7 sm:pt-10"
          >
            <div className="flex items-center justify-between">
              <p className="eyebrow text-muted">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                Search Aurelle
              </p>
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="inline-flex size-11 items-center justify-center rounded-full border border-espresso/10 text-ink transition-colors duration-300 hover:bg-cream"
              >
                <X className="size-[18px]" strokeWidth={1.4} />
              </button>
            </div>

            <div className="mx-auto mt-12 w-full max-w-[820px] sm:mt-16">
              <form onSubmit={handleSubmit} role="search" className="relative flex items-center gap-4 border-b border-espresso/20 pb-4">
                <Search className="size-6 shrink-0 text-brown sm:size-7" strokeWidth={1.3} aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search scents, collections, gifts…"
                  aria-label="Search products"
                  autoComplete="off"
                  className="w-full min-w-0 bg-transparent font-serif text-[1.7rem] leading-tight text-ink placeholder:text-muted/45 focus:outline-none sm:text-[2.5rem]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    className="shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
                  >
                    Clear
                  </button>
                )}
              </form>

              {/* Idle state */}
              {normalized.length < 2 && (
                <div className="mt-8">
                  <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                    Popular right now
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {popularSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="rounded-full border border-espresso/12 px-4 py-2 text-xs font-light text-ink transition-all duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
                      >
                        {term}
                      </button>
                    ))}
                  </div>

                  <p className="mt-10 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                    Most loved this week
                  </p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-4">
                    {trending.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={handleSelect}
                        className="group flex items-center gap-4 rounded-[2px] p-2.5 transition-colors duration-300 hover:bg-cream/70"
                      >
                        <span className="block h-[76px] w-[62px] shrink-0 overflow-hidden rounded-[2px] bg-cream">
                          <img
                            src={product.images[0].src}
                            alt={product.images[0].alt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </span>
                        <span>
                          <span className="block font-serif text-[1.12rem] leading-tight text-ink">{product.name}</span>
                          <span className="mt-1 block text-[11px] text-muted">{formatINR(product.price)}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Results */}
              {normalized.length >= 2 && (
                <div className="mt-7">
                  {matches.length > 0 ? (
                    <>
                      <p className="text-[11px] font-light tracking-[0.04em] text-muted">
                        {matches.length} {matches.length === 1 ? 'scent' : 'scents'} found for “{query.trim()}”
                      </p>
                      <ul className="mt-3 divide-y divide-espresso/[0.08]">
                        {matches.slice(0, 5).map((product) => (
                          <li key={product.id}>
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={handleSelect}
                              className="group flex items-center gap-4 py-3.5 sm:gap-5"
                            >
                              <span className="block h-[86px] w-[70px] shrink-0 overflow-hidden rounded-[2px] bg-cream">
                                <img
                                  src={product.images[0].src}
                                  alt={product.images[0].alt}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                                />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
                                  {getCollectionName(product.collection)}
                                </span>
                                <span className="mt-1 block font-serif text-[1.45rem] leading-tight text-ink transition-colors duration-300 group-hover:text-brown">
                                  {product.name}
                                </span>
                                <span className="mt-1 line-clamp-1 text-xs font-light text-muted">{product.tagline}</span>
                              </span>
                              <span className="shrink-0 text-right">
                                <span className="block text-[13px] font-medium text-ink">{formatINR(product.price)}</span>
                                <ArrowRight
                                  aria-hidden="true"
                                  className="ml-auto mt-2 size-4 -translate-x-1 text-brown opacity-0 transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100"
                                  strokeWidth={1.4}
                                />
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => {
                          closeSearch();
                          navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
                        }}
                        className="mt-6 inline-flex items-center gap-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:text-brown"
                      >
                        <span className="border-b border-espresso/30 pb-1">View all results in the boutique</span>
                        <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    <div className="rounded-[2px] bg-cream/60 px-6 py-10 text-center sm:px-10">
                      <p className="font-serif text-[1.8rem] leading-tight text-ink">
                        We couldn’t find a scent for “{query.trim()}”.
                      </p>
                      <p className="mx-auto mt-2 max-w-md text-sm font-light leading-relaxed text-muted">
                        Try a note like vanilla, oud or rose — or explore the full collection to find your next
                        favourite.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          closeSearch();
                          navigate('/shop');
                        }}
                        className="mt-5 inline-flex items-center gap-2 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink underline decoration-espresso/30 underline-offset-4 transition-colors hover:text-brown"
                      >
                        Browse all candles
                        <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
