import type { Metadata } from 'next';

import EnquiryForm from '@/components/forms/EnquiryForm';
import Icon from '@/components/ui/Icon';
import PageBanner from '@/components/ui/PageBanner';
import { site } from '@/lib/content';
import { getT } from '@/lib/i18n';
import { asLang, pageMetadata, type PageProps } from '@/lib/pages';

import '@/styles/contact.css';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata(asLang((await params).lang), 'Contact Us', `Call, email or visit us in ${site.area}.`);
}

export default async function ContactPage({ params }: PageProps) {
  const lang = asLang((await params).lang);
  const t = getT(lang);

  return (
    <>
      <PageBanner lang={lang} title="Contact Us" image="about/battery" />
      <section className="section">
        <div className="wrap contact">
          <div className="contact__info">
            <h2>{t('Visit or call us')}</h2>
            <ul className="contact__list">
              <li>
                <span className="badge">
                  <Icon name="pin" />
                </span>
                <div>
                  <b>{t('Address')}</b>
                  <p>{t(site.address)}</p>
                </div>
              </li>
              <li>
                <span className="badge">
                  <Icon name="phone" />
                </span>
                <div>
                  <b>{t('Phone')}</b>
                  {site.phones.map((p) => (
                    <p key={p.tel}>
                      <a href={`tel:${p.tel}`}>
                        <bdi dir="ltr">{p.display}</bdi>
                      </a>
                    </p>
                  ))}
                </div>
              </li>
              <li>
                <span className="badge">
                  <Icon name="mail" />
                </span>
                <div>
                  <b>{t('Email')}</b>
                  {Object.values(site.emails).map((e) => (
                    <p key={e}>
                      <a href={`mailto:${e}`}>{e}</a>
                    </p>
                  ))}
                </div>
              </li>
            </ul>
            <a className="btn btn--ghost" href={site.mapUrl} target="_blank" rel="noopener">
              {t('Open in Google Maps')} <Icon name="up-right" />
            </a>
            <div className="contact__map" id="map">
              <iframe
                title={t('Map showing our office')}
                src={`https://maps.google.com/maps?q=${site.mapPin}&z=17&hl=${lang}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
          <EnquiryForm lang={lang} />
        </div>
      </section>
    </>
  );
}
