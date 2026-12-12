import Link from 'next/link';
import { Fa, SubTitle, ThemeButton, wow } from './parts';
import { divisions } from '@/lib/home-content';
import { pictureSize } from '@/lib/picture-size';

export default function SubsidiarySection() {
  // listed twice so the slider can loop without a gap
  const slides = [...divisions.items, ...divisions.items];
  return (
    <section className="service-section-5 section-padding section-bg fix" id="subsidiaries">
      <div className="container">
        <div className="section-title-area">
          <div className="section-title">
            <SubTitle light className="sub-title text-white justify-content-center justify-content-xl-start">
              {divisions.eyebrow}
            </SubTitle>
            <h2 className="text-white split-title">
              {divisions.title[0]} <br /> {divisions.title[1]}
            </h2>
          </div>
          <div className="right-content wow fadeInUp" {...wow('.3s')}>
            <p>{divisions.text}</p>
            <ThemeButton href="/subsidiaries">{divisions.button}</ThemeButton>
          </div>
        </div>
      </div>
      <div className="swiper service-slider-5">
        <div className="swiper-wrapper">
          {slides.map((d, i) => {
            const href = `/subsidiaries#${d.slug}`;
            const picture = <img src={`/images/home/sub-${d.slug}.webp`} {...pictureSize(`/images/home/sub-${d.slug}.webp`)} fetchPriority="low" alt={d.name} />;
            return (
              <div className="swiper-slide" key={i}>
                <div className="service-box-items-5">
                  <Link href={href} className="arrow-icon" aria-label={d.name}>
                    <Fa className="fa-regular fa-arrow-up-right" name="up-right" />
                  </Link>
                  <div className="content">
                    <div className="icon">
                      <img src="/images/home/icon-deal.svg" width={72} height={80} alt="" />
                    </div>
                    <h3>
                      <Link href={href}>{d.name}</Link>
                    </h3>
                    <p>{d.text}</p>
                  </div>
                  <div className="thumb">
                    {picture}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
