import type { Metadata } from 'next';

import EnquiryCta from '@/components/ui/EnquiryCta';
import LeaderRow from '@/components/ui/LeaderRow';
import PageBanner from '@/components/ui/PageBanner';
import { management } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';

import '@/styles/management.css';

export const metadata: Metadata = pageMetadata('Management', 'Meet the management of Al Futooh International Group in Kuwait: our Chairman & CEO, our General Manager and our General Manager of Sales.', '/about/management');

export default function ManagementPage() {
  return (
    <>
      <PageBanner title="Management" image="about/kuwait" parents={[{ label: 'About Us', href: '/about' }]} />
      <section className="section">
        <div className="wrap leaders">
          {management.map((person, i) => (
            <LeaderRow key={person.slug} name={person.name} role={person.role} initials={person.initials} photo={person.photo} message={person.message} eager={i === 0} />
          ))}
        </div>
      </section>
      <EnquiryCta />
    </>
  );
}
