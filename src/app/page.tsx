import HeroSection from '@/components/home/HeroSection';
import IntroSection from '@/components/home/IntroSection';
import MerchandiseSection from '@/components/home/MerchandiseSection';
import CreativePrintingSection from '@/components/home/CreativePrintingSection';
import ServicesShowcaseSection from '@/components/home/ServicesShowcaseSection';
import FeaturedProductsSection from '@/components/home/FeaturedProductsSection';
import EditorialClosingSections from '@/components/home/EditorialClosingSections';

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden">
      <HeroSection />
      <IntroSection />
      <MerchandiseSection />
      <CreativePrintingSection />
      <ServicesShowcaseSection />
      <FeaturedProductsSection />
      <EditorialClosingSections />
    </div>
  );
}
