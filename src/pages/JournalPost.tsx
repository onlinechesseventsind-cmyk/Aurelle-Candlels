import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { formatJournalDate, getJournalPost, journalPosts } from '../data/journal';
import { usePageMeta } from '../lib/seo';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { NotFoundContent } from './NotFound';

export default function JournalPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getJournalPost(slug);

  usePageMeta(post ? post.title : 'Journal', post?.excerpt);

  if (!post) {
    return <NotFoundContent />;
  }

  const morePosts = journalPosts.filter((entry) => entry.slug !== post.slug).slice(0, 3);

  return (
    <article className="bg-ivory">
      {/* Header */}
      <header className="relative overflow-hidden pb-10 pt-32 sm:pt-40 lg:pb-12">
        <div className="shell-narrow relative">
          <Link
            to="/journal"
            className="group inline-flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-400 group-hover:-translate-x-1" strokeWidth={1.5} aria-hidden="true" />
            Back to the Journal
          </Link>

          <div className="mx-auto mt-9 max-w-3xl text-center">
            <p className="eyebrow justify-center text-brown">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              {post.category}
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
            </p>
            <h1 className="mt-5 font-serif text-[2.4rem] font-medium leading-[1.03] tracking-[-0.018em] text-ink sm:text-[3.2rem] lg:text-[3.7rem]">
              {post.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl font-serif text-[1.3rem] font-light italic leading-[1.5] text-brown sm:text-[1.45rem]">
              {post.excerpt}
            </p>
            <p className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
              <span>{post.author}</span>
              <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
              <time dateTime={post.date}>{formatJournalDate(post.date)}</time>
              <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
              <span>{post.readTime}</span>
            </p>
          </div>
        </div>
      </header>

      {/* Cover image */}
      <div className="shell-narrow">
        <Reveal y={30}>
          <div className="overflow-hidden rounded-[2px] bg-cream">
            <img
              src={post.image}
              alt={post.imageAlt}
              width={1400}
              height={860}
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
            />
          </div>
        </Reveal>
      </div>

      {/* Body */}
      <div className="shell-narrow py-14 sm:py-16 lg:py-20">
        <div className="prose-lux mx-auto max-w-[720px]">
          {post.content.map((block, index) => {
            if (block.type === 'heading') return <h2 key={index}>{block.text}</h2>;
            if (block.type === 'quote') return <blockquote key={index}>{block.text}</blockquote>;
            return <p key={index}>{block.text}</p>;
          })}
        </div>

        {/* Closing CTA */}
        <div className="mx-auto mt-16 max-w-[820px] rounded-[2px] border border-espresso/[0.09] bg-cream/55 px-6 py-9 text-center sm:px-10 sm:py-11">
          <p className="eyebrow justify-center text-brown">Bring the Story Home</p>
          <h2 className="mx-auto mt-3.5 max-w-xl font-serif text-[2rem] font-medium leading-[1.08] tracking-[-0.01em] text-ink sm:text-[2.4rem]">
            Hand-poured candles for <em className="font-light italic text-brown">slow evenings.</em>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm font-light leading-[1.85] text-muted">
            Explore our small-batch soy candles, made to turn everyday moments into something worth remembering.
          </p>
          <div className="mt-7 flex justify-center">
            <Button to="/shop" arrow magnetic>
              Shop the Collection
            </Button>
          </div>
        </div>
      </div>

      {/* More from the journal */}
      <section className="border-t border-espresso/[0.08] bg-[#f3ece2] py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Keep Reading
              </p>
              <h2 className="mt-4 font-serif text-[2.1rem] font-medium leading-[1.04] tracking-[-0.015em] text-ink sm:text-[2.6rem]">
                More from the <em className="font-light italic text-brown">Journal</em>
              </h2>
            </div>
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:text-brown"
            >
              View all stories
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-x-7 gap-y-12 md:grid-cols-3">
            {morePosts.map((entry, index) => (
              <Reveal key={entry.slug} delay={index * 0.07}>
                <article className="group flex h-full flex-col">
                  <Link
                    to={`/journal/${entry.slug}`}
                    className="relative block aspect-[4/3] overflow-hidden rounded-[2px] bg-cream"
                    aria-label={`Read ${entry.title}`}
                  >
                    <img
                      src={entry.image}
                      alt={entry.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                  </Link>
                  <p className="mt-4 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted">
                    {entry.category} · {entry.readTime}
                  </p>
                  <h3 className="mt-2 font-serif text-[1.5rem] leading-[1.15] text-ink">
                    <Link to={`/journal/${entry.slug}`} className="transition-colors hover:text-brown">
                      {entry.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] font-light leading-[1.8] text-muted">{entry.excerpt}</p>
                  <Link
                    to={`/journal/${entry.slug}`}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:text-brown"
                  >
                    Read Story
                    <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
