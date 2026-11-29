import Icon from '@/components/ui/Icon';
import { highlights } from '@/lib/content';
import { getT, type Lang } from '@/lib/i18n';

/** Moving buttons along the bottom of the banner. Two identical groups make the loop seamless. */
export default function Ticker({ lang }: { lang: Lang }) {
  const t = getT(lang);
  // listed twice per group so very wide screens never show a gap
  const items = [...highlights, ...highlights];

  return (
    <div className="ticker">
      <div className="ticker__track">
        {[0, 1].map((group) => (
          <ul key={group} className="ticker__group" aria-hidden={group === 1}>
            {items.map((h, i) => (
              <li key={`${h.label}-${i}`} aria-hidden={i >= highlights.length}>
                <Icon name={h.icon} /> <span>{t(h.label)}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
