import { Fa, ThemeButton } from './parts';
import { heroSlides, heroText, highlights } from '@/lib/home-content';

/** Fading banner (Swiper, started in HomeScripts) with the moving labels. */
export default function HeroSection() {
  return (
    <section className="hero-section-1 hero-1" aria-label="Highlights">
      <link rel="preload" as="image" href={`/images/home/${heroSlides[0].image}.webp`} />
      <div className="array-button">
        <button type="button" className="array-prev" aria-label="Previous slide">
          <Fa className="far fa-chevron-left" name="left" />
        </button>
        <button type="button" className="array-next" aria-label="Next slide">
          <Fa className="far fa-chevron-right" name="right" />
        </button>
      </div>
      <div className="swiper banner-active">
        <div className="swiper-wrapper">
          {heroSlides.map((slide, i) => {
            // one main heading per page
            const Title = i === 0 ? 'h1' : 'h2';
            return (
              <div className="swiper-slide" key={slide.image}>
                <div className="hero-height">
                  <div className="hero-bg bg-cover" style={{ backgroundImage: `url('/images/home/${slide.image}.webp')` }} />
                  <div className="container">
                    <div className="row">
                      <div className="col-lg-12">
                        <div className="hero-content">
                          <Title>{slide.title}</Title>
                          <p className="hero-text">{heroText}</p>
                        </div>
                        <div className="hero-button">
                          <ThemeButton href="/about">Find Out More</ThemeButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="marquee-section-2">
        <div className="marquee">
          {/* two identical groups, so the loop has no gap */}
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
              {highlights.map((h) => (
                <div className="marquee-icon" key={h.label}>
                  <span className="text">
                    {h.emoji}
                    {'\t'}
                    {h.label}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
