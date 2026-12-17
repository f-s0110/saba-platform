import type { Metadata } from 'next';
import AboutSection from '@/components/site/AboutSection';

export const metadata: Metadata = { title: 'За нас', description: 'САБА – Средношколска Академија за Бизнис Администрација: мисија, акредитации и документи.' };

export default function AboutPage() {
  return <AboutSection />;
}
