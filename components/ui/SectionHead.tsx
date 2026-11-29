import Icon from './Icon';
import SmartLink from './SmartLink';
import { getT, type Lang } from '@/lib/i18n';

type Props = { lang: Lang; eyebrow: string; title: string; link?: { href: string; label: string } };

export default function SectionHead({ lang, eyebrow, title, link }: Props) {
  const t = getT(lang);
  return (
    <div className="head">
      <div>
        <p className="eyebrow">{t(eyebrow)}</p>
        <h2>{t(title)}</h2>
      </div>
      {link && (
        <SmartLink lang={lang} className="btn btn--ghost" href={link.href}>
          {t(link.label)} <Icon name="arrow" />
        </SmartLink>
      )}
    </div>
  );
}
