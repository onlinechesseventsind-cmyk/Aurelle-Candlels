import { useRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '../../lib/utils';

type Variant = 'primary' | 'light' | 'gold' | 'outline' | 'outline-light' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  arrow?: boolean;
  magnetic?: boolean;
  fullWidth?: boolean;
}

type ButtonProps = BaseProps &
  (
    | ({ to: string; href?: never } & Omit<React.ComponentPropsWithoutRef<typeof Link>, 'to' | 'className' | 'children'>)
    | ({ href: string; to?: never } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>)
    | ({ to?: never; href?: never } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>)
  );

const variantClasses: Record<Variant, string> = {
  primary: 'bg-espresso text-ivory hover:bg-brown shadow-[0_14px_30px_-18px_rgba(53,39,31,0.7)]',
  light: 'bg-ivory text-espresso hover:bg-goldlight',
  gold: 'bg-gold text-espresso hover:bg-goldlight',
  outline: 'border border-espresso/25 text-ink hover:border-espresso hover:bg-espresso hover:text-ivory',
  'outline-light': 'border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso',
  ghost: 'text-ink hover:text-brown',
};

const sizeClasses: Record<Size, string> = {
  sm: 'h-10 px-5 text-[10px] tracking-[0.18em]',
  md: 'h-[3rem] px-7 text-[11px] tracking-[0.2em]',
  lg: 'h-[3.35rem] px-8 text-[11px] tracking-[0.2em]',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className,
    children,
    arrow = false,
    magnetic = false,
    fullWidth = false,
    ...rest
  } = props;

  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 220, damping: 20, mass: 0.35 });
  const wrapperRef = useRef<HTMLSpanElement>(null);

  const classes = cn(
    'group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px] font-sans font-medium uppercase transition-[background-color,color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-45',
    variantClasses[variant],
    variant === 'ghost' ? 'h-auto px-0 tracking-[0.18em]' : sizeClasses[size],
    fullWidth && 'w-full',
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-3.5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-1"
          strokeWidth={1.75}
        />
      )}
    </>
  );

  let element: ReactNode;
  if ('to' in rest && typeof rest.to === 'string') {
    const { to, ...linkProps } = rest as { to: string } & React.ComponentPropsWithoutRef<typeof Link>;
    element = (
      <Link to={to} className={classes} {...linkProps}>
        {content}
      </Link>
    );
  } else if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest as { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>;
    element = (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  } else {
    const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    element = (
      <button type="button" className={classes} {...buttonProps}>
        {content}
      </button>
    );
  }

  if (!magnetic || shouldReduceMotion) {
    return fullWidth ? <div className="w-full">{element}</div> : <>{element}</>;
  }

  const handleMouseMove = (event: MouseEvent<HTMLSpanElement>) => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(Math.max(-1, Math.min(1, relX)) * 6);
    y.set(Math.max(-1, Math.min(1, relY)) * 4);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className={cn('inline-block will-change-transform', fullWidth && 'block w-full')}
    >
      {element}
    </motion.span>
  );
}
