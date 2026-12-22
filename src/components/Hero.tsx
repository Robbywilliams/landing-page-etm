import HeroSection from './HeroSection';
import GymContextShowcase from './GymContextShowcase';
import HorizonTransitionSection from './HorizonTransitionSection';
import SwitchToCoad from './SwitchToCoad';
import WhoIsItFor from './WhoIsItFor';
import RealStorySection from './RealStorySection';
import CoadFaqSection from './CoadFaqSection';
import { CoadV1Advantages } from './coad/CoadAdvantages';

export default function Hero() {
  return (
    <div className="w-full">
      {/* 1. Unified Attio-style Hero Header + Interactive COAD Dashboard Showcase */}
      <HeroSection />

      {/* COAD V1 strengths, with a pointer to the newer COAD V2 */}
      <CoadV1Advantages />

      {/* 2. Notion-style Integration Hub for COAD Website & Management */}
      <GymContextShowcase />

      {/* 3. Attio-style Dark Horizon Transition & 5-Column Feature Grid */}
      <HorizonTransitionSection />

      {/* 4. Before vs After Comparison */}
      <SwitchToCoad />

      {/* 4. Audience Showcase */}
      <WhoIsItFor />

      {/* 5. Real Story Section with Matrix ASCII Canvas Animation */}
      <RealStorySection />

      {/* 6. FAQ Accordion Section */}
      <CoadFaqSection />
    </div>
  );
}
