import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { getProductById } from '../../data/products';
import { getFeaturedSampleReviews } from '../../data/reviews';
import { getInitials } from '../../lib/utils';
import { Reveal } from '../ui/Reveal';
import { StarRating } from '../ui/StarRating';

export function ReviewsSection() {
  const reviews = getFeaturedSampleReviews();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollPrev(track.scrollLeft > 8);
    setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateArrows();
    track.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    return () => {
      track.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', updateArrows);
    };
  }, [updateArrows]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>('[data-review-card]');
    const gap = 24;
    const distance = firstCard ? firstCard.offsetWidth + gap : track.clientWidth * 0.8;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: distance * direction, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section className="bg-[#f3ece2] py-20 sm:py-28 lg:py-32" aria-labelledby="reviews-heading">
      <div className="shell">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Kind Words
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="reviews-heading"
                className="mt-5 font-serif text-[2.5rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-[3.2rem] lg:text-[3.7rem]"
              >
                Words From Our <em className="font-light italic text-brown">Community</em>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              aria-label="Previous testimonials"
              aria-controls="testimonial-track"
              className="inline-flex size-12 items-center justify-center rounded-full border border-espresso/20 text-ink transition-all duration-400 hover:border-espresso hover:bg-espresso hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              aria-label="Next testimonials"
              aria-controls="testimonial-track"
              className="inline-flex size-12 items-center justify-center rounded-full border border-espresso/20 text-ink transition-all duration-400 hover:border-espresso hover:bg-espresso hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        {/* Sample-content disclosure */}
        <Reveal delay={0.16}>
          <p className="mt-7 inline-flex items-start gap-2.5 rounded-[2px] border border-brown/20 bg-ivory/70 px-4 py-2.5 text-[11.5px] font-light leading-relaxed text-brown sm:items-center">
            <Info className="mt-0.5 size-3.5 shrink-0 sm:mt-0" strokeWidth={1.6} aria-hidden="true" />
            <span>
              <strong className="font-medium">Sample reviews for preview.</strong> These testimonials are illustrative
              content, clearly marked as samples until verified customer feedback is connected.
            </span>
          </p>
        </Reveal>

        <div
          ref={trackRef}
          id="testimonial-track"
          role="region"
          aria-roledescription="carousel"
          aria-label="Sample customer testimonials"
          tabIndex={0}
          className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-3 pt-1 sm:mx-0 sm:px-0 lg:mt-10"
        >
          {reviews.map((review, index) => {
            const product = getProductById(review.productId);
            return (
              <article
                key={review.id}
                data-review-card
                role="group"
                aria-roledescription="slide"
                aria-label={`Sample review ${index + 1} of ${reviews.length}`}
                className="flex w-[86%] shrink-0 snap-start flex-col rounded-[2px] bg-ivory p-6 shadow-[0_18px_44px_-36px_rgba(53,39,31,0.35)] sm:w-[58%] sm:p-7 lg:w-[calc((100%-3rem)/3)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <StarRating rating={review.rating} size={13} />
                  <span className="rounded-full border border-brown/20 px-2.5 py-1 font-sans text-[8.5px] font-medium uppercase tracking-[0.16em] text-brown/80">
                    Sample
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-[1.4rem] leading-[1.2] text-ink">“{review.title}”</h3>
                <p className="mt-3 flex-1 text-[13.5px] font-light leading-[1.85] text-muted">{review.body}</p>

                <footer className="mt-6 flex items-center gap-3.5 border-t border-espresso/[0.08] pt-5">
                  <span
                    aria-hidden="true"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-beige/70 font-serif text-[0.95rem] font-medium text-brown"
                  >
                    {getInitials(review.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium tracking-[0.01em] text-ink">
                      {review.name}
                      <span className="ml-2 font-normal text-muted/80">{review.location}</span>
                    </p>
                    {product ? (
                      <Link
                        to={`/product/${product.slug}`}
                        className="mt-0.5 block truncate text-[11px] font-light text-muted underline decoration-espresso/15 underline-offset-[3px] transition-colors hover:text-brown"
                      >
                        {product.name}
                      </Link>
                    ) : (
                      <p className="mt-0.5 text-[11px] font-light text-muted">Aurelle Candle</p>
                    )}
                  </div>
                </footer>
              </article>
            );
          })}
        </div>

        <p className="mt-3 text-center font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted/70 lg:hidden">
          Swipe to read more
        </p>
      </div>
    </section>
  );
}
