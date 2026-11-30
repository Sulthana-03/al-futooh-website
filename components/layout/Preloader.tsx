'use client';

import { useEffect, useState } from 'react';

/**
 * Loading animation of the approved design, with its timing: the ball bounces until 2 seconds after the page
 * has loaded, swings across, then the screen fades away. If scripts fail, reference-fit.css removes it anyway.
 */
export default function Preloader() {
  const [state, setState] = useState<'is-loading' | 'is-loaded' | 'is-leaving' | 'gone'>('is-loading');

  useEffect(() => {
    const timers: number[] = [];
    const start = () => {
      timers.push(
        window.setTimeout(() => setState('is-loaded'), 2000),
        window.setTimeout(() => setState('is-leaving'), 2700),
        window.setTimeout(() => setState('gone'), 3100),
      );
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      window.removeEventListener('load', start);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (state === 'gone') return null;
  return (
    <div className={`preloader ${state === 'is-loading' ? 'is-loading' : 'is-loaded'}${state === 'is-leaving' ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-ball-wrap">
          <div className="preloader-ball-inner-wrap">
            <div className="preloader-ball-inner">
              <div className="preloader-ball" />
            </div>
            <div className="preloader-ball-shadow" />
          </div>
        </div>
      </div>
      <div className="preloader-overlay" />
    </div>
  );
}
