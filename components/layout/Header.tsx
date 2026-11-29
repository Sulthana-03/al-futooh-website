'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import Icon from '@/components/ui/Icon';
import { nav, site } from '@/lib/content';
import { getT, localize, stripLang, type Lang } from '@/lib/i18n';

export default function Header({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const path = stripLang(usePathname());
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
      if (!(event.target as Element).closest('.header')) close();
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

  // Changing language reloads the page so that text direction and fonts switch together.
  const other = lang === 'ar' ? { href: path, lang: 'en', label: 'English' } : { href: localize('ar', path), lang: 'ar', label: 'العربية' };
  const languageLink = (
    <a className="header__lang" href={other.href} lang={other.lang} hrefLang={other.lang}>
      {other.label}
    </a>
  );

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header__row">
        <Link className="header__logo" href={localize(lang, '/')} onClick={choose}>
          <Image src="/images/brand/logo.webp" width={538} height={80} alt={t(site.name)} sizes="260px" loading="eager" />
        </Link>

        <nav className={`nav${menuOpen ? ' is-open' : ''}`} id="nav" aria-label={t('Main')}>
          <ul>
            {nav.map((item) => (
              <li key={item.id} className={`nav__item${item.menu ? ' has-menu' : ''}${dropdown === item.id ? ' is-open' : ''}`}>
                <Link className={`nav__link${isActive(item.href) ? ' is-active' : ''}`} href={localize(lang, item.href)} aria-current={isActive(item.href) ? 'page' : undefined} onClick={choose}>
                  {t(item.label)}
                </Link>
                {item.menu && (
                  <>
                    <button className="nav__toggle" type="button" aria-expanded={dropdown === item.id} aria-label={t(`Open ${item.label} menu`)} onClick={() => setDropdown(dropdown === item.id ? null : item.id)}>
                      <Icon name="down" />
                    </button>
                    <ul className="menu">
                      {item.menu.map((entry) => (
                        <li key={entry.href}>
                          <Link href={localize(lang, entry.href)} onClick={choose}>
                            <span className="menu__icon">
                              <Icon name={entry.icon} />
                            </span>
                            <span>
                              <b>{t(entry.label)}</b>
                              {entry.note && <small>{t(entry.note)}</small>}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
            {/* On phones the language button lives inside the menu */}
            <li className="nav__lang">{languageLink}</li>
          </ul>
        </nav>

        <a className="header__castrol" href={site.castrolGlobal} target="_blank" rel="noopener">
          <Image src="/images/brand/castrol-mark.webp" width={24} height={24} alt="" />
          <span>{t('Castrol Global')}</span>
        </a>
        {languageLink}
        <button className="burger" type="button" aria-controls="nav" aria-expanded={menuOpen} aria-label={t('Open menu')} onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name="menu" />
        </button>
      </div>
    </header>
  );
}
