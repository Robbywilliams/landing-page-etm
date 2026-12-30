import HeroSection from './HeroSection';
import EtmCompanySection from './EtmCompanySection';
import HorizonTransitionSection from './HorizonTransitionSection';
import EtmProductsSection from './EtmProductsSection';
import EtmStandardsDialSection from './EtmStandardsDialSection';
import EtmFaqSection from './EtmFaqSection';

export default function Hero() {
  return (
    <div className="w-full">
      {/* 1. Pure ETM Indonesia Hero + System Blueprint Showcase */}
      <HeroSection />

      {/* 2. About ETM (= Easy to Manage) & Core Strengths */}
      <EtmCompanySection />

      {/* 3. Attio-style Dark Luminous Horizon Arc & 5 ETM System Architecture Pillars */}
      <HorizonTransitionSection />

      {/* 4. Products by ETM: Centered Scroll-Stacking Deck (COAD + Redacted Upcoming Slots) */}
      <EtmProductsSection />

      {/* 5. Curved Orbital Product Craft Standards Dial (01-04) */}
      <EtmStandardsDialSection />

      {/* 6. ETM Indonesia Company FAQ */}
      <EtmFaqSection />
    </div>
  );
}
