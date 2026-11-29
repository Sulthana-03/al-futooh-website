import Link from 'next/link';
import type { ReactNode } from 'react';
import { localize, type Lang } from '@/lib/i18n';

type Props = { lang: Lang; href: string; className?: string; children: ReactNode };

/** Internal pages use Next.js navigation; outside links open safely. */
export default function SmartLink({ lang, href, className, children }: Props) {
  if (href.startsWith('/')) {
    return (
      <Link href={localize(lang, href)} className={className}>
        {children}
      </Link>
    );
  }
  const newTab = href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {};
  return (
    <a href={href} className={className} {...newTab}>
      {children}
    </a>
  );
}
