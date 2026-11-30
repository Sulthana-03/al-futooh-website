export type IconName =
  | 'drop' | 'bolt' | 'tyre' | 'spray' | 'wrench' | 'fuel' | 'heart' | 'building' | 'car' | 'truck' | 'ship'
  | 'phone' | 'mail' | 'pin' | 'wa' | 'globe' | 'shield' | 'search' | 'arrow' | 'up-right' | 'left' | 'right'
  | 'down' | 'up' | 'menu' | 'x' | 'check' | 'cal' | 'clock' | 'fb' | 'ig' | 'in' | 'yt' | 'pt' | 'play' | 'chevrons';

/** Draws an icon from public/icons.svg in the surrounding text colour. */
export default function Icon({ name }: { name: IconName }) {
  return (
    <svg className={`ic ic--${name}`} aria-hidden="true">
      <use href={`/icons.svg#i-${name}`} />
    </svg>
  );
}
