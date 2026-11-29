import Icon from './Icon';
import { site } from '@/lib/content';
import { getT, type Lang } from '@/lib/i18n';

export default function EnquiryCta({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <section className="section section--tight" id="enquire">
      <div className="wrap">
        <div className="cta">
          <div>
            <h2>{t('Have an enquiry?')}</h2>
            <p>{t('Tell us what you need. Our team will reply with product, price and availability.')}</p>
          </div>
          <div className="cta__actions">
            <a className="btn btn--white" href={`tel:${site.phones[0].tel}`}>
              <Icon name="phone" /> {t('Call us')}
            </a>
            <a className="btn btn--outline" href={site.whatsapp} target="_blank" rel="noopener">
              <Icon name="wa" /> {t('WhatsApp')}
            </a>
            <a className="btn btn--outline" href={`mailto:${site.emails.sales}`}>
              <Icon name="mail" /> {t('Email')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
