import Icon from '@/components/ui/Icon';
import SmartLink from '@/components/ui/SmartLink';
import { quickLinks } from '@/lib/content';
import { getT, type Lang } from '@/lib/i18n';

export default function QuickLinks({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <section className="quick" id="quick" aria-label={t('Quick actions')}>
      <div className="wrap quick__grid">
        {quickLinks.map((q) => (
          <SmartLink key={q.title} lang={lang} href={q.href}>
            <span className="badge">
              <Icon name={q.icon} />
            </span>
            <span>
              <b>{t(q.title)}</b>
              <small>{q.icon === 'phone' ? <bdi dir="ltr">{q.sub}</bdi> : t(q.sub)}</small>
            </span>
          </SmartLink>
        ))}
      </div>
    </section>
  );
}
