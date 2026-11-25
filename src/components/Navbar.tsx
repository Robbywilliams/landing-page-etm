'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { contentId } from '@/content/id';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const leftNavItems = contentId.nav.items.slice(0, 2);
  const rightNavItems = contentId.nav.items.slice(2);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#080516]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-[#080516]/60 backdrop-blur-md border-b border-white/[0.04]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Mobile Left Spacer */}
        <div className="w-9 md:hidden" aria-hidden="true" />

        {/* Desktop Left Nav Links - Clustered towards Center Logo (Notion Style) */}
        <nav
          className="hidden md:flex items-center justify-end gap-7 lg:gap-8 flex-1"
          aria-label="Navigasi Kiri"
        >
          {leftNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-sans font-medium text-white/70 hover:text-white transition-colors duration-150 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-2 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Center ETM Logo */}
        <div className="flex items-center justify-center px-6 lg:px-10 shrink-0">
          <Link
            href="/"
            className="flex items-center p-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-2 transition-opacity hover:opacity-90"
            aria-label="Kembali ke beranda ETM Indonesia"
          >
            <Image
              src="/brand/etm-logo-white.png"
              alt="Logo ETM Indonesia"
              width={116}
              height={28}
              priority
              className="h-6 sm:h-7 w-auto object-contain"
              unoptimized
            />
          </Link>
        </div>

        {/* Desktop Right Nav Links + CTA Button */}
        <div className="hidden md:flex items-center justify-between gap-7 lg:gap-8 flex-1">
          <nav className="flex items-center gap-7 lg:gap-8" aria-label="Navigasi Kanan">
            {rightNavItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-sans font-medium text-white/70 hover:text-white transition-colors duration-150 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-2 rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={contentId.nav.cta.href}
            className="inline-flex items-center justify-center h-9 px-5 text-[14px] font-sans font-semibold text-white bg-[#6C3FF5] hover:bg-[#7E57FF] active:scale-[0.98] rounded-full transition-all duration-150 shadow-[0_0_20px_rgba(108,63,245,0.35)] hover:shadow-[0_0_28px_rgba(108,63,245,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9A7CFF]"
          >
            {contentId.nav.cta.label}
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center justify-end w-9">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-2 min-w-[36px] min-h-[36px]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          >
            <span className="sr-only">Toggle navigation</span>
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-[#080516]/98 backdrop-blur-2xl md:hidden animate-in fade-in duration-200">
          <nav className="flex flex-col px-6 pt-6 pb-8 gap-3 font-sans" aria-label="Navigasi Mobile">
            {contentId.nav.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-white/80 hover:text-white py-3 border-b border-white/[0.08]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href={contentId.nav.cta.href}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#6C3FF5] hover:bg-[#7E57FF] rounded-full shadow-[0_0_20px_rgba(108,63,245,0.35)] min-h-[44px]"
              >
                {contentId.nav.cta.label}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
