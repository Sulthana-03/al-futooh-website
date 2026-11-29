import PartnerLogos from '@/components/ui/PartnerLogos';
import SectionHead from '@/components/ui/SectionHead';
import type { Lang } from '@/lib/i18n';

export default function Partners({ lang }: { lang: Lang }) {
  return (
    <section className="section section--tight" id="partners">
      <div className="wrap">
        <SectionHead lang={lang} eyebrow="Our partners" title="Working with the best" link={{ href: '/partners', label: 'All partners' }} />
        <PartnerLogos lang={lang} />
      </div>
    </section>
  );
}
