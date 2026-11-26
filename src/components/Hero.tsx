import HeroSection from './HeroSection';
import AttioDashboardShowcase from './AttioDashboardShowcase';
import GymContextShowcase from './GymContextShowcase';
import SwitchToCoad from './SwitchToCoad';
import WhoIsItFor from './WhoIsItFor';
import RealStorySection from './RealStorySection';
import CoadFaqSection from './CoadFaqSection';

export default function Hero() {
  return (
    <div className="w-full">
      {/* 1. Clean SaaS Minimalist Hero Section (Monotree-adapted) */}
      <HeroSection />

      {/* 2. COAD Dashboard Showcase (Attio-style scroll animation & luminous background) */}
      <AttioDashboardShowcase />

      {/* 3. Notion-style Integration Hub for COAD Website & Management */}
      <GymContextShowcase />

      {/* 4. Before vs After Comparison */}
      <SwitchToCoad />

      {/* 5. Audience Showcase */}
      <WhoIsItFor />

      {/* 6. Real Story Section with Matrix ASCII Canvas Animation */}
      <RealStorySection />

      {/* 7. FAQ Accordion Section */}
      <CoadFaqSection />
    </div>
  );
}
