import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { collections } from '../data/collections';
import { getCollectionProducts } from '../data/products';
import { usePageMeta } from '../lib/seo';
import { cn, formatINR } from '../lib/utils';
import { CollectionCard } from '../components/product/CollectionCard';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';

export default function Collections() {
  usePageMeta(
    'Our Collections',
    'Explore the four Aurelle collections — Signature Scents, Floral, Minimalist and Gift Collections — each hand-poured in small batches.',
  );

  return (
    <div className="bg-ivory">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-espresso/[0.07] bg-cream/60 pb-14 pt-32 sm:pb-16 sm:pt-40">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Collections</span>
          </nav>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Four Worlds of Warmth
              </p>
              <h1 className="mt-4 font-serif text-[2.7rem] font-medium leading-[0.98] tracking-[-0.015em] text-ink sm:text-[3.6rem] lg:text-[4.3rem]">
                The <em className="font-light italic text-brown">Collections</em>
              </h1>
            </div>
            <p className="max-w-md text-sm font-light leading-[1.85] text-muted lg:col-span-5 lg:pb-1.5">
              Every Aurelle candle belongs to one of four considered worlds — each with its own mood, its own notes
              and its own way of making a room feel like home.
            </p>
          </div>
        </div>
      </section>

      {/* Collection rows */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="shell space-y-20 sm:space-y-24 lg:space-y-32">
          {collections.map((collection, index) => {
            const collectionProducts = getCollectionProducts(collection.id);
            const startingPrice = Math.min(...collectionProducts.flatMap((product) => product.sizes.map((size) => size.price)));
            const reversed = index % 2 === 1;

            return (
              <article key={collection.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14 xl:gap-20">
                <Reveal
                  y={36}
                  className={cn('lg:col-span-7', reversed && 'lg:order-2')}
                >
                  <CollectionCard
                    collection={collection}
                    aspectClassName="aspect-[4/5] sm:aspect-[16/11] lg:aspect-[16/11.5]"
                    size="tall"
                  />
                </Reveal>

                <div className={cn('lg:col-span-5', reversed && 'lg:order-1')}>
                  <Reveal>
                    <p className="eyebrow text-brown">
                      <span className="h-px w-7 bg-gold" aria-hidden="true" />
                      Collection N° {collection.index}
                    </p>
                  </Reveal>
                  <Reveal delay={0.07}>
                    <h2 className="mt-4 font-serif text-[2.3rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-[2.9rem] lg:text-[3.1rem]">
                      {collection.name}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.12}>
                    <p className="mt-3 font-serif text-[1.35rem] italic leading-snug text-brown">
                      {collection.tagline}
                    </p>
                  </Reveal>
                  <Reveal delay={0.17}>
                    <p className="mt-5 max-w-[30rem] text-sm font-light leading-[1.9] text-muted">
                      {collection.longDescription}
                    </p>
                  </Reveal>

                  <Reveal delay={0.22}>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {collection.notes.map((note) => (
                        <span
                          key={note}
                          className="rounded-full border border-espresso/12 px-3.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink/75"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </Reveal>

                  <Reveal delay={0.27}>
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <Button to={`/shop?collection=${collection.id}`} arrow magnetic>
                        Shop {collection.name}
                      </Button>
                      <span className="text-[11.5px] font-light text-muted">
                        {collectionProducts.length} creations · from {formatINR(startingPrice)}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.32}>
                    <ul className="mt-8 divide-y divide-espresso/[0.08] border-t border-espresso/[0.08]">
                      {collectionProducts.map((product) => (
                        <li key={product.id}>
                          <Link
                            to={`/product/${product.slug}`}
                            className="group flex items-center justify-between gap-4 py-3.5"
                          >
                            <span className="font-serif text-[1.25rem] leading-tight text-ink transition-colors duration-300 group-hover:text-brown">
                              {product.name}
                            </span>
                            <span className="flex items-center gap-3 text-[12px] text-muted">
                              {formatINR(product.price)}
                              <ArrowUpRight
                                aria-hidden="true"
                                className="size-3.5 opacity-50 transition-all duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                strokeWidth={1.5}
                              />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="grain relative overflow-hidden bg-espresso py-20 text-ivory sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 opacity-60"
          style={{ background: 'radial-gradient(ellipse, rgba(184,154,104,0.22) 0%, transparent 68%)' }}
        />
        <div className="shell relative text-center">
          <Reveal>
            <p className="eyebrow justify-center text-goldlight">
              <span className="h-px w-7 bg-goldlight/60" aria-hidden="true" />
              Not Sure Where to Begin?
              <span className="h-px w-7 bg-goldlight/60" aria-hidden="true" />
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mx-auto mt-5 max-w-2xl font-serif text-[2.3rem] font-medium leading-[1.05] tracking-[-0.015em] sm:text-[3rem]">
              Let your mood choose <em className="font-light italic text-goldlight">your next scent.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-[1.85] text-ivory/60">
              Browse every candle side by side, or let our bestsellers make the decision for you.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <Button to="/shop" variant="light" size="lg" arrow magnetic>
                Shop All Candles
              </Button>
              <Button to="/contact" variant="outline-light" size="lg" arrow magnetic>
                Ask a Scent Question
              </Button>
            </div>
          </Reveal>
          <p className="mt-8 inline-flex items-center gap-2 text-[11px] font-light text-ivory/45">
            <ArrowRight className="size-3.5" strokeWidth={1.4} aria-hidden="true" />
            Free shipping on orders above ₹1,499
          </p>
        </div>
      </section>
    </div>
  );
}
