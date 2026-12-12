import Link from 'next/link';
import { SubTitle, ThemeButton, wow } from './parts';
import { products } from '@/lib/home-content';
import { pictureSize } from '@/lib/picture-size';

/** The four brand cards, which stack on top of each other while scrolling (HomeScripts). */
export default function ProductSection() {
  return (
    <section className="product-section section-padding section-bg fix" id="products">
      <div className="container">
        <div className="section-title-area">
          <div className="section-title">
            <SubTitle className="sub-title">{products.eyebrow}</SubTitle>
            <h2 className="split-title">
              {products.title[0]} <br /> {products.title[1]}
            </h2>
          </div>
          <div className="client-area wow fadeInUp" {...wow('.2s')}>
            <div className="image">
              <img src="/images/home/thumbs-up.webp" width={57} height={54} alt="" />
            </div>
            <p>{products.customers}</p>
          </div>
        </div>
        <div className="product-box-area product-wrap">
          {products.brands.map((brand, i) => {
            const href = `/products/${brand.slug}`;
            const picture = <img src={`/images/brands/${brand.slug}.webp`} {...pictureSize(`/images/brands/${brand.slug}.webp`)} fetchPriority="low" alt={`${brand.name} products`} />;
            return (
              <div className="product-box-items product-panel" key={brand.slug}>
                <div className="content">
                  <div className="icon-area">
                    <div className="icon">
                      <img src="/images/home/icon-growth-white.svg" width={80} height={80} alt="" />
                    </div>
                    <span className="number" aria-hidden="true">{`0${i + 1}`}</span>
                  </div>
                  <h3 className="title">
                    <Link href={href}>{brand.name}</Link>
                  </h3>
                  <p>{brand.text}</p>
                  <div className="list-items">
                    {brand.points.map((point) => (
                      <span key={point}>
                        <img src="/images/home/icon-check.svg" width={18} height={18} alt="" />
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
