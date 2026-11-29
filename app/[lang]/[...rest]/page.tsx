import { notFound } from 'next/navigation';

/** Any unknown address shows the "Page not found" page inside the normal layout. */
export default function UnknownPage() {
  notFound();
}
