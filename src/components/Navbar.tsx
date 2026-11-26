'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanding, Lang } from './LandingContext';

const NAV_COPY = {
  id: {
    homeLabel: 'Beranda ETM Indonesia',
    links: [
      { label: 'Produk', href: '#produk' },
      { label: 'Fitur', href: '#fitur' },
      { label: 'Solusi', href: '#solusi' },
      { label: 'Integrasi', href: '#integrasi-ekosistem' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: 'Konsultasi Gratis',
    menuOpen: 'Buka menu navigasi',
    menuClose: 'Tutup menu navigasi',
    langLabel: 'Pilih bahasa',
  },
  en: {
    homeLabel: 'ETM Indonesia Home',
    links: [
      { label: 'Products', href: '#produk' },
      { label: 'Features', href: '#fitur' },
      { label: 'Solutions', href: '#solusi' },
      { label: 'Integrations', href: '#integrasi-ekosistem' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: 'Free Consultation',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    langLabel: 'Select language',
  },
} as const;

export default function Navbar() {
  const { lang, setLang } = useLanding();
  const copy = NAV_COPY[lang];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (langRef.current && !langRef.current.contains(target)) {
        setLangOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleScheduleDemoClick = () => {
    setMobileMenuOpen(false);
    const form = document.getElementById('demo-form');
    const input = document.getElementById('demo-email-input') as HTMLInputElement | null;
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (input) {
      window.setTimeout(() => input.focus({ preventScroll: true }), 350);
    }
  };

  const handleSelectLang = (nextLang: Lang) => {
    setLang(nextLang);
    setLangOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[80px] flex items-center justify-between gap-4">
        {/* Left: ETM Indonesia Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 py-2 pr-2 rounded-lg shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
          aria-label={copy.homeLabel}
        >
          <Image
            src="/brand/etm-symbol-black.png"
            alt=""
            width={28}
            height={22}
            priority
            className="h-[22px] w-auto object-contain"
            unoptimized
          />
          <span className="font-display font-bold text-[18px] tracking-[-0.03em] text-[#111111]">
            ETM Indonesia
          </span>
        </Link>

        {/* Center: Horizontal Navigation (Desktop >= 768px) */}
        <nav
          className="hidden md:flex items-center gap-5 lg:gap-8 font-inter"
          aria-label="Navigasi Utama"
        >
          {copy.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#555555] hover:text-[#111111] transition-colors py-2 px-1 rounded-md whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Secondary CTA + Language Switcher (Desktop >= 768px) */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0 font-inter">
          <button
            type="button"
            onClick={handleScheduleDemoClick}
            className="inline-flex items-center justify-center rounded-[8px] border border-[#E5E7EB] hover:border-[#111111] bg-white hover:bg-[#F8F9FA] px-[18px] py-[10px] min-h-[44px] text-[14px] font-semibold text-[#111111] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
          >
            {copy.cta}
          </button>

          {/* Language Dropdown */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-haspopup="menu"
              aria-label={copy.langLabel}
              className="inline-flex items-center gap-1 rounded-[8px] border border-transparent hover:border-[#E5E7EB] hover:bg-[#F8F9FA] px-2.5 min-h-[44px] text-[13px] font-semibold text-[#111111] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
            >
              <span>{lang.toUpperCase()}</span>
              <svg
                className={`w-3.5 h-3.5 text-[#555555] transition-transform duration-150 ${
                  langOpen ? 'rotate-180' : ''
                }`}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {langOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-[144px] rounded-[10px] border border-[#E5E7EB] bg-white p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.08)] animate-fadeIn"
              >
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === 'id'}
                  onClick={() => handleSelectLang('id')}
                  className={`w-full flex items-center justify-between rounded-[6px] px-3 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                    lang === 'id'
                      ? 'bg-[#F8F9FA] text-[#111111] font-semibold'
                      : 'text-[#555555] hover:bg-[#F8F9FA] hover:text-[#111111]'
                  }`}
                >
                  <span>ID (Bahasa)</span>
                  {lang === 'id' && (
                    <span className="w-2 h-2 rounded-full bg-[#66E279]" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === 'en'}
                  onClick={() => handleSelectLang('en')}
                  className={`w-full flex items-center justify-between rounded-[6px] px-3 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                    lang === 'en'
                      ? 'bg-[#F8F9FA] text-[#111111] font-semibold'
                      : 'text-[#555555] hover:bg-[#F8F9FA] hover:text-[#111111]'
                  }`}
                >
                  <span>EN (English)</span>
                  {lang === 'en' && (
                    <span className="w-2 h-2 rounded-full bg-[#66E279]" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Hamburger (< 768px) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? copy.menuClose : copy.menuOpen}
          className="md:hidden inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#E5E7EB] hover:border-[#111111] bg-white px-3 min-w-[44px] min-h-[44px] text-[#111111] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
        >
          <span className="text-[13px] font-semibold">Menu</span>
          {mobileMenuOpen ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[80px] bottom-0 z-40 bg-white border-t border-[#E5E7EB] md:hidden overflow-y-auto">
          <nav className="flex flex-col px-5 py-6 gap-1 font-inter" aria-label="Navigasi Mobile">
            {copy.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-2 text-[16px] font-medium text-[#111111] border-b border-[#E5E7EB] min-h-[48px] flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-md"
              >
                {item.label}
              </a>
            ))}

            {/* Language Selector */}
            <div className="flex items-center justify-between py-4 px-2 border-b border-[#E5E7EB]">
              <span className="text-[14px] font-medium text-[#555555]">{copy.langLabel}</span>
              <div className="flex items-center gap-2">
                {(['id', 'en'] as Lang[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`min-w-[44px] min-h-[44px] px-3 rounded-[8px] text-[13px] font-semibold border transition-colors ${
                      lang === code
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#555555] border-[#E5E7EB]'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5">
              <button
                type="button"
                onClick={handleScheduleDemoClick}
                className="w-full inline-flex items-center justify-center rounded-[8px] bg-[#66E279] hover:bg-[#52D166] text-[#111111] font-semibold text-[15px] min-h-[48px] px-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                {copy.cta}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
