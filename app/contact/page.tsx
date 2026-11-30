import type { Metadata } from 'next';

import EnquiryForm from '@/components/forms/EnquiryForm';
import Icon from '@/components/ui/Icon';
import PageBanner from '@/components/ui/PageBanner';
import { site } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';

import '@/styles/contact.css';

export const metadata: Metadata = pageMetadata('Contact Us', `Call, WhatsApp, email or visit Al Futooh International Group in ${site.area}. Send us your enquiry.`, '/contact');

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" image="about/battery" />
      <section className="section">
        <div className="wrap contact">
          <div className="contact__info">
            <h2>Visit or call us</h2>
            <ul className="contact__list">
              <li>
                <span className="badge">
                  <Icon name="pin" />
                </span>
                <div>
                  <b>Address</b>
                  <p>{site.address}</p>
                </div>
              </li>
              <li>
                <span className="badge">
                  <Icon name="phone" />
                </span>
                <div>
                  <b>Phone</b>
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
                  <b>Email</b>
                  {Object.values(site.emails).map((e) => (
                    <p key={e}>
                      <a href={`mailto:${e}`}>{e}</a>
                    </p>
                  ))}
                </div>
              </li>
              <li>
                <span className="badge">
                  <Icon name="wa" />
                </span>
                <div>
                  <b>WhatsApp</b>
                  <p>
                    <a href={site.whatsapp} target="_blank" rel="noopener">
                      Chat with our team
                    </a>
                  </p>
                </div>
              </li>
            </ul>
            <a className="btn btn--ghost" href={site.mapUrl} target="_blank" rel="noopener">
              Open in Google Maps <Icon name="up-right" />
            </a>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
