import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

interface LogoProps {
  tone?: 'dark' | 'light';
  className?: string;
  onClick?: () => void;
}

/** Text-based Aurelle wordmark with the small "Candles" descriptor. */
export function Logo({ tone = 'dark', className, onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Aurelle Candles — Home"
      className={cn(
        'group inline-flex shrink-0 flex-col items-center leading-none transition-colors duration-500',
        tone === 'light' ? 'text-ivory' : 'text-espresso',
        className,
      )}
    >
      <span className="relative flex items-start">
        <span className="font-serif text-[1.55rem] font-semibold leading-none tracking-[0.27em] pr-[0.27em] sm:text-[1.72rem]">
          AURELLE
        </span>
        <span
          aria-hidden="true"
          className="absolute -right-[0.55rem] top-[0.1rem] text-[0.6rem] text-gold transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90"
        >
          ✦
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'mt-[0.38rem] flex w-full items-center justify-center gap-1.5 text-[0.44rem] font-medium uppercase tracking-[0.58em] pr-[0.58em] sm:text-[0.48rem]',
          tone === 'light' ? 'text-ivory/70' : 'text-espresso/65',
        )}
      >
        <span className="h-px w-3 bg-current opacity-60" />
        Candles
        <span className="h-px w-3 bg-current opacity-60" />
      </span>
    </Link>
  );
}
