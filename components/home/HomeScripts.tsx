'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Swiper from 'swiper';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import { afterLoadingScreen } from '@/components/layout/Preloader';
import 'swiper/css';
import 'swiper/css/effect-fade';

/**
 * Everything that moves on the home page, with the same libraries and settings as the approved design
 * (its main.js): sliders, smooth scrolling, title animations, stacking cards, counters and the video window.
 */
export default function HomeScripts() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);
    gsap.config({ nullTargetWarn: false });
    const one = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
    const modules = [Autoplay, EffectFade, Navigation];
    const cleanups: (() => void)[] = [];

    /* ---------- sliders ---------- */
    const sliders = [
      new Swiper(one('.service-slider-5'), {
        modules,
        spaceBetween: 30,
        speed: 1500,
        loop: true,
        autoplay: { delay: 1500, disableOnInteraction: false },
        slidesPerView: 1,
        breakpoints: { 575: { slidesPerView: 1.5 }, 767: { slidesPerView: 1.6 }, 991: { slidesPerView: 2 }, 1199: { slidesPerView: 3 } },
      }),
      new Swiper(one('.brand-slider'), {
        modules,
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        autoplay: { delay: 2000, disableOnInteraction: false },
        slidesPerView: 1,
        breakpoints: { 575: { slidesPerView: 3 }, 767: { slidesPerView: 4 }, 991: { slidesPerView: 5 }, 1199: { slidesPerView: 6 } },
      }),
    ];
    cleanups.push(() => sliders.forEach((s) => s.destroy(true, true)));

    // the banner waits until the loading screen has gone, so visitors see its animation from the start
    cleanups.push(
      afterLoadingScreen(() => {
        const banner = new Swiper(one('.banner-active'), {
          modules,
          speed: 3000,
          loop: true,
          slidesPerView: 1,
          effect: 'fade',
          autoplay: { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: false },
          navigation: { nextEl: '.array-prev', prevEl: '.array-next' },
        });
        sliders.push(banner);
      }),
    );

    /* ---------- same headline height on every slide, so the button never moves; the same for the
       "Our Products" descriptions, so pills and "View Products" sit at the same place on every card ---------- */
    const groups = ['.hero-content :is(h1, h2)', '.service-box-items .content > p'].map((selector) => [...document.querySelectorAll<HTMLElement>(selector)]);
    const level = () =>
      groups.forEach((group) => {
        group.forEach((element) => (element.style.minHeight = ''));
        const tallest = Math.max(...group.map((element) => element.offsetHeight));
        group.forEach((element) => (element.style.minHeight = `${tallest}px`));
      });
    level();
    document.fonts.ready.then(level);
    window.addEventListener('resize', level);
    cleanups.push(() => window.removeEventListener('resize', level));

    /* ---------- smooth scrolling ---------- */
    let smoother: ScrollSmoother | undefined;
    {
      document.documentElement.classList.add('is-smooth');
      smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 2, effects: true, smoothTouch: 0.1, normalizeScroll: false, ignoreMobileResize: true });
      // arriving with a section in the address, such as /#news
      const section = window.location.hash && document.getElementById(window.location.hash.slice(1));
      if (section) smoother.scrollTo(section, false, 'top 110px');
    }
    cleanups.push(() => {
      smoother?.kill();
      document.documentElement.classList.remove('is-smooth');
    });

    /* ---------- titles and stacking cards ---------- */
    const context = gsap.context(() => {
      document.querySelectorAll('.split-title').forEach((title) => {
        const parts = SplitText.create(title, { type: 'words,chars' }).chars;
        parts.forEach((p) => p.classList.add('char'));
        gsap.to(parts, { scrollTrigger: { trigger: title, start: 'top 90%', toggleActions: 'play none none none' }, duration: 0.8, clipPath: 'inset(0% 0% -15% 0%)', x: 0, opacity: 1, ease: 'power4.out', stagger: 0.03 });
      });

      const media = gsap.matchMedia();
      media.add('(min-width: 1200px)', () => {
        document.querySelectorAll('.tz-sub-tilte').forEach((el) => {
          const parts = SplitText.create(el, { type: 'lines,words,chars', linesClass: 'split-line' }).chars;
          gsap.set(parts, { opacity: 0, x: 7 });
          gsap.to(parts, { scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 60%', scrub: 1 }, x: 0, opacity: 1, duration: 0.7, stagger: 0.2 });
        });
      });
      media.add('(min-width: 1199px)', () => {
        const wrap = one('.des-portfolio-wrap');
        const panels = gsap.utils.toArray<HTMLElement>('.des-portfolio-panel');
        gsap.set(panels, { scale: 1 });
        panels.forEach((panel, i) => {
          gsap.to(panel, {
            scale: i === panels.length - 1 ? 1 : 0.8,
            ease: 'none',
            scrollTrigger: { trigger: panel, start: 'top 14%', end: 'bottom 80%', scrub: true, pin: true, pinSpacing: false, endTrigger: wrap },
          });
        });
      });
    });
    cleanups.push(() => context.revert());

    // positions depend on picture and font sizes, so measure again once those have arrived
    let alive = true;
    const pictures = [...document.querySelectorAll<HTMLImageElement>('.ref-page img')];
    Promise.all([document.fonts.ready, ...pictures.map((img) => img.decode().catch(() => {}))]).then(() => alive && ScrollTrigger.refresh());
    // pictures further down load later and move what is below them
    let again = 0;
    const onPicture = () => {
      window.clearTimeout(again);
      again = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    const page = one('.ref-page');
    page.addEventListener('load', onPicture, true);
    cleanups.push(() => {
      alive = false;
      window.clearTimeout(again);
      page.removeEventListener('load', onPicture, true);
    });

    /* ---------- counters ---------- */
    const frames: number[] = [];
    const counting = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        counting.unobserve(target);
        const end = Number((target as HTMLElement).dataset.end);
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 4000, 1);
          target.textContent = String(Math.round(end * p));
          if (p < 1) frames.push(requestAnimationFrame(tick));
        };
        frames.push(requestAnimationFrame(tick));
      });
    });
    document.querySelectorAll<HTMLElement>('.count').forEach((el) => {
      el.dataset.end ||= el.textContent ?? '0';
      counting.observe(el);
    });
    cleanups.push(() => {
      counting.disconnect();
      frames.forEach(cancelAnimationFrame);
    });

    /* ---------- video window ---------- */
    const dialog = one<HTMLDialogElement>('.video-dialog');
    const screen = dialog.querySelector('div')!;
    const play = one<HTMLAnchorElement>('.video-popup');
    const open = (e: Event) => {
      e.preventDefault();
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${play.dataset.video}?autoplay=1&rel=0`;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture';
      frame.allowFullscreen = true;
      frame.title = dialog.getAttribute('aria-label') ?? '';
      screen.replaceChildren(frame);
      dialog.showModal();
    };
    const closed = () => screen.replaceChildren();
    const outside = (e: Event) => (e.target === dialog || (e.target as Element).closest('button')) && dialog.close();
    play.addEventListener('click', open);
    dialog.addEventListener('close', closed);
    dialog.addEventListener('click', outside);
    cleanups.push(() => {
      play.removeEventListener('click', open);
      dialog.removeEventListener('close', closed);
      dialog.removeEventListener('click', outside);
    });

    return () => cleanups.reverse().forEach((fn) => fn());
  }, []);

  return null;
}
