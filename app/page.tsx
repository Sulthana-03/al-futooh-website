import type { Metadata } from 'next';

import AboutSection from '@/components/home/AboutSection';
import BrandSection from '@/components/home/BrandSection';
import CounterSection from '@/components/home/CounterSection';
import HeroSection from '@/components/home/HeroSection';
import HomeScripts from '@/components/home/HomeScripts';
import NewsSection from '@/components/home/NewsSection';
import ServiceSection from '@/components/home/ServiceSection';
import SubsidiarySection from '@/components/home/SubsidiarySection';
import VideoSection from '@/components/home/VideoSection';
import { pageMetadata } from '@/lib/pages';

export const metadata: Metadata = pageMetadata('', 'Al Futooh International Group is a licensed Castrol distributor in Kuwait since 2001, supplying Varta batteries, Nova filters and Firestone tyres.', '/');

/** The client-approved home page, section for section. */
export default function HomePage() {
  return (
    <div className="ref ref-page body-bg-1">
      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <CounterSection />
      <VideoSection />
      <SubsidiarySection />
      <NewsSection />
      <BrandSection />
      <HomeScripts />
    </div>
  );
}
