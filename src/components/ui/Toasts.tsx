import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';
import { EASE_LUX } from './Reveal';

export function Toasts() {
  const toasts = useUiStore((state) => state.toasts);
  const dismissToast = useUiStore((state) => state.dismissToast);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[130] flex flex-col items-center gap-2 px-4 sm:bottom-8"
      aria-live="polite"
      aria-atomic="false"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE_LUX }}
            className="pointer-events-auto flex max-w-[92vw] items-center gap-3 rounded-[2px] bg-espresso px-4 py-3 text-ivory shadow-lux sm:px-5"
          >
            <span
              className={`flex size-5 shrink-0 items-center justify-center rounded-full ${
                toast.tone === 'success' ? 'bg-gold text-espresso' : 'bg-ivory/12 text-goldlight'
              }`}
              aria-hidden="true"
            >
              {toast.tone === 'success' ? <Check className="size-3" strokeWidth={2} /> : <span className="text-[10px]">✦</span>}
            </span>
            <p className="text-[12px] font-light leading-relaxed tracking-[0.02em] text-ivory/95">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="-mr-1 ml-1 p-1 text-ivory/50 transition-colors hover:text-ivory"
              aria-label="Dismiss notification"
            >
              <X className="size-3.5" strokeWidth={1.5} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
