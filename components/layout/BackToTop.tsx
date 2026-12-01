'use client';

import { useEffect, useState } from 'react';
import { Fa } from '@/components/home/parts';

/** Back to top button of the approved design: appears as the end of the page comes into view. */
export default function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 150);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button id="back-top" className={`back-to-top${visible ? ' show' : ''}`} type="button" aria-label={label} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <Fa className="fa-regular fa-arrow-up" name="up" />
    </button>
  );
}
