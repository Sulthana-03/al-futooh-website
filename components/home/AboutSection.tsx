import { SubTitle, wow } from './parts';
import { company } from '@/lib/home-content';

export default function AboutSection() {
  const technician = <img src="/images/home/technician.webp" fetchPriority="low" alt="ALFIG technician in a vehicle workshop" />;
  return (
    <section className="about-section section-padding fix" id="about">
      <div className="about-shape-1">
        <img src="/images/home/about-lines.webp" fetchPriority="low" alt="" />
      </div>
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-xl-4 col-lg-4 col-md-4 wow fadeInUp" {...wow('.3s')}>
            <div className="about-left-thumb-style-1">
              <div className="client-img">
                <img src="/images/home/castrol-badge.webp" alt="Castrol" />
              </div>
              <div className="client-text">
                <img src="/images/home/client-shape.webp" alt="" />
                <p>{company.tagline}</p>
              </div>
            </div>
          </div>
          <div className="col-xl-8 col-lg-8 col-md-8">
            <div className="about-right-content-style-1">
              <div className="section-title mb-0 abouthome">
                <SubTitle className="sub-title">{company.eyebrow}</SubTitle>
                <h2 className="split-title">{company.title}</h2>
              </div>
              <p className="about-text wow fadeInUp" {...wow('.2s')}>
                {company.text}
              </p>
            </div>
          </div>
        </div>
        <div className="about-feature">
          <div className="shape-2 float-bob-y">
            <img src="/images/home/about-spark.webp" alt="" />
          </div>
          <div className="row g-4">
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" {...wow('.3s')}>
              <div className="about-feature-box-style-1">
                <div className="icon">
                  <img src="/images/home/icon-growth.svg" alt="" />
                </div>
                <div className="single-circle-bar">
                  <div className="content">
                    <p>
                      <b>{company.highlightsTitle}</b> {company.highlightsText}
                    </p>
                  </div>
                </div>
                <div className="counter-items wow fadeInUp" {...wow('.4s')}>
                  <h4>{company.brandsTitle}</h4>
                  <p className="text">
                    <b>{company.brandsText}</b>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" {...wow('.5s')}>
              <div className="about-feature-box-style-2">
                <div className="thumb">
                  {technician}
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" {...wow('.7s')}>
              <div className="about-feature-box-style-3">
                <h3>{company.promise}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
