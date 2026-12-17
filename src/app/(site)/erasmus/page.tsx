import type { Metadata } from 'next';
import ErasmusGrid from '@/components/site/ErasmusGrid';
import PageHero from '@/components/site/PageHero';
import { listPublishedErasmus } from '@/lib/content/queries';

// Must be a literal for Next.js (keep in sync with PUBLIC_REVALIDATE_SECONDS).
export const revalidate = 60;
export const metadata: Metadata = { title: 'Еразмус проекти', description: 'Завршени и посетени Erasmus+ проекти на училиштето САБА.' };

export default async function ErasmusPage() {
  const items = await listPublishedErasmus();
  return (
    <>
      <PageHero eyebrow="Erasmus+" title="Еразмус проекти" description="Преглед на завршените и посетените Erasmus+ проекти на САБА – меѓународни пракси, партнери и искуства на нашите ученици." />
      <section className="pb-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><ErasmusGrid items={items} /></div></section>
    </>
  );
}
