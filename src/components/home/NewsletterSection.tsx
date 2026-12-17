import { Reveal } from '../ui/Reveal';
import { NewsletterForm } from '../shared/NewsletterForm';

export function NewsletterSection() {
  return (
    <section id="newsletter" className="relative scroll-mt-20 overflow-hidden bg-ivory py-20 sm:py-24 lg:py-28">
      {/* Quiet decorative rings + warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full opacity-70"
        style={{
          background: 'radial-gradient(circle, rgba(230,216,197,0.9) 0%, rgba(230,216,197,0.25) 50%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/2 hidden h-[460px] w-[460px] -translate-y-1/2 rounded-full border border-gold/20 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/2 hidden h-[340px] w-[340px] -translate-y-1/2 rounded-full border border-gold/25 lg:block"
      />

      <div className="shell relative">
        <div className="mx-auto max-w-[680px] text-center">
          <Reveal>
            <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-gold/40 text-gold">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                <path d="M3.5 7.5h17v11h-17z" strokeLinejoin="round" />
                <path d="m4 8 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="eyebrow mt-6 justify-center text-brown">The Warmth Letter</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-serif text-[2.5rem] font-medium leading-[1.04] tracking-[-0.015em] text-ink sm:text-[3.1rem] lg:text-[3.5rem]">
              A Little Warmth in <em className="font-light italic text-brown">Your Inbox.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-[1.85] text-muted sm:text-[15px]">
              Be the first to discover new scents, exclusive offers and thoughtful inspiration.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <NewsletterForm variant="light" className="mx-auto mt-8 max-w-xl text-left" />
          </Reveal>
          <Reveal delay={0.28}>
            <p className="mt-2 font-sans text-[10.5px] font-light tracking-[0.03em] text-muted/80">
              One thoughtful email a month. No spam, ever. Unsubscribe anytime.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
