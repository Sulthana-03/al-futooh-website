'use client';

import Link from 'next/link';

import Icon from '@/components/ui/Icon';
import PageBanner from '@/components/ui/PageBanner';
import { site } from '@/lib/content';

export default function NotFound() {
  return (
    <>
      <title>{`Page not found | ${site.name}`}</title>
      <PageBanner title="Page not found" image="hero/parts" />
      <section className="section">
        <div className="wrap">
          <p className="lead">The page you are looking for does not exist or has moved.</p>
          <Link className="btn btn--solid" href="/">
            Back to home <Icon name="arrow" />
          </Link>
        </div>
      </section>
    </>
  );
}
