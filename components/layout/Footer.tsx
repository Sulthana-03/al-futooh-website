import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { brands, nav, site } from '@/lib/content';
import { getT, localize, type Lang } from '@/lib/i18n';

export default function Footer({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <Link className="footer__logo" href={localize(lang, '/')}>
            <Image src="/images/brand/logo.webp" width={538} height={80} alt={t(site.name)} sizes="200px" />
          </Link>
          <p>{t('Licensed Castrol distributor and a growing family of businesses, serving Kuwait since 2001.')}</p>
          <Image className="footer__badge" src="/images/brand/tuv.webp" width={72} height={71} alt={t('TÜV SÜD ISO 9001 certified')} />
        </div>
        <div>
          <h2>{t('Explore')}</h2>
          <ul className="footer__links">
            {nav.map((n) => (
              <li key={n.id}>
                <Link href={localize(lang, n.href)}>{t(n.label)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t('Products')}</h2>
          <ul className="footer__links">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={localize(lang, `/products/${b.slug}`)}>{t(b.name)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t('Contact')}</h2>
          <ul className="footer__contact">
            <li>
              <Icon name="pin" />
              <span>
                {t(site.address)}
                <br />
                <Link className="footer__maplink" href={localize(lang, '/contact#map')}>
                  {t('View on map')}
                </Link>
              </span>
            </li>
            <li>
              <Icon name="phone" />
              <span>
                {site.phones.map((p) => (
                  <a key={p.tel} className="footer__line" href={`tel:${p.tel}`}>
                    <bdi dir="ltr">{p.display}</bdi>
                  </a>
                ))}
              </span>
            </li>
            <li>
              <Icon name="mail" />
              <span>
                {Object.values(site.emails).map((e) => (
                  <a key={e} className="footer__line" href={`mailto:${e}`}>
                    {e}
                  </a>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <p className="wrap">{t(`© ${site.year} ${site.name}. All rights reserved.`)}</p>
      </div>
    </footer>
  );
}
