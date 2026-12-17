import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { NewsletterForm } from '../shared/NewsletterForm';

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Journal', to: '/journal' },
];

const careLinks = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'FAQs', to: '/info/faqs' },
  { label: 'Shipping Policy', to: '/info/shipping-policy' },
  { label: 'Returns & Refunds', to: '/info/returns-refunds' },
  { label: 'Privacy Policy', to: '/info/privacy-policy' },
  { label: 'Terms & Conditions', to: '/info/terms-conditions' },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
];

const paymentMethods = ['Visa', 'Mastercard', 'RuPay', 'UPI', 'Net Banking', 'Cash on Delivery'];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-espresso text-ivory">
      {/* faint warm glow at top right, echoing candlelight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(184,154,104,0.22) 0%, rgba(184,154,104,0.05) 45%, transparent 70%)',
        }}
      />

      <div className="shell relative pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.55fr_0.7fr_0.95fr_0.7fr] lg:gap-10 xl:gap-16">
          {/* Brand */}
          <div className="max-w-md">
            <Logo tone="light" />
            <p className="mt-6 font-serif text-[1.55rem] italic leading-snug text-ivory/90">
              Bringing warmth and beauty to everyday moments.
            </p>
            <p className="mt-3 max-w-sm text-[13px] font-light leading-[1.8] text-ivory/55">
              Small-batch soy candles and home fragrance rituals, hand-poured in India with natural wax, considered
              ingredients and a great deal of care.
            </p>

            <div className="mt-8">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-goldlight">
                The Warmth Letter
              </p>
              <p className="mt-2 text-[12.5px] font-light leading-relaxed text-ivory/55">
                New scents, quiet rituals and subscriber-only offers. One thoughtful email a month.
              </p>
              <NewsletterForm variant="dark" compact className="mt-4 max-w-sm" />
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Explore">
            <h2 className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-goldlight">Explore</h2>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center text-[13px] font-light text-ivory/70 transition-colors duration-300 hover:text-ivory"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-goldlight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-100" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Customer Care */}
          <nav aria-label="Customer Care">
            <h2 className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-goldlight">
              Customer Care
            </h2>
            <ul className="mt-5 space-y-3">
              {careLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center text-[13px] font-light text-ivory/70 transition-colors duration-300 hover:text-ivory"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-goldlight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-100" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Follow + contact */}
          <div>
            <h2 className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-goldlight">Follow Us</h2>
            <ul className="mt-5 space-y-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[13px] font-light text-ivory/70 transition-colors duration-300 hover:text-ivory"
                  >
                    {social.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 opacity-50 transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      strokeWidth={1.5}
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-goldlight">Say Hello</p>
              <a
                href="mailto:hello@aurellecandles.in"
                className="mt-3 block text-[13px] font-light text-ivory/70 underline decoration-ivory/20 underline-offset-4 transition-colors hover:text-ivory"
              >
                hello@aurellecandles.in
              </a>
              <p className="mt-2 text-[12px] font-light leading-relaxed text-ivory/45">
                Monday – Saturday
                <br />
                10 am – 6 pm IST
              </p>
            </div>
          </div>
        </div>

        {/* Payment methods */}
        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1.5 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-ivory/40">
              We Accept
            </span>
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="inline-flex h-7 items-center rounded-[2px] border border-ivory/15 px-2.5 font-sans text-[9px] font-medium uppercase tracking-[0.08em] text-ivory/70"
              >
                {method}
              </span>
            ))}
          </div>
          <p className="text-[11px] font-light text-ivory/40">Prices in INR · Taxes included</p>
        </div>
      </div>

      <div className="relative border-t border-ivory/10">
        <div className="shell flex flex-col items-start gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11.5px] font-light tracking-[0.02em] text-ivory/50">
            © {CURRENT_YEAR} Aurelle Candles. All rights reserved.
          </p>
          <p className="hidden text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/35 md:block">
            Light Your Moments · Feel the Difference
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/65 transition-colors duration-300 hover:text-ivory"
            aria-label="Back to top"
          >
            Back to top
            <span className="inline-flex size-8 items-center justify-center rounded-full border border-ivory/20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-goldlight group-hover:bg-goldlight group-hover:text-espresso">
              <ArrowUp className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
