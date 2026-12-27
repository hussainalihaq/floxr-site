'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';

/** Counts clicks on any element with data-track. No cookies, no personal data. */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (el?.dataset.track) track('button_click', { location: el.dataset.track });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
