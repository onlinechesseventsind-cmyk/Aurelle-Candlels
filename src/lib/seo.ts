import { useEffect } from 'react';

const BASE_TITLE = 'Aurelle Candles';

/** Keeps the document title and meta description in sync with the active page. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title === BASE_TITLE ? `${BASE_TITLE} — Hand-Poured Luxury Candles` : `${title} | ${BASE_TITLE}`;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }
  }, [title, description]);
}
