import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AtSign, Check, Clock, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { cn, isValidEmail } from '../lib/utils';
import { EASE_LUX } from '../components/ui/Reveal';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  orderNumber: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactForm, string>>;

const initialForm: ContactForm = {
  name: '',
  email: '',
  subject: '',
  orderNumber: '',
  message: '',
};

const subjects = [
  'Order enquiry',
  'Choosing a scent',
  'Gifting & bulk orders',
  'Press & collaborations',
  'Something else',
];

function validate(form: ContactForm): ContactErrors {
  const errors: ContactErrors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!isValidEmail(form.email)) errors.email = 'Please enter a valid email address.';
  if (!form.subject) errors.subject = 'Please choose a topic so we can route your note.';
  if (form.message.trim().length < 10) errors.message = 'Tell us a little more — at least 10 characters.';
  return errors;
}

export default function Contact() {
  usePageMeta(
    'Contact Us',
    'Questions about a scent, an order or a gift? Write to the Aurelle Candles studio — we usually reply within one working day.',
  );

  const [form, setForm] = useState<ContactForm>(initialForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactForm, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const next = { ...form, [field]: value };
      setErrors((prev) => ({ ...prev, [field]: validate(next)[field] }));
    }
  };

  const handleBlur = (field: keyof ContactForm) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validate(form)[field] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = (['name', 'email', 'subject', 'message'] as const).find((field) => nextErrors[field]);
      if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  const fieldClass = (field: keyof ContactForm) => cn('field', errors[field] && touched[field] && 'border-[#a6503f]');

  const renderError = (field: keyof ContactForm) =>
    touched[field] && errors[field] ? (
      <p id={`contact-${field}-error`} role="alert" className="mt-1.5 text-[11.5px] text-clay">
        {errors[field]}
      </p>
    ) : null;

  const ariaProps = (field: keyof ContactForm) => ({
    'aria-invalid': Boolean(touched[field] && errors[field]),
    'aria-describedby': touched[field] && errors[field] ? `contact-${field}-error` : undefined,
  });

  return (
    <div className="bg-ivory">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-espresso/[0.07] bg-cream/60 pb-12 pt-32 sm:pb-14 sm:pt-40">
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Contact</span>
          </nav>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brown">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                We’d Love to Hear From You
              </p>
              <h1 className="mt-4 font-serif text-[2.7rem] font-medium leading-[0.98] tracking-[-0.015em] text-ink sm:text-[3.6rem] lg:text-[4.3rem]">
                Say <em className="font-light italic text-brown">Hello.</em>
              </h1>
            </div>
            <p className="max-w-md text-sm font-light leading-[1.85] text-muted lg:col-span-5 lg:pb-1.5">
              Questions about a scent, an order in transit or a gift for someone special? Write to our small studio
              team — we usually reply within one working day.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
            {/* Contact details */}
            <div className="lg:col-span-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href="mailto:hello@aurellecandles.in"
                  className="group flex items-start gap-4 rounded-[2px] border border-espresso/[0.09] bg-cream/30 p-5 transition-colors duration-400 hover:border-espresso/25 hover:bg-cream/55"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-brown">
                    <Mail className="size-[18px]" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">
                      Email Us
                    </span>
                    <span className="mt-1.5 block font-serif text-[1.35rem] leading-tight text-ink transition-colors group-hover:text-brown">
                      hello@aurellecandles.in
                    </span>
                    <span className="mt-1 block text-[12px] font-light text-muted">
                      For orders, scents and everything in between
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4 rounded-[2px] border border-espresso/[0.09] bg-cream/30 p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-brown">
                    <Clock className="size-[18px]" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">Studio Hours</p>
                    <p className="mt-1.5 font-serif text-[1.35rem] leading-tight text-ink">Mon – Sat · 10 am – 6 pm IST</p>
                    <p className="mt-1 text-[12px] font-light text-muted">We reply to every note within one working day</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[2px] border border-espresso/[0.09] bg-cream/30 p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-brown">
                    <MapPin className="size-[18px]" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">The Studio</p>
                    <p className="mt-1.5 font-serif text-[1.35rem] leading-tight text-ink">Aurelle Candles Atelier</p>
                    <p className="mt-1 text-[12px] font-light leading-relaxed text-muted">
                      Lower Parel, Mumbai, Maharashtra 400013
                      <br />
                      India — visits by appointment only
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[2px] border border-espresso/[0.09] bg-cream/30 p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-brown">
                    <AtSign className="size-[18px]" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted">Follow Along</p>
                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                      {[
                        { label: 'Instagram', href: 'https://www.instagram.com/' },
                        { label: 'Pinterest', href: 'https://www.pinterest.com/' },
                        { label: 'Facebook', href: 'https://www.facebook.com/' },
                      ].map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="font-serif text-[1.2rem] leading-tight text-ink underline decoration-espresso/15 underline-offset-4 transition-colors hover:text-brown"
                        >
                          {social.label}
                        </a>
                      ))}
                    </div>
                    <p className="mt-1 text-[12px] font-light text-muted">Slow rituals, new scents and studio moments</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-[2px] border border-espresso/[0.09] bg-espresso p-6 text-ivory">
                <p className="flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-goldlight">
                  <MessageCircle className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Looking for a Quick Answer?
                </p>
                <p className="mt-3 font-serif text-[1.5rem] leading-snug">
                  Shipping, burn times, returns and gifting — most questions are answered in our FAQs.
                </p>
                <Link
                  to="/info/faqs"
                  className="mt-5 inline-flex items-center gap-2 border-b border-goldlight/50 pb-1 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:text-goldlight"
                >
                  Visit the FAQs
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <div className="relative rounded-[2px] border border-espresso/[0.1] bg-cream/35 p-6 shadow-[0_24px_60px_-46px_rgba(53,39,31,0.4)] sm:p-8 lg:p-10">
                <AnimatePresence mode="wait" initial={false}>
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: EASE_LUX }}
                      className="flex min-h-[420px] flex-col items-center justify-center text-center"
                      role="status"
                    >
                      <span className="flex size-16 items-center justify-center rounded-full bg-espresso text-ivory" aria-hidden="true">
                        <Check className="size-7" strokeWidth={1.5} />
                      </span>
                      <h2 className="mt-6 font-serif text-[2.2rem] leading-tight text-ink">
                        Thank you, {form.name.split(' ')[0]}. <em className="font-light italic text-brown">Your note is ready.</em>
                      </h2>
                      <p className="mx-auto mt-3 max-w-md text-sm font-light leading-[1.85] text-muted">
                        This preview doesn’t send emails yet, so your message hasn’t left your browser. To reach us
                        right away, send it directly to{' '}
                        <a
                          href={`mailto:hello@aurellecandles.in?subject=${encodeURIComponent(`[${form.subject}] ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name}${form.orderNumber ? `\nOrder: ${form.orderNumber}` : ''}`)}`}
                          className="font-medium text-brown underline decoration-brown/30 underline-offset-4 hover:text-espresso"
                        >
                          hello@aurellecandles.in
                        </a>{' '}
                        and we’ll reply within one working day.
                      </p>
                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <a
                          href={`mailto:hello@aurellecandles.in?subject=${encodeURIComponent(`[${form.subject}] ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name}${form.orderNumber ? `\nOrder: ${form.orderNumber}` : ''}`)}`}
                          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[2px] bg-espresso px-7 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brown"
                        >
                          <Send className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                          Open in Email App
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="inline-flex h-12 items-center justify-center rounded-[2px] border border-espresso/25 px-7 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:border-espresso hover:bg-cream"
                        >
                          Write Another Note
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: EASE_LUX }}
                    >
                      <p className="eyebrow text-brown">
                        <span className="h-px w-6 bg-gold" aria-hidden="true" />
                        Send a Note
                      </p>
                      <h2 className="mt-4 font-serif text-[2.1rem] leading-none text-ink sm:text-[2.4rem]">
                        How can we help?
                      </h2>

                      <form onSubmit={handleSubmit} noValidate className="mt-7 grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-name" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            autoComplete="name"
                            placeholder="e.g. Ananya Mehta"
                            value={form.name}
                            onChange={(event) => updateField('name', event.target.value)}
                            onBlur={() => handleBlur('name')}
                            className={fieldClass('name')}
                            {...ariaProps('name')}
                          />
                          {renderError('name')}
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={(event) => updateField('email', event.target.value)}
                            onBlur={() => handleBlur('email')}
                            className={fieldClass('email')}
                            {...ariaProps('email')}
                          />
                          {renderError('email')}
                        </div>
                        <div>
                          <label htmlFor="contact-subject" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                            Topic
                          </label>
                          <div className="relative">
                            <select
                              id="contact-subject"
                              value={form.subject}
                              onChange={(event) => updateField('subject', event.target.value)}
                              onBlur={() => handleBlur('subject')}
                              className={cn(fieldClass('subject'), 'cursor-pointer appearance-none pr-10', !form.subject && 'text-muted/70')}
                              {...ariaProps('subject')}
                            >
                              <option value="">Choose a topic</option>
                              {subjects.map((subject) => (
                                <option key={subject} value={subject} className="text-ink">
                                  {subject}
                                </option>
                              ))}
                            </select>
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 12 8"
                              className="pointer-events-none absolute right-4 top-1/2 h-2 w-3 -translate-y-1/2 text-brown"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <path d="m1 1.5 5 5 5-5" />
                            </svg>
                          </div>
                          {renderError('subject')}
                        </div>
                        <div>
                          <label htmlFor="contact-order" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                            Order Number <span className="font-normal normal-case tracking-normal text-muted">(optional)</span>
                          </label>
                          <input
                            id="contact-order"
                            type="text"
                            placeholder="e.g. AUR-482913"
                            value={form.orderNumber}
                            onChange={(event) => updateField('orderNumber', event.target.value)}
                            className="field"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="contact-message" className="mb-1.5 block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/80">
                            Your Message
                          </label>
                          <textarea
                            id="contact-message"
                            rows={5}
                            placeholder="Tell us a little about what you’re looking for…"
                            value={form.message}
                            onChange={(event) => updateField('message', event.target.value)}
                            onBlur={() => handleBlur('message')}
                            className={cn(fieldClass('message'), 'resize-none')}
                            {...ariaProps('message')}
                          />
                          {renderError('message')}
                        </div>

                        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                          <p className="max-w-xs text-[11px] font-light leading-relaxed text-muted">
                            By sending this note you agree to our{' '}
                            <Link to="/info/privacy-policy" className="text-brown underline decoration-brown/30 underline-offset-2 hover:text-espresso">
                              Privacy Policy
                            </Link>
                            .
                          </p>
                          <button
                            type="submit"
                            className="inline-flex h-[3.1rem] shrink-0 items-center justify-center gap-2.5 rounded-[2px] bg-espresso px-8 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ivory shadow-[0_14px_30px_-18px_rgba(53,39,31,0.7)] transition-colors duration-500 hover:bg-brown"
                          >
                            <Send className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                            Send Message
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
