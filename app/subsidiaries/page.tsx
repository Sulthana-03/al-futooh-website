import type { Metadata } from 'next';
import Image from 'next/image';

import CenterBanner from '@/components/ui/CenterBanner';
import EnquiryCta from '@/components/ui/EnquiryCta';
import Icon from '@/components/ui/Icon';
import SmartLink from '@/components/ui/SmartLink';
import { subsidiaries } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';

import '@/styles/subsidiaries.css';

export const metadata: Metadata = pageMetadata('Subsidiaries', 'Meet our companies in Kuwait: Auto Quest car care, Health Quest healthy food, Khida priority fuelling and Technobat construction.', '/subsidiaries');

export default function SubsidiariesPage() {
  return (
    <>
      <CenterBanner title="Subsidiaries" image="about/kuwait" target="companies" />

      <section className="subs" id="companies">
        <div className="wrap">
          <div className="subs__head">
            <span className="subs__eyebrow">Our group</span>
            <h2>Companies that keep you moving</h2>
          </div>
          <div className="subs__grid">
            {subsidiaries.map((s, i) => (
              <article key={s.slug} id={s.slug} className="sub">
                <div className="sub__picture">
                  <Image src={`/images/${s.logo || `subsidiaries/${s.slug}`}.webp`} alt={s.name} fill sizes="(max-width: 600px) 100vw, 360px" className={s.logo ? 'is-logo' : undefined} style={{ objectPosition: s.focus }} />
                  <span className="sub__number" aria-hidden="true">{`0${i + 1}`}</span>
                  <ul className="sub__tags">
                    {s.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <div className="sub__body">
                  <h3>{s.name}</h3>
                  <p>{s.about}</p>
                  {s.site ? (
                    <a className="sub__button" href={s.site} target="_blank" rel="noopener" aria-label={`Visit ${s.name} website`}>
                      Visit
                      <span>
                        <Icon name="arrow" />
                      </span>
                    </a>
                  ) : (
                    // no website of its own yet: the group's contact page says where to find it
                    <SmartLink className="sub__button" href="/contact">
                      Visit
                      <span>
                        <Icon name="arrow" />
                      </span>
                    </SmartLink>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <EnquiryCta />
    </>
  );
}
