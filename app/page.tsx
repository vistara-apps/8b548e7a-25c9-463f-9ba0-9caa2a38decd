import { AppShell } from '@/components/AppShell';
import { Hero } from '@/components/Hero';
import { FeaturedArticles } from '@/components/FeaturedArticles';
import { HowItWorks } from '@/components/HowItWorks';

export default function Home() {
  return (
    <AppShell>
      <Hero />
      <FeaturedArticles />
      <HowItWorks />
    </AppShell>
  );
}
