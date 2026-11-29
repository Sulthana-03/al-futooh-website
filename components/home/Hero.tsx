'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Ticker from './Ticker';
import Icon from '@/components/ui/Icon';
import { slides } from '@/lib/content';
import { getT, localize, type Lang } from '@/lib/i18n';

/** Big home banner. Slides change by themselves until the visitor picks one. */
export default function Hero({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const [index, setIndex] = useState(0);
  const [automatic, setAutomatic] = useState(true);
  // the other slides' photos wait until the page has loaded, so the first one arrives sooner
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const done = () => setLoaded(true);
    if (document.readyState === 'complete') done();
    else window.addEventListener('load', done, { once: true });
    return () => window.removeEventListener('load', done);
  }, []);

  useEffect(() => {
    if (!automatic || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      // wait while the visitor is reading or about to click
      const busy = [...(ref.current?.querySelectorAll('.is-active .hero__copy, .hero__controls') ?? [])].some((el) => el.matches(':hover, :focus-within'));
      if (!busy) setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [automatic]);

  const show = (next: number) => {
    setAutomatic(false);
    setIndex((next + slides.length) % slides.length);
  };

  return (
    <section className="hero" ref={ref} aria-roledescription="carousel" aria-label={t('Highlights')}>
      {slides.map((slide, i) => {
        const Title = i === 0 ? 'h1' : 'h2';
        return (
          <div key={slide.image} className={`hero__slide${i === index ? ' is-active' : ''}`} inert={i !== index}>
            <div className="hero__media">
              {(i === 0 || i === index || loaded) && (
                <Image
                  src={`/images/${slide.image}.webp`}
                  alt={t(slide.alt)}
                  fill
                  sizes="100vw"
                  loading="eager"
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  style={{ objectPosition: slide.focus }}
                />
              )}
            </div>
            <div className="wrap hero__content">
              <div className="hero__copy">
                <div className="hero__lead">
                  <p className="hero__kicker">{t(slide.kicker)}</p>
                  <Title className="hero__title">{t(slide.title)}</Title>
                  <p className="hero__text">{t(slide.text)}</p>
                </div>
                <div className="hero__actions">
                  <Link className="btn btn--solid" href={localize(lang, slide.cta.href)}>
                    {t(slide.cta.label)} <Icon name="arrow" />
                  </Link>
                  <Link className="btn btn--outline" href={localize(lang, '/contact#enquiry')}>
                    {t('Send an enquiry')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="hero__controls">
        <button type="button" data-hero="prev" aria-label={t('Previous slide')} onClick={() => show(index - 1)}>
          <Icon name="left" />
        </button>
        {slides.map((slide, i) => (
          <button key={slide.image} type="button" data-slide={i} className={`hero__dot${i === index ? ' is-active' : ''}`} aria-label={t(`Show slide ${i + 1}`)} onClick={() => show(i)} />
        ))}
        <button type="button" data-hero="next" aria-label={t('Next slide')} onClick={() => show(index + 1)}>
          <Icon name="right" />
        </button>
      </div>

      <Ticker lang={lang} />
    </section>
  );
}
