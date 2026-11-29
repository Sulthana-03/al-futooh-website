import { getT, type Lang } from '@/lib/i18n';

/** Castrol / Varta strip shown full width under the navbar (desktop + mobile artwork). */
export default function PromoStrip({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <div className="strip" role="img" aria-label={t('Castrol: it’s more than just oil, it’s liquid engineering. Varta.')} translate="no">
        <svg className="strip__svg strip__d" viewBox="0 0 1560 71" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs><linearGradient id="g1560" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2fae67"/><stop offset=".12" stopColor="#009a42"/><stop offset=".55" stopColor="#008d35"/><stop offset=".9" stopColor="#007a2c"/><stop offset="1" stopColor="#006b26"/></linearGradient><linearGradient id="r1560" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff5068"/><stop offset=".1" stopColor="#ff0a28"/><stop offset=".7" stopColor="#ff001b"/><stop offset=".9" stopColor="#e30019"/><stop offset="1" stopColor="#b8001a"/></linearGradient><linearGradient id="h1560" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#fff" stopOpacity=".7"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient></defs>
          <rect width="1560" height="71" fill="#fff"/><rect width="1560" height="1.5" fill="#c9cfcb"/>
          <path d="M0,1.5 H268 C263,22 256,50 250,71 H0 Z" fill="url(#r1560)"/><path d="M0,3 H266 " stroke="url(#h1560)" strokeWidth="1.6" fill="none"/>
          <path d="M289,1.5 H1560 V71 H287 C272,71 267,62 271,50 C276,34 282,12 289,1.5 Z" fill="url(#g1560)"/><path d="M292,3.2 H1560" stroke="url(#h1560)" strokeWidth="1.6" fill="none"/>
          <image href="/images/brand/strip-castrol.webp" x="296" y="14" width="144" height="43"/>
          <text x="448" y="46" fill="#fff" fontFamily="Arial Narrow,Helvetica Neue,Arial,sans-serif" fontWeight="700" fontSize="23" textLength="382" lengthAdjust="spacingAndGlyphs">IT’S MORE THAN JUST OIL. IT’S LIQUID ENGINEERING.</text>
          <image href="/images/brand/strip-varta.webp" x="1305" y="16" width="200" height="40"/>
        </svg>
        <svg className="strip__svg strip__m" viewBox="0 0 640 71" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs><linearGradient id="g640" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2fae67"/><stop offset=".12" stopColor="#009a42"/><stop offset=".55" stopColor="#008d35"/><stop offset=".9" stopColor="#007a2c"/><stop offset="1" stopColor="#006b26"/></linearGradient><linearGradient id="r640" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff5068"/><stop offset=".1" stopColor="#ff0a28"/><stop offset=".7" stopColor="#ff001b"/><stop offset=".9" stopColor="#e30019"/><stop offset="1" stopColor="#b8001a"/></linearGradient><linearGradient id="h640" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#fff" stopOpacity=".7"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient></defs>
          <rect width="640" height="71" fill="#fff"/><rect width="640" height="1.5" fill="#c9cfcb"/>
          <path d="M0,1.5 H150 C145,22 138,50 132,71 H0 Z" fill="url(#r640)"/><path d="M0,3 H148 " stroke="url(#h640)" strokeWidth="1.6" fill="none"/>
          <path d="M171,1.5 H640 V71 H169 C154,71 149,62 153,50 C158,34 164,12 171,1.5 Z" fill="url(#g640)"/><path d="M174,3.2 H640" stroke="url(#h640)" strokeWidth="1.6" fill="none"/>
          <image href="/images/brand/strip-castrol.webp" x="178" y="14" width="144" height="43"/>
          <image href="/images/brand/strip-varta.webp" x="395" y="16" width="200" height="40"/>
        </svg>
    </div>
  );
}
