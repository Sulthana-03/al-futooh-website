import Link from 'next/link';
import { SubTitle, ThemeButton, wow } from './parts';
import { services } from '@/lib/home-content';

/** The four brand cards, which stack on top of each other while scrolling (HomeScripts). */
export default function ServiceSection() {
  return (
    <section className="service-section section-padding section-bg fix" id="services">
      <div className="container">
        <div className="section-title-area">
          <div className="section-title">
            <SubTitle className="sub-title">{services.eyebrow}</SubTitle>
            <h2 className="split-title">
              {services.title[0]} <br /> {services.title[1]}
            </h2>
          </div>
          <div className="client-area wow fadeInUp" {...wow('.2s')}>
            <div className="image">
              <img src="/images/home/thumbs-up.webp" width={57} height={54} alt="" />
            </div>
            <p>{services.customers}</p>
          </div>
        </div>
        <div className="service-box-area des-portfolio-wrap">
          {services.items.map((item, i) => {
            const href = `/products/${item.slug}`;
            const picture = <img src={`/images/brands/${item.slug}.webp`} fetchPriority="low" alt={`${item.name} products`} />;
            return (
              <div className="service-box-items des-portfolio-panel" key={item.slug}>
                <div className="content">
                  <div className="icon-area">
                    <div className="icon">
                      <img src="/images/home/icon-growth-white.svg" alt="" />
                    </div>
                    <h3 className="number">{`0${i + 1}`}</h3>
                  </div>
                  <h3 className="title">
                    <Link href={href}>{item.name}</Link>
                  </h3>
                  <p>{item.text}</p>
                  <div className="list-items">
                    {item.points.map((point) => (
                      <span key={point}>
                        <img src="/images/home/icon-check.svg" alt="" />
                        {point}
                      </span>
                    ))}
                  </div>
                  <ThemeButton href={href}>View Products</ThemeButton>
                </div>
                <div className="thumb">
                  {picture}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
