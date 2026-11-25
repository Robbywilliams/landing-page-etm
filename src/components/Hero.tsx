import { contentId } from '@/content/id';
import AttioDashboardShowcase from './AttioDashboardShowcase';
import GymContextShowcase from './GymContextShowcase';
import RaycastHeroBackground from './RaycastHeroBackground';
import SwitchToCoad from './SwitchToCoad';
import WhoIsItFor from './WhoIsItFor';
import RealStorySection from './RealStorySection';
import CoadFaqSection from './CoadFaqSection';

export default function Hero() {
  const { hero } = contentId;

  return (
    <div className="w-full">
      {/* 1. Fullscreen Hero Section (100vh / Raycast style: Centered Single-Column Hero) */}
      <section className="relative min-h-screen min-h-[100dvh] flex flex-col justify-center items-center bg-[#080516] text-white overflow-hidden w-full px-4 sm:px-6 lg:px-8">
        {/* Raycast-style Abstract Ribbon Glow Background */}
        <RaycastHeroBackground />

        {/* Centered Single-Column Content Container */}
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col justify-center items-center text-center py-12">
          {/* Headline H1 (Memverr editorial style: Arvo font-serif, regular weight, clamp 30px-44px) */}
          <h1 className="font-serif font-normal text-[clamp(1.875rem,2.8vw,2.75rem)] leading-[1.18] tracking-[-0.025em] text-white max-w-2xl mx-auto drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)]">
            {hero.headline}
          </h1>

          {/* Subheadline (Memverr clean style: Figtree font-sans, clamp 15px-17px, leading 1.6) */}
          <p className="mt-6 text-[clamp(0.95rem,1.15vw,1.0625rem)] font-sans font-normal leading-[1.6] text-white/75 max-w-xl mx-auto [text-shadow:_0_1px_4px_rgba(0,0,0,0.95),_0_2px_12px_rgba(0,0,0,0.85)]">
            {hero.subheadline}
          </p>
        </div>
      </section>

      {/* 2. COAD Dashboard Showcase (Attio-style scroll animation & luminous background) */}
      <AttioDashboardShowcase />

      {/* 3. Notion-style "All your context, in one place" Integration Hub for COAD Website & Management */}
      <GymContextShowcase />

      {/* 4. Memverr-style "Beralih ke COAD" Before vs After Comparison */}
      <SwitchToCoad />

      {/* 5. Memverr-style "Siapa yang Cocok Pakai COAD?" Audience Showcase */}
      <WhoIsItFor />

      {/* 6. Memverr-style "Cerita Nyata" Section with Matrix ASCII Canvas Animation */}
      <RealStorySection />

      {/* 7. Memverr-style FAQ Accordion Section */}
      <CoadFaqSection />
    </div>
  );
}
