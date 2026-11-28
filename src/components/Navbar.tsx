'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLanding, Lang } from './LandingContext';

type NavTheme = 'light' | 'dark';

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
  const [navTheme, setNavTheme] = useState<NavTheme>('light');

  const navbarRef = useRef<HTMLElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // Adaptive theme-switching based on section directly beneath the navbar midpoint
  useEffect(() => {
    let rafId = 0;

    const updateNavTheme = () => {
      rafId = 0;
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      if (!sections.length) return;

      const navHeight = navbarRef.current ? navbarRef.current.offsetHeight : 64;
      const triggerY = navHeight / 2;
      let detected: NavTheme | null = null;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          const attr = section.dataset.navTheme;
          if (attr === 'light' || attr === 'dark') {
            detected = attr;
          }
        }
      });

      // Fallback when scrolled above the first section (scrollY === 0) or past the footer
      if (!detected) {
        const firstRect = sections[0].getBoundingClientRect();
        if (triggerY < firstRect.top) {
          detected = sections[0].dataset.navTheme === 'dark' ? 'dark' : 'light';
        } else {
          const lastAttr = sections[sections.length - 1].dataset.navTheme;
          detected = lastAttr === 'dark' ? 'dark' : 'light';
        }
      }

      if (detected) {
        setNavTheme((prev) => (prev === detected ? prev : detected!));
      }
    };

    const handleScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateNavTheme);
    };

    updateNavTheme();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, []);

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
    window.dispatchEvent(new CustomEvent('etm:open-consult'));
    window.setTimeout(() => {
      const form = document.getElementById('demo-form');
      const input = document.getElementById('demo-email-input') as HTMLInputElement | null;
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (input) {
        window.setTimeout(() => input.focus({ preventScroll: true }), 320);
      }
    }, 60);
  };

  const handleSelectLang = (nextLang: Lang) => {
    setLang(nextLang);
    setLangOpen(false);
  };

  const isDark = navTheme === 'dark';
  const focusRing = isDark
    ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]'
    : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-white';

  return (
    <header
      ref={navbarRef}
      data-theme={navTheme}
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,color] duration-300 ease-out ${
        isDark
          ? 'bg-[#0A0A0A] border-white/[0.12] text-white'
          : 'bg-white border-[#E5E7EB] text-[#111111]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-4">
        {/* Left: ETM Indonesia Logo + Horizontal Navigation (Desktop >= 768px) */}
        <div className="flex items-center">
          <Link
            href="/"
            className={`inline-flex items-center gap-2 py-1.5 rounded-lg shrink-0 transition-colors duration-300 ease-out ${
              isDark ? 'text-white' : 'text-[#111111]'
            } ${focusRing}`}
            aria-label={copy.homeLabel}
          >
            <svg
              viewBox="0 0 455 305"
              className="h-[18px] w-auto shrink-0 transition-colors duration-300 ease-out"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M 74 102 L 122 46 C 138 28 152 25 176 25 L 425 26 C 428 26 429 28 426 31 L 389 75 C 374 91 360 93 336 93 L 140 94 C 110 95 88 99 74 102 Z" />
              <path d="M 23 193 L 64 144 C 79 128 92 125 114 125 L 356 126 C 359 126 360 128 357 131 L 321 174 C 306 190 293 193 271 193 L 23 193 Z" />
              <path d="M 92 224 L 435 224 C 438 224 439 226 436 229 L 398 274 C 383 287 370 289 348 289 L 92 289 C 72 289 59 275 59 256.5 C 59 238 72 224 92 224 Z" />
            </svg>
            <span className="font-display font-semibold text-[15.5px] tracking-[-0.02em] transition-colors duration-300 ease-out">
              ETM Indonesia
            </span>
          </Link>

          <nav
            className="hidden md:flex items-center md:ml-[40px] gap-5 lg:gap-7 font-inter"
            aria-label="Navigasi Utama"
          >
            {copy.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[13.5px] font-medium transition-colors duration-300 ease-out py-1.5 px-1 rounded-md whitespace-nowrap ${
                  isDark
                    ? 'text-[#A1A1AA] hover:text-white'
                    : 'text-[#4B5563] hover:text-[#111111]'
                } ${focusRing}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Secondary CTA + Language Switcher (Desktop >= 768px) */}
        <div className="hidden md:flex items-center gap-2 shrink-0 font-inter">
          <button
            type="button"
            onClick={handleScheduleDemoClick}
            className={`inline-flex items-center justify-center rounded-[8px] border px-3.5 h-[36px] text-[13px] font-medium transition-colors duration-300 ease-out whitespace-nowrap ${
              isDark
                ? 'bg-white/[0.08] hover:bg-white/[0.15] border-white/[0.18] text-white'
                : 'bg-white hover:bg-[#F9FAFB] border-[#E5E7EB] text-[#111111]'
            } ${focusRing}`}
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
              className={`inline-flex items-center gap-1 rounded-[8px] border px-2 h-[36px] text-[12.5px] font-medium transition-colors duration-300 ease-out ${
                isDark
                  ? 'text-white border-transparent hover:border-white/[0.18] hover:bg-white/[0.08]'
                  : 'text-[#111111] border-transparent hover:border-[#E5E7EB] hover:bg-[#F9FAFB]'
              } ${focusRing}`}
            >
              <span>{lang.toUpperCase()}</span>
              <svg
                className={`w-3.5 h-3.5 opacity-80 transition-transform duration-150 ${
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
                className={`absolute right-0 top-full mt-2 w-[144px] rounded-[10px] border p-1.5 animate-fadeIn transition-colors duration-300 ease-out ${
                  isDark
                    ? 'border-white/[0.15] bg-[#141414] shadow-[0_12px_32px_rgba(0,0,0,0.48)]'
                    : 'border-[#E5E7EB] bg-white shadow-[0_10px_28px_rgba(0,0,0,0.08)]'
                }`}
              >
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === 'id'}
                  onClick={() => handleSelectLang('id')}
                  className={`w-full flex items-center justify-between rounded-[6px] px-3 py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${
                    isDark ? 'focus-visible:ring-white' : 'focus-visible:ring-[#111111]'
                  } ${
                    lang === 'id'
                      ? isDark
                        ? 'bg-white/[0.12] text-white font-semibold'
                        : 'bg-[#F8F9FA] text-[#111111] font-semibold'
                      : isDark
                        ? 'text-[#A1A1AA] hover:bg-white/[0.08] hover:text-white'
                        : 'text-[#4B5563] hover:bg-[#F8F9FA] hover:text-[#111111]'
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
                  className={`w-full flex items-center justify-between rounded-[6px] px-3 py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${
                    isDark ? 'focus-visible:ring-white' : 'focus-visible:ring-[#111111]'
                  } ${
                    lang === 'en'
                      ? isDark
                        ? 'bg-white/[0.12] text-white font-semibold'
                        : 'bg-[#F8F9FA] text-[#111111] font-semibold'
                      : isDark
                        ? 'text-[#A1A1AA] hover:bg-white/[0.08] hover:text-white'
                        : 'text-[#4B5563] hover:bg-[#F8F9FA] hover:text-[#111111]'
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
          className={`md:hidden inline-flex items-center justify-center gap-1.5 rounded-[8px] border px-3 min-w-[44px] min-h-[44px] transition-colors duration-300 ease-out ${
            isDark
              ? 'border-white/[0.18] hover:border-white/40 bg-white/[0.08] text-white'
              : 'border-[#E5E7EB] hover:border-[#111111] bg-white text-[#111111]'
          } ${focusRing}`}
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
        <div
          className={`fixed inset-x-0 top-[64px] bottom-0 z-40 border-t md:hidden overflow-y-auto transition-colors duration-300 ease-out ${
            isDark
              ? 'bg-[#0A0A0A] border-white/[0.12]'
              : 'bg-white border-[#E5E7EB]'
          }`}
        >
          <nav className="flex flex-col px-5 py-6 gap-1 font-inter" aria-label="Navigasi Mobile">
            {copy.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-3 px-2 text-[16px] font-medium border-b min-h-[48px] flex items-center rounded-md transition-colors duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 ${
                  isDark
                    ? 'text-white border-white/[0.12] focus-visible:ring-white'
                    : 'text-[#111111] border-[#E5E7EB] focus-visible:ring-[#111111]'
                }`}
              >
                {item.label}
              </a>
            ))}

            {/* Language Selector */}
            <div
              className={`flex items-center justify-between py-4 px-2 border-b transition-colors duration-300 ease-out ${
                isDark ? 'border-white/[0.12]' : 'border-[#E5E7EB]'
              }`}
            >
              <span
                className={`text-[14px] font-medium transition-colors duration-300 ease-out ${
                  isDark ? 'text-[#A1A1AA]' : 'text-[#4B5563]'
                }`}
              >
                {copy.langLabel}
              </span>
              <div className="flex items-center gap-2">
                {(['id', 'en'] as Lang[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`min-w-[44px] min-h-[44px] px-3 rounded-[8px] text-[13px] font-semibold border transition-colors duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 ${
                      isDark ? 'focus-visible:ring-white' : 'focus-visible:ring-[#111111]'
                    } ${
                      lang === code
                        ? isDark
                          ? 'bg-white text-[#111111] border-white'
                          : 'bg-[#111111] text-white border-[#111111]'
                        : isDark
                          ? 'bg-white/[0.08] text-[#A1A1AA] border-white/[0.18]'
                          : 'bg-white text-[#4B5563] border-[#E5E7EB]'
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
                className={`w-full inline-flex items-center justify-center rounded-[8px] bg-[#66E279] hover:bg-[#52D166] text-[#111111] font-semibold text-[15px] min-h-[48px] px-5 transition-colors duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 ${
                  isDark ? 'focus-visible:ring-white' : 'focus-visible:ring-[#111111]'
                }`}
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
