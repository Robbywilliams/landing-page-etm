'use client';

import { useEffect } from 'react';
import { LandingProvider, useLanding } from './LandingContext';
import Preloader from './Preloader';
import Navbar, { type NavVariant } from './Navbar';
import Footer from './Footer';
import CookieConsentBar from './CookieConsentBar';

interface SiteShellProps {
  variant: NavVariant;
  withPreloader?: boolean;
  children: React.ReactNode;
}

function SiteShellInner({ variant, withPreloader = false, children }: SiteShellProps) {
  const { markHeroReady } = useLanding();

  // Pages without the preloader would otherwise wait for the 3.6s fallback before the hero settles.
  useEffect(() => {
    if (!withPreloader) markHeroReady();
  }, [withPreloader, markHeroReady]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111] overflow-x-clip w-full">
      {withPreloader && <Preloader onComplete={markHeroReady} />}
      <Navbar variant={variant} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <CookieConsentBar />
    </div>
  );
}

export default function SiteShell(props: SiteShellProps) {
  return (
    <LandingProvider>
      <SiteShellInner {...props} />
    </LandingProvider>
  );
}
