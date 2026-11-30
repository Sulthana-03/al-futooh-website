import type { Metadata } from 'next';

import EnquiryCta from '@/components/ui/EnquiryCta';
import PageBanner from '@/components/ui/PageBanner';
import PartnerLogos from '@/components/ui/PartnerLogos';
import { pageMetadata } from '@/lib/pages';

export const metadata: Metadata = pageMetadata('Our Partners', 'The brands we work with, including Castrol, Varta, BP, Bridgestone, Veedol, Firestone and Nova.', '/partners');

export default function PartnersPage() {
  return (
    <>
      <PageBanner title="Our Partners" image="about/workshop" />
      <section className="section">
        <div className="wrap">
          <p className="lead lead--center">Together with trusted partners, we build strong relationships and deliver lasting value.</p>
          <PartnerLogos />
        </div>
      </section>
      <EnquiryCta />
    </>
  );
}
