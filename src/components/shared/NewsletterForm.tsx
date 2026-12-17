import { useId, useState, type FormEvent } from 'react';
import { Check, Mail } from 'lucide-react';
import { isValidEmail } from '../../lib/utils';
import { useShopStore } from '../../store/shopStore';
import { Button } from '../ui/Button';

interface NewsletterFormProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

type Status = 'idle' | 'error' | 'success' | 'already';

export function NewsletterForm({ variant = 'light', compact = false, className = '' }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const subscribe = useShopStore((state) => state.subscribe);
  const inputId = useId();
  const messageId = `${inputId}-message`;
  const dark = variant === 'dark';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();

    if (!value) {
      setStatus('error');
      setMessage('Please enter your email address so we know where to send the warmth.');
      return;
    }
    if (!isValidEmail(value)) {
      setStatus('error');
      setMessage('That email doesn’t look quite right. Please check it and try again.');
      return;
    }

    const isNew = subscribe(value);
    if (isNew) {
      setStatus('success');
      setMessage('Welcome to the warm list. Your first letter is on its way.');
      setEmail('');
    } else {
      setStatus('already');
      setMessage('You’re already on the list — thank you for being here.');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className={`flex flex-col gap-3 ${compact ? 'sm:flex-row' : 'sm:flex-row sm:items-stretch'}`}>
        <div className="relative flex-1">
          {!compact && (
            <Mail
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 ${dark ? 'text-ivory/45' : 'text-muted/70'}`}
              strokeWidth={1.4}
            />
          )}
          <input
            id={inputId}
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Your email address"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status !== 'idle') {
                setStatus('idle');
                setMessage('');
              }
            }}
            aria-invalid={status === 'error'}
            aria-describedby={message ? messageId : undefined}
            className={`${dark ? 'field field-dark' : 'field'} h-12 w-full ${compact ? '' : 'sm:h-[3.1rem] sm:pl-7'}`}
          />
        </div>
        <Button
          type="submit"
          variant={dark ? 'gold' : 'primary'}
          size={compact ? 'md' : 'md'}
          className={compact ? 'shrink-0' : 'shrink-0 px-7'}
          arrow
        >
          Subscribe
        </Button>
      </div>

      <div aria-live="polite" className="min-h-[1.25rem]">
        {message && (
          <p
            id={messageId}
            role={status === 'error' ? 'alert' : 'status'}
            className={`mt-2.5 flex items-start gap-2 text-[12px] leading-relaxed ${
              status === 'error'
                ? dark
                  ? 'text-[#E8B4A8]'
                  : 'text-clay'
                : dark
                  ? 'text-goldlight'
                  : 'text-brown'
            }`}
          >
            {status !== 'error' && <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />}
            <span>{message}</span>
          </p>
        )}
      </div>
    </form>
  );
}
