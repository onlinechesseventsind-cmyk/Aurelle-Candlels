import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Info as InfoIcon } from 'lucide-react';
import { faqs, infoPages } from '../data/info';
import { usePageMeta } from '../lib/seo';
import { Accordion, type AccordionItem } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { NotFoundContent } from './NotFound';

const infoNav = [
  { slug: 'faqs', label: 'FAQs', to: '/info/faqs' },
  { slug: 'shipping-policy', label: 'Shipping Policy', to: '/info/shipping-policy' },
  { slug: 'returns-refunds', label: 'Returns & Refunds', to: '/info/returns-refunds' },
  { slug: 'privacy-policy', label: 'Privacy Policy', to: '/info/privacy-policy' },
  { slug: 'terms-conditions', label: 'Terms & Conditions', to: '/info/terms-conditions' },
];

export default function Info() {
  const { slug } = useParams<{ slug: string }>();
  const isFaqs = slug === 'faqs';
  const page = slug ? infoPages[slug] : undefined;
  const valid = isFaqs || Boolean(page);

  usePageMeta(
    isFaqs ? 'Frequently Asked Questions' : page ? page.title : 'Information',
    page?.intro ?? 'Answers to common questions about Aurelle Candles — shipping, returns, ingredients and care.',
  );

  if (!valid) {
    return <NotFoundContent />;
  }

  const faqItems: AccordionItem[] = faqs.map((faq, index) => ({
    id: `faq-${index}`,
    title: faq.question,
    content: <p>{faq.answer}</p>,
  }));

  const title = isFaqs ? 'Frequently Asked Questions' : page!.title;
  const intro = isFaqs
    ? 'Everything you might want to know about our candles, shipping, payments and care — answered in one quiet place.'
    : page!.intro;
  const eyebrow = isFaqs ? 'Customer Care' : page!.eyebrow;

  return (
    <div className="bg-ivory">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-espresso/[0.07] bg-cream/60 pb-12 pt-32 sm:pb-14 sm:pt-40">
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <ChevronRight className="size-3" strokeWidth={1.6} aria-hidden="true" />
            <span>Customer Care</span>
            <ChevronRight className="size-3" strokeWidth={1.6} aria-hidden="true" />
            <span className="text-ink">{title}</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <p className="eyebrow text-brown">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-[2.5rem] font-medium leading-[1.0] tracking-[-0.015em] text-ink sm:text-[3.3rem] lg:text-[3.8rem]">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] font-light leading-[1.85] text-muted">{intro}</p>
            {page?.updated && (
              <p className="mt-4 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted/80">
                Last updated · {page.updated}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Sidebar */}
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-muted">Customer Care</p>
                <nav aria-label="Information pages" className="mt-4 space-y-1">
                  {infoNav.map((item) => {
                    const active = item.slug === slug;
                    return (
                      <Link
                        key={item.slug}
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-between gap-3 rounded-[2px] px-3.5 py-3 text-[13.5px] transition-colors duration-300 ${
                          active ? 'bg-espresso text-ivory' : 'text-ink/80 hover:bg-cream/70 hover:text-ink'
                        }`}
                      >
                        {item.label}
                        <ArrowUpRight
                          aria-hidden="true"
                          className={`size-3.5 transition-opacity ${active ? 'opacity-70' : 'opacity-35'}`}
                          strokeWidth={1.5}
                        />
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-7 rounded-[2px] border border-espresso/[0.09] bg-cream/35 p-5">
                  <p className="font-serif text-[1.5rem] leading-tight text-ink">Still have a question?</p>
                  <p className="mt-2 text-[12.5px] font-light leading-relaxed text-muted">
                    Our studio team is happy to help with orders, scents and gifting.
                  </p>
                  <Button to="/contact" variant="outline" size="sm" arrow className="mt-4">
                    Contact Us
                  </Button>
                </div>
              </div>
            </aside>

            {/* Content */}
            <div className="min-w-0 lg:col-span-8 xl:col-span-9">
              {isFaqs ? (
                <>
                  <div className="rounded-[2px] border border-brown/20 bg-cream/40 px-5 py-4">
                    <p className="flex items-start gap-2.5 text-[12px] font-light leading-relaxed text-brown">
                      <InfoIcon className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span>
                        Online payments are enabled only once Razorpay is configured for the store. Cash on Delivery
                        is available now across most Indian PIN codes.
                      </span>
                    </p>
                  </div>
                  <div className="prose-lux mt-8 max-w-3xl">
                    <Accordion items={faqItems} defaultOpenId="faq-0" />
                  </div>
                  <div className="mt-12 max-w-3xl rounded-[2px] bg-cream/50 px-6 py-8 text-center sm:px-10">
                    <h2 className="font-serif text-[1.9rem] leading-tight text-ink">
                      Didn’t find what you were <em className="font-light italic text-brown">looking for?</em>
                    </h2>
                    <p className="mx-auto mt-2.5 max-w-md text-sm font-light leading-relaxed text-muted">
                      Write to us at{' '}
                      <a
                        href="mailto:hello@aurellecandles.in"
                        className="text-brown underline decoration-brown/30 underline-offset-4 hover:text-espresso"
                      >
                        hello@aurellecandles.in
                      </a>{' '}
                      or send a note through our contact page — we usually reply within one working day.
                    </p>
                    <div className="mt-6 flex justify-center">
                      <Button to="/contact" arrow magnetic>
                        Get in Touch
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <article className="prose-lux max-w-3xl">
                  {page!.sections.map((section, index) => (
                    <Reveal key={section.heading} delay={index * 0.04}>
                      <section className={index === 0 ? '[&>h2]:mt-0' : ''}>
                        <h2>{section.heading}</h2>
                        {section.paragraphs?.map((paragraph) => (
                          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                        ))}
                        {section.bullets && (
                          <ul className="my-5 space-y-3">
                            {section.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-3 text-[15px] font-light leading-[1.8] text-muted">
                                <span className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                    </Reveal>
                  ))}

                  <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[2px] border border-espresso/[0.09] bg-cream/40 px-6 py-7 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-serif text-[1.5rem] leading-tight text-ink">Questions about this policy?</p>
                      <p className="mt-1 text-[12.5px] font-light text-muted">
                        Email{' '}
                        <a
                          href="mailto:hello@aurellecandles.in"
                          className="text-brown underline decoration-brown/30 underline-offset-4 hover:text-espresso"
                        >
                          hello@aurellecandles.in
                        </a>{' '}
                        and we’ll be glad to help.
                      </p>
                    </div>
                    <Button to="/contact" variant="outline" size="sm" arrow className="shrink-0">
                      Contact Us
                    </Button>
                  </div>
                </article>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
