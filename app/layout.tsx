import type { Metadata, Viewport } from 'next';
import { DM_Sans, Mona_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';

import BackToTop from '@/components/layout/BackToTop';
import { RecordEarlyTaps, ReplayEarlyTaps } from '@/components/layout/EarlyTaps';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import MouseCursor from '@/components/layout/MouseCursor';
import NavProgress from '@/components/layout/NavProgress';
import Preloader from '@/components/layout/Preloader';
import PromoStrip from '@/components/layout/PromoStrip';
import RevealOnScroll from '@/components/layout/RevealOnScroll';
import RevealWow from '@/components/layout/RevealWow';
import { site } from '@/lib/content';
import { organization } from '@/lib/pages';

import '@/styles/base.css';
import '@/styles/header.css';
import '@/styles/drawer.css';
import '@/styles/components.css';
import '@/styles/sections.css';
import '@/styles/reference.css';
import '@/styles/reference-fit.css';
import '@/styles/motion.css';
import '@/styles/touch.css';
import '@/styles/text.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-jakarta' });
// typefaces of the approved home page and footer
const dm = DM_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-dm', axes: ['opsz'] });
const mona = Mona_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-mona' });

export const viewport: Viewport = { themeColor: '#0d7a3e' };

export const metadata: Metadata = { metadataBase: new URL(site.url), applicationName: site.name };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${dm.variable} ${mona.variable}`} data-scroll-behavior="smooth">
      <body>
        <RecordEarlyTaps />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <div className="ref ref-chrome">
          <Preloader />
          <BackToTop label="Back to top" />
          <MouseCursor />
        </div>
        <NavProgress />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {/* the home page scrolls these smoothly (components/home/HomeScripts.tsx) */}
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <PromoStrip />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </div>
        <RevealOnScroll />
        <RevealWow />
        <ReplayEarlyTaps />
      </body>
    </html>
  );
}
