import { Minus, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  size = 'md',
  label = 'Quantity',
  className,
}: QuantityStepperProps) {
  const buttonClass = cn(
    'inline-flex items-center justify-center text-ink/70 transition-colors duration-300 hover:bg-cream hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent',
    size === 'sm' ? 'size-7' : 'size-10',
  );

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-[2px] border border-espresso/15 bg-transparent',
        className,
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className={size === 'sm' ? 'size-3' : 'size-3.5'} strokeWidth={1.6} />
      </button>
      <span
        className={cn(
          'select-none text-center font-sans tabular-nums text-ink',
          size === 'sm' ? 'w-6 text-xs' : 'w-9 text-sm',
        )}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className={size === 'sm' ? 'size-3' : 'size-3.5'} strokeWidth={1.6} />
      </button>
    </div>
  );
}
