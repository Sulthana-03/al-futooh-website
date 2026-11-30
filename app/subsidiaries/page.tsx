import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import CenterBanner from '@/components/ui/CenterBanner';
import EnquiryCta from '@/components/ui/EnquiryCta';
import Icon from '@/components/ui/Icon';
import { subsidiaries } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';

import '@/styles/subsidiaries.css';

export const metadata: Metadata = pageMetadata('Subsidiaries', 'Meet our companies in Kuwait: Auto Quest car care, Health Quest healthy food, Khida priority fuelling and Technobat construction.', '/subsidiaries');

export default function SubsidiariesPage() {
  return (
    <>
      <CenterBanner title="Subsidiaries" image="about/kuwait" target={subsidiaries[0].slug} />

      <div className="sub-list">
        {subsidiaries.map((s) => (
          <article key={s.slug} id={s.slug} className="wrap sub">
            <div className="sub__emblem">
              <div className="sub__picture">
                <Image src={`/images/${s.logo || `subsidiaries/${s.slug}`}.webp`} alt={s.name} fill sizes="320px" className={s.logo ? 'is-logo' : undefined} style={{ objectPosition: s.focus }} />
              </div>
            </div>
            <div className="sub__text">
              <h2>{s.name}</h2>
              <p>{s.about}</p>
              {s.site ? (
                <a className="sub__button" href={s.site} target="_blank" rel="noopener">
                  Visit site <Icon name="arrow" />
                </a>
              ) : (
                <Link className="sub__button" href="/contact#enquiry">
                  Enquire now <Icon name="arrow" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
      <EnquiryCta />
    </>
  );
}
