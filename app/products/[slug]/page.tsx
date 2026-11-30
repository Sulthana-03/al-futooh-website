import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import EnquiryCta from '@/components/ui/EnquiryCta';
import Icon from '@/components/ui/Icon';
import PageBanner from '@/components/ui/PageBanner';
import ProductCards from '@/components/ui/ProductCards';
import SplitRow from '@/components/ui/SplitRow';
import { brands } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';
import { catalogue, productImage } from '@/lib/products';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

const findBrand = (slug: string) => brands.find((b) => b.slug === slug) ?? notFound();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = findBrand(slug);
  return pageMetadata(brand.name, `${brand.short} Supplied in Kuwait by Al Futooh International Group.`, `/products/${brand.slug}`);
}

/** One brand: its products first, then a few words about the brand. */
export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const brand = findBrand(slug);

  return (
    <>
      <PageBanner title={brand.name} image={brand.banner} parents={[{ label: 'Products', href: '/products' }]} />
      <section className="section">
        <div className="wrap">
          <h2 className="list-title">{`${brand.name} products`}</h2>
          <ProductCards
            cards={catalogue[brand.slug].map((p) => ({
              href: `/products/${brand.slug}/${p.slug}`,
              name: p.name,
              text: p.short,
              image: productImage(brand.slug, p.slug),
              more: p.types ? `View ${p.types.length} types` : 'View product',
            }))}
          />
        </div>
      </section>
      <section className="section section--follow">
        <div className="wrap rows">
          <SplitRow
            variant="contain"
            image={{ src: `brands/${brand.slug}`, width: 615, height: 522, alt: `${brand.name} products` }}
            title={`${brand.name} ${brand.tag.toLowerCase()}`}
            paragraphs={brand.about}
            points={brand.points}
          >
            <Link className="btn btn--solid" href="/contact#enquiry">
              {`Enquire about ${brand.name}`} <Icon name="arrow" />
            </Link>
          </SplitRow>
        </div>
      </section>
      <EnquiryCta />
    </>
  );
}
