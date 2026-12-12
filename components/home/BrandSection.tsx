import { partnerBanner } from '@/lib/home-content';
import { pictureSize } from '@/lib/picture-size';

export default function BrandSection() {
  // repeated so the slider can loop without a gap
  const logos = [1, 2, 3, 4].flatMap(() => partnerBanner.logos);
  return (
    <div className="brand-section pt-0 fix" id="partners">
      <div className="brand-top text-center">
        <p>{partnerBanner.text}</p>
      </div>
      <div className="container">
        <div className="swiper brand-slider">
          <div className="swiper-wrapper">
            {logos.map((logo, i) => (
              <div className="swiper-slide" key={i}>
                <div className="brand-image">
                  <img src={`/images/home/${logo.image}.webp`} {...pictureSize(`/images/home/${logo.image}.webp`)} alt={logo.name} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
