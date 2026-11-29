import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import EnquiryCta from '@/components/ui/EnquiryCta';
import Icon from '@/components/ui/Icon';
import PageBanner from '@/components/ui/PageBanner';
import SplitRow from '@/components/ui/SplitRow';
import { brands } from '@/lib/content';
import { getT, localize } from '@/lib/i18n';
import { asLang, pageMetadata } from '@/lib/pages';

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

const findBrand = (slug: string) => brands.find((b) => b.slug === slug) ?? notFound();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const brand = findBrand(slug);
  return pageMetadata(asLang(lang), brand.name, brand.short);
}

export default async function BrandPage({ params }: Props) {
  const { slug, ...rest } = await params;
  const lang = asLang(rest.lang);
  const t = getT(lang);
  const brand = findBrand(slug);

  return (
    <>
      <PageBanner lang={lang} title={brand.name} image={brand.banner} parents={[{ label: 'Products', href: '/products' }]} />
      <section className="section">
        <div className="wrap rows">
          <SplitRow
            variant="contain"
            eager
            image={{ src: `brands/${brand.slug}`, width: 615, height: 522, alt: t(`${brand.name} products`) }}
            title={t(`${brand.name} ${brand.tag.toLowerCase()}`)}
            paragraphs={brand.about.map(t)}
            points={brand.points.map(t)}
          >
            <Link className="btn btn--solid" href={localize(lang, '/contact#enquiry')}>
              {t(`Enquire about ${brand.name}`)} <Icon name="arrow" />
            </Link>
          </SplitRow>
        </div>
      </section>
      <EnquiryCta lang={lang} />
    </>
  );
}
