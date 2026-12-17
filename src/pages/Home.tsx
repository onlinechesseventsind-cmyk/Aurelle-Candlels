import { usePageMeta } from '../lib/seo';
import { Hero } from '../components/home/Hero';
import { Marquee } from '../components/home/Marquee';
import { CollectionsShowcase } from '../components/home/CollectionsShowcase';
import { Bestsellers } from '../components/home/Bestsellers';
import { StorySection } from '../components/home/StorySection';
import { ValuesSection } from '../components/home/ValuesSection';
import { LifestyleBanner } from '../components/home/LifestyleBanner';
import { ReviewsSection } from '../components/home/ReviewsSection';
import { NewsletterSection } from '../components/home/NewsletterSection';

export default function Home() {
  usePageMeta(
    'Aurelle Candles',
    'Hand-poured luxury soy candles, thoughtfully crafted to bring warmth, beauty and tranquility into every corner of your home. Light your moments with Aurelle Candles.',
  );

  return (
    <>
      <Hero />
      <Marquee />
      <CollectionsShowcase />
      <Bestsellers />
      <StorySection />
      <ValuesSection />
      <LifestyleBanner />
      <ReviewsSection />
      <NewsletterSection />
    </>
  );
}
