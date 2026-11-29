'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    /** Set by the script below: stops recording and returns the last button tapped. */
    __takeTap?: () => HTMLElement | null;
  }
}

// Runs as soon as the HTML arrives, long before the rest of the scripts on a slow phone connection.
const record = `(function(){try{if(sessionStorage.getItem('seen'))document.documentElement.setAttribute('data-seen','');sessionStorage.setItem('seen','1')}catch(e){}
var last=null;function on(e){var b=e.target.closest&&e.target.closest('button');if(b){e.preventDefault();last=b}}
addEventListener('click',on,true);window.__takeTap=function(){removeEventListener('click',on,true);return last}})()`;

/** Place first in <body>. Also notes a repeat visit, so the opening animation is skipped (styles/preloader.css). */
export function RecordEarlyTaps() {
  return <script dangerouslySetInnerHTML={{ __html: record }} />;
}

// React marks an element once it is able to respond
const isReady = (el: Element) => Object.keys(el).some((key) => key.startsWith('__reactProps'));

/** A button tapped before the page was ready is pressed again once it is, so no tap gets lost. */
export function ReplayEarlyTaps() {
  useEffect(() => {
    let timer = 0;
    let tries = 0;
    const waitFor = () => {
      // every button must be ready before recording stops
      if (![...document.querySelectorAll('button')].every(isReady) && tries++ < 200) {
        timer = window.setTimeout(waitFor, 50);
        return;
      }
      const button = window.__takeTap?.();
      delete window.__takeTap;
      if (button?.isConnected) button.click();
    };
    waitFor();
    return () => clearTimeout(timer);
  }, []);

  return null;
}
