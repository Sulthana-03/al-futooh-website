import Icon from './Icon';
import { site } from '@/lib/content';

export default function EnquiryCta() {
  return (
    <section className="section section--tight" id="enquire">
      <div className="wrap">
        <div className="cta">
          <div>
            <h2>Have an enquiry?</h2>
            <p>Tell us what you need. Our team will reply with product, price and availability.</p>
          </div>
          <div className="cta__actions">
            <a className="btn btn--white" href={`tel:${site.phones[0].tel}`}>
              <Icon name="phone" /> Call us
            </a>
            <a className="btn btn--outline" href={site.whatsapp} target="_blank" rel="noopener">
              <Icon name="wa" /> WhatsApp
            </a>
            <a className="btn btn--outline" href={`mailto:${site.emails.sales}`}>
              <Icon name="mail" /> Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
