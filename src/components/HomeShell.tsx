'use client';

import { LandingProvider, useLanding } from './LandingContext';
import Preloader from './Preloader';
import Navbar from './Navbar';
import Hero from './Hero';
import FolkCtaSection from './FolkCtaSection';
import Footer from './Footer';
import CookieConsentBar from './CookieConsentBar';
import FloatingWhatsappPill from './FloatingWhatsappPill';

function HomeShellInner() {
  const { markHeroReady } = useLanding();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111] overflow-x-clip w-full">
      <Preloader onComplete={markHeroReady} />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <FolkCtaSection />
      </main>
      <Footer />
      <FloatingWhatsappPill />
      <CookieConsentBar />
    </div>
  );
}

export default function HomeShell() {
  return (
    <LandingProvider>
      <HomeShellInner />
    </LandingProvider>
  );
}
