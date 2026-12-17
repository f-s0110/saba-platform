import type { Metadata } from 'next';
import NewsBrowser from '@/components/site/NewsBrowser';
import PageHero from '@/components/site/PageHero';
import { listPublishedNews } from '@/lib/content/queries';

// Must be a literal for Next.js (keep in sync with PUBLIC_REVALIDATE_SECONDS).
export const revalidate = 60;
export const metadata: Metadata = { title: 'Новости', description: 'Новости и дневни активности од училиштето САБА.' };

export default async function NewsPage() {
  const items = await listPublishedNews();
  return (
    <>
      <PageHero eyebrow="Новости" title="Новости и дневни активности" description="Следете што се случува во САБА – настани, натпревари, посети и секојдневни активности на учениците." />
      <section className="pb-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><NewsBrowser items={items} /></div></section>
    </>
  );
}
