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

type Props = { params: Promise<{ slug: string; product: string }> };

export function generateStaticParams() {
  return brands.flatMap((b) => catalogue[b.slug].map((p) => ({ slug: b.slug, product: p.slug })));
}

async function find(params: Props['params']) {
  const { slug, product } = await params;
  const brand = brands.find((b) => b.slug === slug) ?? notFound();
  const item = catalogue[brand.slug].find((p) => p.slug === product) ?? notFound();
  return { brand, item, path: `/products/${brand.slug}/${item.slug}` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { item, path } = await find(params);
  return pageMetadata(item.name, `${item.short} Supplied in Kuwait by Al Futooh International Group.`, path);
}

/** One product: its types to choose from, or the product itself if it has none. */
export default async function ProductPage({ params }: Props) {
  const { brand, item, path } = await find(params);

  return (
    <>
      <PageBanner
        title={item.name}
        image={item.banner ?? brand.banner}
        parents={[
          { label: 'Products', href: '/products' },
          { label: brand.name, href: `/products/${brand.slug}` },
        ]}
      />
      <section className="section">
        {item.types ? (
          <div className="wrap">
            <h2 className="list-title">Choose a type</h2>
            <p className="list-intro">{item.short}</p>
            <ProductCards
              cards={item.types.map((t) => ({
                href: `${path}/${t.slug}`,
                name: `${item.name} ${t.name}`,
                tag: t.kind,
                image: productImage(brand.slug, item.slug, t.slug),
                more: 'View product',
              }))}
            />
          </div>
        ) : (
          <div className="wrap rows">
            <SplitRow
              variant="contain"
              eager
              image={{ src: productImage(brand.slug, item.slug), width: 800, height: 679, alt: item.name }}
              title={item.name}
              paragraphs={[item.short, ...(item.kind ? [`Type: ${item.kind}`] : []), ...(item.features ? ['Key features:'] : [])]}
              points={item.features}
            >
              <Link className="btn btn--solid" href="/contact#enquiry">
                Enquire about this product <Icon name="arrow" />
              </Link>
            </SplitRow>
          </div>
        )}
      </section>
      <EnquiryCta />
    </>
  );
}
