/**
 * Tells the scroll-reveal effects that the page being shown was reached with the browser's Back or Forward button.
 * Such a page was already seen, so nothing on it may be hidden again to fade in (that left blank white areas at
 * the restored scroll position). "popstate" fires before the new page is rendered, so the flag is ready in time.
 */
let count = 0;
let landedOn = ''; // the page the Back/Forward button went to (a change of only the #section does not render a new page)
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    count++;
    landedOn = window.location.pathname;
  });
}

/** Returns a function that is true once for each Back/Forward navigation, per caller (each effect asks separately). */
export function createTraversalCheck() {
  let seen = count;
  return () => {
    const traversed = count !== seen && landedOn === window.location.pathname;
    seen = count;
    return traversed;
  };
}
