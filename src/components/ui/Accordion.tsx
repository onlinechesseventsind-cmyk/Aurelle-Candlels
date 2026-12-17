import { useId, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '../../lib/utils';
import { EASE_LUX } from './Reveal';

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string | null;
  className?: string;
  tone?: 'light' | 'dark';
}

export function Accordion({ items, defaultOpenId = null, className, tone = 'light' }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);
  const baseId = useId();
  const dark = tone === 'dark';

  return (
    <div className={cn('divide-y', dark ? 'divide-ivory/12' : 'divide-espresso/10', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `${baseId}-${item.id}-trigger`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={cn(
                  'flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-300',
                  dark ? 'text-ivory hover:text-goldlight' : 'text-ink hover:text-brown',
                )}
              >
                <span
                  className={cn(
                    'font-serif text-[1.35rem] leading-snug tracking-[-0.005em] sm:text-[1.45rem]',
                    isOpen && (dark ? 'text-goldlight' : 'text-brown'),
                  )}
                >
                  {item.title}
                </span>
                <span
                  className={cn(
                    'flex size-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    dark ? 'border-ivory/20' : 'border-espresso/15',
                    isOpen && 'rotate-45 border-gold bg-gold/10',
                  )}
                  aria-hidden="true"
                >
                  <Plus className="size-3.5" strokeWidth={1.5} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_LUX }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      'pb-6 pr-8 text-sm leading-[1.8]',
                      dark ? 'text-ivory/65' : 'text-muted',
                    )}
                  >
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
