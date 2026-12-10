'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import Drawer from './Drawer';
import Icon from '@/components/ui/Icon';
import { nav, site, type NavItem } from '@/lib/content';

export default function Header() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const close = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
    };
    const onClick = (event: MouseEvent) => {
      if (!(event.target as Element).closest('.header, .drawer, .drawer-shade')) close();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, []);

  /** Closes the side panel after a link is chosen. */
  const choose = (event: ReactMouseEvent<HTMLElement>) => {
    event.currentTarget.blur();
    close();
  };

  const isActive = (item: NavItem) => (item.href === '/' ? path === '/' : [item.href, ...(item.children ?? []).map((child) => child.href)].some((href) => path.startsWith(href)));

  return (
    <>
      <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header__row">
        <Link className="header__logo" href="/" onClick={choose}>
          <Image src="/images/brand/logo.webp" width={538} height={80} alt={site.name} sizes="260px" loading="eager" />
        </Link>

        <nav className="nav" id="nav" aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.id} className={`nav__item${item.children ? ' has-sub' : ''}`}>
                {item.children ? (
                  <button type="button" className={`nav__link${isActive(item) ? ' is-active' : ''}`} aria-haspopup="true" onClick={(e) => e.currentTarget.focus()}>
                    {item.label}
                    <Icon name="down" />
                  </button>
                ) : (
                  <Link className={`nav__link${isActive(item) ? ' is-active' : ''}`} href={item.href} aria-current={path === item.href ? 'page' : undefined} onClick={choose}>
                    {item.label}
                  </Link>
                )}
                {item.children && (
                  <ul className="nav__sub">
                    {item.children.map((child) => (
                      <li key={child.href + child.label}>
                        <Link className={path === child.href ? 'is-active' : undefined} href={child.href} aria-current={path === child.href ? 'page' : undefined} onClick={choose}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <a className="header__castrol" href={site.castrolGlobal} target="_blank" rel="noopener">
          <Image src="/images/brand/castrol-mark.webp" width={24} height={24} alt="" />
          <span>Castrol Global</span>
        </a>
        <button className="burger" type="button" aria-controls="drawer" aria-expanded={menuOpen} aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <span />
          <span />
          <span />
        </button>
      </div>
      </header>
      <Drawer open={menuOpen} path={path} onClose={() => setMenuOpen(false)} />
    </>
  );
}
