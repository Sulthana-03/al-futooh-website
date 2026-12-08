import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import EnquiryCta from '@/components/ui/EnquiryCta';
import Icon from '@/components/ui/Icon';
import PageBanner from '@/components/ui/PageBanner';
import SplitRow from '@/components/ui/SplitRow';
import { brands } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';
import { catalogue, productImage } from '@/lib/products';

type Props = { params: Promise<{ slug: string; product: string; type: string }> };

export function generateStaticParams() {
  return brands.flatMap((b) => catalogue[b.slug].flatMap((p) => (p.types ?? []).map((t) => ({ slug: b.slug, product: p.slug, type: t.slug }))));
}

/** Only the types listed in the catalogue exist; any other address is "page not found". */
async function find(params: Props['params']) {
  const { slug, product, type } = await params;
  const brand = brands.find((b) => b.slug === slug) ?? notFound();
  const item = catalogue[brand.slug].find((p) => p.slug === product) ?? notFound();
  const variant = item.types?.find((t) => t.slug === type) ?? notFound();
  return { brand, item, variant, name: `${item.name} ${variant.name}`, path: `/products/${brand.slug}/${item.slug}/${variant.slug}` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, item, path } = await find(params);
  return pageMetadata(name, `${name}. ${item.short} Supplied in Kuwait by Al Futooh International Group.`, path);
}

/** One type of a product, with its specifications. */
export default async function TypePage({ params }: Props) {
  const { brand, item, variant, name } = await find(params);

  return (
    <>
      <PageBanner
        title={variant.name}
        image={item.banner ?? brand.banner}
        parents={[
          { label: 'Products', href: '/products' },
          { label: brand.name, href: `/products/${brand.slug}` },
          { label: item.name, href: `/products/${brand.slug}/${item.slug}` },
        ]}
      />
      <section className="section">
        <div className="wrap rows">
          <SplitRow
            variant="contain"
            eager
            image={{ src: productImage(brand.slug, item.slug, variant.slug), width: 800, height: 679, alt: name }}
            title={name}
            paragraphs={[item.short, ...(variant.kind ? [`Type: ${variant.kind}`] : []), ...(variant.specs ? ['Specifications and industry standards:'] : [])]}
            points={variant.specs}
          >
            <Link className="btn btn--solid" href="/contact#enquiry">
              Enquire about this product <Icon name="arrow" />
            </Link>
          </SplitRow>
        </div>
      </section>
      <EnquiryCta />
    </>
  );
}
