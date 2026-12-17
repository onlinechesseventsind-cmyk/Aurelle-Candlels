import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/seo';
import { Button } from '../components/ui/Button';

export function NotFoundContent() {
  return (
    <section className="relative flex min-h-[78svh] items-center overflow-hidden bg-ivory pb-20 pt-36 sm:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80"
        style={{ background: 'radial-gradient(circle, rgba(230,216,197,0.85) 0%, transparent 68%)' }}
      />
      <div className="shell-narrow relative text-center">
        <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full border border-gold/40 text-2xl text-gold" aria-hidden="true">
          ✦
        </span>
        <p className="eyebrow mt-7 justify-center text-brown">Error 404</p>
        <h1 className="mt-4 font-serif text-[2.7rem] font-medium leading-[1] tracking-[-0.015em] text-ink sm:text-[3.8rem] lg:text-[4.4rem]">
          This candle has <em className="font-light italic text-brown">burned out.</em>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-[15px] font-light leading-[1.85] text-muted">
          The page you’re looking for doesn’t exist, or it may have been moved. Let’s guide you back to something
          warm and glowing.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3.5">
          <Button to="/" arrow magnetic>
            Back to Home
          </Button>
          <Button to="/shop" variant="outline" arrow magnetic>
            Explore the Shop
          </Button>
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
          <Link to="/collections" className="transition-colors hover:text-ink">
            Collections
          </Link>
          <Link to="/journal" className="transition-colors hover:text-ink">
            Journal
          </Link>
          <Link to="/contact" className="transition-colors hover:text-ink">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function NotFound() {
  usePageMeta('Page Not Found');
  return <NotFoundContent />;
}
