'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Swiper from 'swiper';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import { afterLoadingScreen } from '@/components/layout/Preloader';
import { arrivedByHistory, placeOnArrival } from '@/lib/traversal';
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

    // every visitor sees the same animations, whatever their device or browser asks for (such as "reduce motion")

    /* ---------- sliders ---------- */
    const sliders = [
      new Swiper(one('.service-slider-5'), {
        modules,
        spaceBetween: 30,
        speed: 1000,
        loop: true,
        autoplay: { delay: 1500, disableOnInteraction: false, pauseOnMouseEnter: true },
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
    const groups = ['.hero-content :is(h1, h2)', '.product-box-items .content > p'].map((selector) => [...document.querySelectorAll<HTMLElement>(selector)]);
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
    document.documentElement.classList.add('is-smooth');
    smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 0.6, effects: true, smoothTouch: 0.1, normalizeScroll: false, ignoreMobileResize: true });
    // arriving with a section in the address, such as /#news
    const section = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (section) smoother.scrollTo(section, false, 'top 110px');
    cleanups.push(() => {
      smoother?.kill();
      document.documentElement.classList.remove('is-smooth');
    });

    /* ---------- titles and stacking cards ---------- */
    // coming back with the Back/Forward button: the page was seen already, so its titles and numbers are shown as they
    // were left, not hidden again to play their entrance (that showed up as a blank flash before the place came back)
    const seen = arrivedByHistory();
    const context = gsap.context(() => {
      document.querySelectorAll(seen ? 'none' : '.split-title').forEach((title) => {
        const parts = SplitText.create(title, { type: 'words,chars' }).chars;
        parts.forEach((p) => p.classList.add('char'));
        gsap.to(parts, { scrollTrigger: { trigger: title, start: 'top 96%', toggleActions: 'play none none none' }, duration: 0.4, clipPath: 'inset(0% 0% -15% 0%)', x: 0, opacity: 1, ease: 'power4.out', stagger: 0.012 });
      });

      const media = gsap.matchMedia();
      media.add('(min-width: 1200px)', () => {
        document.querySelectorAll(seen ? 'none' : '.tz-sub-tilte').forEach((el) => {
          const parts = SplitText.create(el, { type: 'lines,words,chars', linesClass: 'split-line' }).chars;
          gsap.set(parts, { opacity: 0, x: 7 });
          // plays by itself as soon as the label appears, instead of following the scroll position
          gsap.to(parts, { scrollTrigger: { trigger: el, start: 'top 96%', toggleActions: 'play none none none' }, x: 0, opacity: 1, duration: 0.25, stagger: 0.012 });
        });
      });
      media.add('(min-width: 1199px)', () => {
        const wrap = one('.product-wrap');
        const panels = gsap.utils.toArray<HTMLElement>('.product-panel');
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

    /* ---------- room under the last product card ----------
       On a wide screen the last (green) product card stays pinned while scrolling and comes to rest a little lower
       than its place. How much lower depends on the height of the window. The section around the cards cuts off
       anything outside it, so on some windows the lower edge of the card was cut off. So the section is given
       that much extra room at the bottom (its colour is the same, so only the card shows more), and the figures
       below move up by the same amount, so the page is no longer than before. 30px of clear space always stays
       between the card and the figures. */
    const spaceCards = () => {
      const last = document.querySelector<HTMLElement>('.product-panel:last-child');
      const section = document.querySelector<HTMLElement>('.product-section');
      const figures = document.querySelector<HTMLElement>('.counter-section');
      if (!last || !section || !figures) return;
      section.style.removeProperty('padding-bottom');
      figures.style.removeProperty('padding-top');
      const pinned = window.matchMedia('(min-width: 1199px)').matches;
      const lower = pinned ? Math.max(0, last.offsetHeight - 0.66 * window.innerHeight) : 0;
      const room = parseFloat(getComputedStyle(section).paddingBottom) || 0;
      if (lower > room) section.style.setProperty('padding-bottom', `${lower}px`, 'important');
      figures.style.setProperty('padding-top', `${lower > room ? 30 : Math.max(0, 30 + lower - room)}px`, 'important');
    };
    spaceCards();
    ScrollTrigger.addEventListener('refreshInit', spaceCards);
    cleanups.push(() => {
      ScrollTrigger.removeEventListener('refreshInit', spaceCards);
      document.querySelector<HTMLElement>('.product-section')?.style.removeProperty('padding-bottom');
      document.querySelector<HTMLElement>('.counter-section')?.style.removeProperty('padding-top');
    });

    // positions depend on picture and font sizes, so measure again once those have arrived
    let alive = true;
    const pictures = [...document.querySelectorAll<HTMLImageElement>('.ref-page img')];
    const ready = Promise.all([document.fonts.ready, ...pictures.map((img) => img.decode().catch(() => {}))]).then(() => alive && ScrollTrigger.refresh());

    /* ---------- refreshing the page keeps the place ----------
       The browser puts the page back before these effects have set it up, so it could land somewhere else.
       So the place is noted when leaving, and set again after a refresh once everything is measured. */
    const remember = () => sessionStorage.setItem('home-scroll', String(Math.round(window.scrollY)));
    window.addEventListener('pagehide', remember);
    cleanups.push(() => window.removeEventListener('pagehide', remember));
    const visit = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const place = Number(sessionStorage.getItem('home-scroll'));
    sessionStorage.removeItem('home-scroll');
    // Back/Forward: the browser puts the page back before the home page has its final height, so it can land short.
    // The place it was left at (lib/traversal.ts) is set again here, once the page is built.
    const back = placeOnArrival();
    if (back > 0 || (visit?.type === 'reload' && place > 0)) {
      let touched = false; // never pull the page away from a visitor who has started scrolling
      const stop = () => (touched = true);
      const inputs = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const;
      inputs.forEach((type) => window.addEventListener(type, stop, { passive: true, once: true }));
      const loaded = new Promise((done) => (document.readyState === 'complete' ? done(null) : window.addEventListener('load', done, { once: true })));
      let later = 0;
      const restore = () => {
        if (!alive || touched) return;
        window.scrollTo({ top: back || place, behavior: 'instant' });
        smoother?.scrollTop(back || place);
      };
      if (back > 0) restore(); // at once: the page is already built, so there is no wrong place to be seen
      Promise.all([ready, loaded]).then(() => {
        restore();
        later = window.setTimeout(restore, 400);
      });
      cleanups.push(() => {
        window.clearTimeout(later);
        inputs.forEach((type) => window.removeEventListener(type, stop));
      });
    }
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
          const p = Math.min((now - start) / 1500, 1);
          target.textContent = String(Math.round(end * p));
          if (p < 1) frames.push(requestAnimationFrame(tick));
        };
        frames.push(requestAnimationFrame(tick));
      });
    });
    document.querySelectorAll<HTMLElement>(seen ? 'none' : '.count:not([data-fixed])').forEach((el) => {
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
