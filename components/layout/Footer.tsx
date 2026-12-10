import Link from 'next/link';
import { Fa, wow } from '@/components/home/parts';
import { nav, site } from '@/lib/content';
import { mapEmbed, social } from '@/lib/home-content';

/** Footer of the client-approved design, shown on every page. */
export default function Footer() {
  const column = 'col-xl-3 col-lg-3 col-md-6 col-sm-12 wow fadeInUp';
  return (
    <div className="ref">
      <footer className="footer-section fix bg-cover" id="contact" style={{ backgroundImage: "url('/images/home/footer-bg.webp')" }}>
        <div className="container">
          <div className="footer-widget-wrapper-1">
            <div className="row justify-content-between">
              <div className={column} {...wow('0s')}>
                <div className="footer-widget-items">
                  <div className="widget-head">
                    <Link href="/">
                      <img src="/images/home/logo-white.svg" alt={site.name} />
                    </Link>
                  </div>
                  <div className="footer-content">
                    <div className="offcanvas__wrapper p-0">
                      <div className="social-icon-list mt-20">
                        <span className="follow-title">Follow us:</span>
                        <div className="social-icon d-flex align-items-center">
                          {social.map((s) => (
                            <a key={s.name} href={s.href || '#'} aria-label={s.name} {...(s.href ? { target: '_blank', rel: 'noopener' } : {})}>
                              <Fa className="fab" name={s.icon} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="award-icon d-flex align-items-center">
                      <div className="icon">
                        <img src="/images/home/footer-icon.webp" alt="TÜV SÜD ISO 9001 certified" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={column} {...wow('.05s')}>
                <div className="footer-widget-items">
                  <div className="widget-head">
                    <h2>Useful Links</h2>
                  </div>
                  <ul className="list-area">
                    {nav
                      .filter((n) => n.id !== 'home')
                      .flatMap((n) => [n, ...(n.children ?? []).filter((c) => c.href !== n.href).map((c) => ({ id: c.href, label: c.label, href: c.href }))])
                      .map((n) => (
                        <li key={n.id}>
                          <Link href={n.href}>
                            <Fa className="fa-regular fa-chevrons-right" name="chevrons" /> {n.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>

              <div className={column} {...wow('.1s')}>
                <div className="footer-widget-items">
                  <div className="widget-head">
                    <h2>Contact Us</h2>
                  </div>
                  <div className="footer-info-area">
                    <div className="footer-info-top">
                      <div className="info-item wow fadeInUp" {...wow('0s')}>
                        <div className="icon">
                          <img src="/images/home/icon-support.svg" alt="" />
                        </div>
                        <div className="content">
                          <h3 className="info-title">Get in Touch</h3>
                          <p>
                            <a href={`tel:${site.phones[0].tel}`}>
                              <bdi dir="ltr">+965 24818180</bdi>
                            </a>
                          </p>
                          <p className="mt-2">
                            <a href={`mailto:${site.emails.general}`}>{site.emails.general}</a>
                          </p>
                        </div>
                      </div>
                      <div className="info-item wow mt-3 fadeInUp" {...wow('.05s')}>
                        <div className="icon">
                          <img src="/images/home/icon-pin.svg" alt="" />
                        </div>
                        <div className="content">
                          <h3 className="info-title info-title--second">Our Location:</h3>
                          <p>{site.address}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={column} {...wow('.15s')}>
                <div className="footer-widget-items">
                  <div className="footer-form-items">
                    <h2 className="subscribe-text">Location</h2>
                    <iframe title="Map showing our office" src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom wow fadeInUp" {...wow('0s')}>
          <div className="container">
            <p className="text-1">{`Copyright © ${site.year} ${site.name}. All Rights Reserved.`}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
