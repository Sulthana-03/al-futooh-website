'use client';

import { useEffect, useRef } from 'react';
import Icon from '@/components/ui/Icon';

/** A box in the middle of the screen that thanks the visitor. It stays until they close it (button, Esc key or a click outside it). */
export default function ThankYou({ title, text, onClose }: { title: string; text: string; onClose: () => void }) {
  const ok = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    ok.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="popup" onClick={onClose}>
      <div className="popup__box" role="dialog" aria-modal="true" aria-labelledby="popup-title" onClick={(event) => event.stopPropagation()}>
        <span className="popup__icon">
          <Icon name="check" />
        </span>
        <h3 id="popup-title">{title}</h3>
        <p>{text}</p>
        <button type="button" className="btn btn--solid" ref={ok} onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}
