import type { Metadata } from 'next';

import BrandCards from '@/components/ui/BrandCards';
import EnquiryCta from '@/components/ui/EnquiryCta';
import PageBanner from '@/components/ui/PageBanner';
import { pageMetadata } from '@/lib/pages';

export const metadata: Metadata = pageMetadata('Products', 'Castrol engine oils and lubricants, Varta batteries, Nova filters and Firestone tyres, supplied in Kuwait by Al Futooh International Group.', '/products');

export default function ProductsPage() {
  return (
    <>
      <PageBanner title="Products" image="hero/parts" />
      <section className="section">
        <div className="wrap">
          <h2 className="sr-only">Our brands</h2>
          <BrandCards />
        </div>
      </section>
      <EnquiryCta />
    </>
  );
}
