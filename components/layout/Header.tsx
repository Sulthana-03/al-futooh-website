'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import Drawer from './Drawer';
import Icon from '@/components/ui/Icon';
import { nav, site } from '@/lib/content';

export default function Header() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const close = () => {
    setMenuOpen(false);
    setDropdown(null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      (document.activeElement as HTMLElement | null)?.blur();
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

  /** Closes the menus after a link is chosen (and releases focus so dropdowns hide). */
  const choose = (event: ReactMouseEvent<HTMLElement>) => {
    event.currentTarget.blur();
    close();
  };

  const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));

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
              <li key={item.id} className={`nav__item${item.menu ? ' has-menu' : ''}${dropdown === item.id ? ' is-open' : ''}`}>
                <Link className={`nav__link${isActive(item.href) ? ' is-active' : ''}`} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} onClick={choose}>
                  {item.label}
                </Link>
                {item.menu && (
                  <>
                    <button className="nav__toggle" type="button" aria-expanded={dropdown === item.id} aria-label={`Open ${item.label} menu`} onClick={() => setDropdown(dropdown === item.id ? null : item.id)}>
                      <Icon name="down" />
                    </button>
                    <ul className="menu">
                      {item.menu.map((entry) => (
                        <li key={entry.href}>
                          <Link href={entry.href} onClick={choose}>
                            <span className="menu__icon">
                              <Icon name={entry.icon} />
                            </span>
                            <span>
                              <b>{entry.label}</b>
                              {entry.note && <small>{entry.note}</small>}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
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
