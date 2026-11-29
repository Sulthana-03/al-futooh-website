import type { Metadata } from 'next';

import About from '@/components/home/About';
import Brands from '@/components/home/Brands';
import DubaiBand from '@/components/home/DubaiBand';
import Hero from '@/components/home/Hero';
import Markets from '@/components/home/Markets';
import News from '@/components/home/News';
import Partners from '@/components/home/Partners';
import QuickLinks from '@/components/home/QuickLinks';
import Subsidiaries from '@/components/home/Subsidiaries';
import WhyUs from '@/components/home/WhyUs';
import EnquiryCta from '@/components/ui/EnquiryCta';
import { asLang, pageMetadata, type PageProps } from '@/lib/pages';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = asLang((await params).lang);
  return pageMetadata(lang, '', 'Licensed Castrol distributor in Kuwait since 2001, with Varta batteries, Nova filters and Firestone tyres.');
}

export default async function HomePage({ params }: PageProps) {
  const lang = asLang((await params).lang);
  return (
    <>
      <Hero lang={lang} />
      <QuickLinks lang={lang} />
      <About lang={lang} />
      <Brands lang={lang} />
      <WhyUs lang={lang} />
      <Subsidiaries lang={lang} />
      <Markets lang={lang} />
      <DubaiBand lang={lang} />
      <News lang={lang} />
      <Partners lang={lang} />
      <EnquiryCta lang={lang} />
    </>
  );
}
