'use client';

import Link from 'next/link';
import { useState } from 'react';
import Icon from '@/components/ui/Icon';
import { nav, site } from '@/lib/content';
import { social } from '@/lib/home-content';

/** The company introduction as written in the approved design. */
const about =
  'Al-Futooh International Group has uniquely positioned itself in the heart of the world’s most prolific hydrocarbons provinces as a young and growing licensed distributo for Castrol products in Kuwait.';

type Props = { open: boolean; path: string; onClose: () => void };

/**
 * Side panel opened by the three-line button, as in the approved design.
 * Large screens see the introduction; smaller screens see the menu in its place.
 */
export default function Drawer({ open, path, onClose }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));

  return (
    <>
      <div className={`drawer-shade${open ? ' is-open' : ''}`} onClick={onClose} />
      <aside className={`drawer${open ? ' is-open' : ''}`} id="drawer" aria-label="Menu and contact details" inert={!open}>
        <div className="drawer__top">
          <Link href="/" onClick={onClose}>
            <img src="/images/home/logo-white.svg" alt={site.name} />
          </Link>
          <button type="button" className="drawer__close" aria-label="Close menu" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>

        <p className="drawer__about">{about}</p>

        <nav className="drawer__nav" aria-label="Menu">
          <ul>
            {nav.map((item) => (
              <li key={item.id} className={expanded === item.id ? 'is-expanded' : undefined}>
                <div className="drawer__row">
                  <Link href={item.href} className={isActive(item.href) ? 'is-active' : undefined} onClick={onClose}>
                    {item.label}
                  </Link>
                  {item.menu && (
                    <button type="button" aria-expanded={expanded === item.id} aria-label={`Open ${item.label} menu`} onClick={() => setExpanded(expanded === item.id ? null : item.id)}>
                      <Icon name="down" />
                    </button>
                  )}
                </div>
                {item.menu && (
                  <ul className="drawer__sub">
                    {item.menu.map((entry) => (
                      <li key={entry.href}>
                        <Link href={entry.href} onClick={onClose}>
                          {entry.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="drawer__contact">
          <h2>Contact Info</h2>
          <div>
            <span>Phone</span>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`}>
                {p.tel.replace(/^(\+965)/, '$1 ')}
              </a>
            ))}
          </div>
          <div>
            <span>Email</span>
            <a href={`mailto:${site.emails.general}`}>{site.emails.general}</a>
          </div>
          <div>
            <span>Location</span>
            <p>{site.address}</p>
          </div>
        </div>

        <div className="drawer__social">
          <h2>Follow us:</h2>
          <ul>
            {social.map((s) => (
              <li key={s.name}>
                <a href={s.href || '#'} aria-label={s.name} {...(s.href ? { target: '_blank', rel: 'noopener' } : {})}>
                  <Icon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
