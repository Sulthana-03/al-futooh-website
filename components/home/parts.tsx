import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon, { type IconName } from '@/components/ui/Icon';

/* Small pieces of the approved design. Class names are the ones its stylesheet expects. */

/** An icon in the place where the approved design uses an icon font. */
export const Fa = ({ name, className }: { name: IconName; className: string }) => (
  <i className={className}>
    <Icon name={name} />
  </i>
);

/** The rounded button with the arrow circle. */
export function ThemeButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="theme-btn">
      <span className="btn-arrow-left">
        {' '}
        <Fa className="fa-solid fa-arrow-up-right" name="up-right" />{' '}
      </span>
      <span className="btn-title">{children}</span>
      <span className="btn-arrow-right">
        {' '}
        <Fa className="fa-solid fa-arrow-up-right" name="up-right" />{' '}
      </span>
    </Link>
  );
}

/** Small green label with the company mark above a section heading. */
export function SubTitle({ children, className = '', light }: { children: string; className?: string; light?: boolean }) {
  return (
    <span className={`sub-title tz-sub-tilte tz-sub-anim tx-subTitle ${className}`}>
      <img src={`/images/home/${light ? 'mark-white' : 'mark'}.svg`} alt="" /> {children}
    </span>
  );
}

/** Settings read by HomeScripts / RevealWow: appear on scroll after this delay. */
export const wow = (delay: string) => ({ 'data-wow-delay': delay });
