import CareerQuiz from '@/components/site/CareerQuiz';
import HeroSection from '@/components/site/HeroSection';
import SchoolInfoSection from '@/components/site/SchoolInfoSection';
import TabbedSections from '@/components/site/TabbedSections';
import TracksSection from '@/components/site/TracksSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TabbedSections info={<SchoolInfoSection />} tracks={<TracksSection />} quiz={<CareerQuiz />} />
    </>
  );
}
