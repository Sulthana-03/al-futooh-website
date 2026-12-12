/**
 * Remembers where each page was left, and whether the page now shown was reached with the browser's Back or Forward
 * button. Such a page was already seen, so nothing on it may be hidden again to fade in, and a page that builds its own
 * height with scripts (the home page) must be put back at its place once it is built, because the browser restores the
 * place before that and can land short.
 *
 * Nothing here is used up when read, so it gives the same answer when an effect runs twice (React strict mode).
 */
const places = new Map<string, number>();
let arrival: string | null = null; // the page reached by Back/Forward, until a link is clicked
let landing = false; // from Back/Forward until the visitor does something: scroll events then come from the browser, not the visitor
const here = () => `${window.location.pathname}${window.location.search}`;

if (typeof window !== 'undefined') {
  window.addEventListener(
    'scroll',
    () => {
      if (!landing) places.set(here(), Math.round(window.scrollY));
    },
    { passive: true },
  );
  window.addEventListener('popstate', () => {
    arrival = here();
    landing = true;
  });
  (['wheel', 'touchstart', 'keydown', 'mousedown'] as const).forEach((type) => window.addEventListener(type, () => (landing = false), { passive: true, capture: true }));
  // a link is about to be followed: note where this page is left, and it is no longer an arrival by Back/Forward
  document.addEventListener(
    'click',
    () => {
      places.set(here(), Math.round(window.scrollY));
      arrival = null;
    },
    true,
  );
}

/** True while the page shown was reached with the Back or Forward button. */
export const arrivedByHistory = () => arrival === here();

/** The place the page being shown was left at, when it was reached with Back/Forward (otherwise 0). */
export const placeOnArrival = () => (arrival === here() ? (places.get(here()) ?? 0) : 0);
