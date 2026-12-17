import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { formatJournalDate, journalPosts } from '../data/journal';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/ui/Reveal';

export default function Journal() {
  usePageMeta(
    'The Journal',
    'Rituals, craft notes and fragrance stories from the Aurelle Candles atelier — slow living, hand-poured candles and thoughtful gifting.',
  );

  const [featured, ...rest] = journalPosts;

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
            <span className="text-ink">Journal</span>
          </nav>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Notes from the Atelier
              </p>
              <h1 className="mt-4 font-serif text-[2.7rem] font-medium leading-[0.98] tracking-[-0.015em] text-ink sm:text-[3.6rem] lg:text-[4.3rem]">
                The <em className="font-light italic text-brown">Journal</em>
              </h1>
            </div>
            <p className="max-w-md text-sm font-light leading-[1.85] text-muted lg:col-span-5 lg:pb-1.5">
              Quiet rituals, honest craft and the art of fragrance — stories written slowly, to be read with a cup
              of something warm.
            </p>
          </div>
        </div>
      </section>

      {/* Featured article */}
      <section className="pb-4 pt-14 sm:pt-16 lg:pt-20">
        <div className="shell">
          <Reveal y={34}>
            <Link
              to={`/journal/${featured.slug}`}
              className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              aria-label={`Read ${featured.title}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-cream lg:col-span-7">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  width={1300}
                  height={820}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
                <span className="absolute left-4 top-4 rounded-[2px] bg-ivory/95 px-3 py-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-espresso backdrop-blur-sm">
                  Featured · {featured.category}
                </span>
              </div>
              <div className="lg:col-span-5">
                <p className="flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
                  <span>{formatJournalDate(featured.date)}</span>
                  <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
                  <span>{featured.readTime}</span>
                </p>
                <h2 className="mt-4 font-serif text-[2.2rem] font-medium leading-[1.05] tracking-[-0.015em] text-ink transition-colors duration-400 group-hover:text-brown sm:text-[2.8rem] lg:text-[3rem]">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-lg text-[14.5px] font-light leading-[1.85] text-muted">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2.5 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink">
                  <span className="border-b border-gold pb-1">Read the Story</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20 pt-14 sm:pb-24 lg:pb-28">
        <div className="shell">
          <div className="grid gap-x-7 gap-y-14 md:grid-cols-3">
            {rest.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.08}>
                <article className="group flex h-full flex-col">
                  <Link
                    to={`/journal/${post.slug}`}
                    className="relative block aspect-[4/5] overflow-hidden rounded-[2px] bg-cream"
                    aria-label={`Read ${post.title}`}
                  >
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      decoding="async"
                      width={800}
                      height={1000}
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-[2px] bg-ivory/95 px-2.5 py-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-espresso backdrop-blur-sm">
                      {post.category}
                    </span>
                  </Link>
                  <p className="mt-5 flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted">
                    <span>{formatJournalDate(post.date)}</span>
                    <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </p>
                  <h3 className="mt-2.5 font-serif text-[1.65rem] leading-[1.14] text-ink">
                    <Link to={`/journal/${post.slug}`} className="transition-colors duration-300 hover:text-brown">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13.5px] font-light leading-[1.85] text-muted">{post.excerpt}</p>
                  <Link
                    to={`/journal/${post.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:text-brown"
                  >
                    <span className="border-b border-espresso/25 pb-1">Read More</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
