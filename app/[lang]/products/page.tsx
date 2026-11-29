import type { Metadata } from 'next';

import BrandCards from '@/components/ui/BrandCards';
import EnquiryCta from '@/components/ui/EnquiryCta';
import PageBanner from '@/components/ui/PageBanner';
import { asLang, pageMetadata, type PageProps } from '@/lib/pages';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata(asLang((await params).lang), 'Products', 'Castrol lubricants, Varta batteries, Nova filters and Firestone tyres.');
}

export default async function ProductsPage({ params }: PageProps) {
  const lang = asLang((await params).lang);
  return (
    <>
      <PageBanner lang={lang} title="Products" image="hero/parts" />
      <section className="section">
        <div className="wrap">
          <BrandCards lang={lang} />
        </div>
      </section>
      <EnquiryCta lang={lang} />
    </>
  );
}
