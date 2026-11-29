/** Two languages: English at "/", Arabic under "/ar". */
import { ar } from './ar';

export type Lang = 'en' | 'ar';
export const languages: Lang[] = ['en', 'ar'];

/** Phrases assembled from two parts, for example "Enquire about Nova". */
const patterns: [RegExp, (part: string) => string][] = [
  [/^Open (.+) menu$/, (name) => `فتح قائمة ${name}`],
  [/^Show slide (\d)$/, (n) => `عرض الشريحة ${n}`],
  [/^Enquire about (.+)$/, (name) => `استفسر عن ${name}`],
  [/^(.+) products$/, (name) => `منتجات ${name}`],
];

const toArabic = (text: string): string => {
  if (text in ar) return ar[text];
  for (const [pattern, build] of patterns) {
    const match = text.match(pattern);
    if (match) return build(toArabic(match[1]));
  }
  if (process.env.NODE_ENV !== 'production' && /[A-Za-z]/.test(text) && !text.includes('@')) {
    console.warn(`Missing Arabic text (add to lib/ar.ts): ${text}`);
  }
  return text;
};

/** Returns a translate function: t('About Us'). */
export const getT = (lang: Lang) => (text: string) => (lang === 'ar' ? toArabic(text) : text);

/** Adds the "/ar" prefix to internal links on Arabic pages. */
export const localize = (lang: Lang, href: string) => {
  if (lang === 'en' || !href.startsWith('/')) return href;
  if (href === '/') return '/ar';
  return href.startsWith('/#') ? `/ar${href.slice(1)}` : `/ar${href}`;
};

/** The current address without its language prefix: "/ar/contact" → "/contact". */
export const stripLang = (pathname: string) => pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';
