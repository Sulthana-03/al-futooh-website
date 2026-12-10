import type { Metadata } from 'next';

import CareersBoard from '@/components/forms/CareersBoard';
import PageBanner from '@/components/ui/PageBanner';
import { jobs } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';

import '@/styles/careers.css';

export const metadata: Metadata = pageMetadata('Careers', 'Work with Al Futooh International Group in Kuwait. See our job vacancies and send us your application and CV.', '/careers');

export default function CareersPage() {
  return (
    <>
      <PageBanner title="Careers" image="about/workshop" parents={[{ label: 'Media', href: '/news' }]} />
      <section className="section careers__intro">
        <div className="wrap">
          <h2>Build your career with us</h2>
          <p>We are always glad to meet people who care about quality and about the customers they serve. Look through our vacancies below, or send us your application and CV at any time.</p>
        </div>
      </section>
      <CareersBoard jobs={jobs} />
    </>
  );
}
