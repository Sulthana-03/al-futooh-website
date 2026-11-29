import BrandCards from '@/components/ui/BrandCards';
import SectionHead from '@/components/ui/SectionHead';
import type { Lang } from '@/lib/i18n';

export default function Brands({ lang }: { lang: Lang }) {
  return (
    <section className="section section--alt" id="brands">
      <div className="wrap">
        <SectionHead lang={lang} eyebrow="Our brands" title="Brands drivers rely on" link={{ href: '/products', label: 'All products' }} />
        <BrandCards lang={lang} />
      </div>
    </section>
  );
}
