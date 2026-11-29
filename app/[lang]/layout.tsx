import type { Viewport } from 'next';
import { Cairo, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';

import BackToTop from '@/components/layout/BackToTop';
import { RecordEarlyTaps, ReplayEarlyTaps } from '@/components/layout/EarlyTaps';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import NavProgress from '@/components/layout/NavProgress';
import Preloader from '@/components/layout/Preloader';
import PromoStrip from '@/components/layout/PromoStrip';
import RevealOnScroll from '@/components/layout/RevealOnScroll';
import { getT, languages } from '@/lib/i18n';
import { asLang } from '@/lib/pages';

import '@/styles/base.css';
import '@/styles/header.css';
import '@/styles/components.css';
import '@/styles/sections.css';
import '@/styles/footer.css';
import '@/styles/preloader.css';
import '@/styles/motion.css';
import '@/styles/touch.css';
import '@/styles/rtl.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-jakarta' });
const cairo = Cairo({ subsets: ['arabic', 'latin'], display: 'swap', variable: '--font-cairo', preload: false });

export const viewport: Viewport = { themeColor: '#0d7a3e' };

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const t = getT(lang);

  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className={`${jakarta.variable} ${cairo.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <RecordEarlyTaps />
        <Preloader />
        <NavProgress />
        <a className="skip" href="#main">
          {t('Skip to content')}
        </a>
        <Header lang={lang} />
        <PromoStrip lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <BackToTop label={t('Back to top')} />
        <RevealOnScroll />
        <ReplayEarlyTaps />
      </body>
    </html>
  );
}
