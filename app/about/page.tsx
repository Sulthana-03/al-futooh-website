import type { Metadata } from 'next';
import Link from 'next/link';

import EnquiryCta from '@/components/ui/EnquiryCta';
import Icon from '@/components/ui/Icon';
import PageBanner from '@/components/ui/PageBanner';
import SplitRow from '@/components/ui/SplitRow';
import { intro, purpose } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';

export const metadata: Metadata = pageMetadata('About Us', 'Learn about Al Futooh International Group in Kuwait: our story since 2001, our mission, our vision and the values behind our businesses.', '/about');

export default function AboutPage() {
  return (
    <>
      <PageBanner title="Who We Are" image="about/kuwait" parents={[{ label: 'About Us', href: '/about' }]} />
      <section className="section">
        <div className="wrap rows">
          <SplitRow
            image={{ src: 'about/workshop', width: 1100, height: 734, alt: 'Technician servicing a car' }}
            title={intro.title}
            paragraphs={[intro.text]}
            points={intro.points}
          />
          <SplitRow
            image={{ src: 'subsidiaries/auto-quest', width: 288, height: 519, alt: 'Auto Quest service station', position: '50% 20%' }}
            title="From one distributorship to a family of businesses"
            paragraphs={['The group started with Castrol lubricants and has since diversified into car care through Auto Quest, healthy food through Health Quest, priority fuelling through Khida and construction through Technobat.']}
          >
            <Link className="btn btn--solid" href="/subsidiaries">
              See our subsidiaries <Icon name="arrow" />
            </Link>
          </SplitRow>
        </div>
      </section>
      <section className="section purpose">
        <div className="wrap">
          <div className="purpose__pair">
            {(['mission', 'vision'] as const).map((key) => (
              <article className="purpose__card" id={key} key={key}>
                <span className="badge">
                  <Icon name={key === 'mission' ? 'shield' : 'globe'} />
                </span>
                <h2>{purpose[key].title}</h2>
                <p>{purpose[key].text}</p>
              </article>
            ))}
          </div>
          <div className="purpose__values" id="values">
            <h2>{purpose.values.title}</h2>
            <ul>
              {purpose.values.items.map((value) => (
                <li className="purpose__card" key={value.name}>
                  <span className="badge">
                    <Icon name={value.icon} />
                  </span>
                  <h3>{value.name}</h3>
                  <p>{value.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <EnquiryCta />
    </>
  );
}
