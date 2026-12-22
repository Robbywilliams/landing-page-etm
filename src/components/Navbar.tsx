'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLanding, Lang } from './LandingContext';

type NavTheme = 'light' | 'dark';
export type NavVariant = 'home' | 'v1' | 'v2';

type NavLink = { label: string; href: string };

// Section links per page. Products live in their own "Produk" menu so every page shares one structure.
const NAV_LINKS: Record<Lang, Record<NavVariant, NavLink[]>> = {
  id: {
    home: [
      { label: 'Keunggulan', href: '#keunggulan' },
      { label: 'Cara Mulai', href: '#mulai' },
      { label: 'Tentang', href: '#tentang' },
      { label: 'FAQ', href: '#faq' },
    ],
    v1: [
      { label: 'Keunggulan', href: '#keunggulan' },
      { label: 'Fitur', href: '#fitur' },
      { label: 'Solusi', href: '#solusi' },
      { label: 'Integrasi', href: '#integrasi-ekosistem' },
      { label: 'FAQ', href: '#faq' },
    ],
    v2: [
      { label: 'Keunggulan', href: '#keunggulan' },
      { label: 'Tampilan', href: '#tampilan' },
      { label: 'Modul', href: '#modul' },
      { label: 'Sorotan', href: '#sorotan' },
      { label: 'Face ID & Gate', href: '#face-id' },
    ],
  },
  en: {
    home: [
      { label: 'Strengths', href: '#keunggulan' },
      { label: 'Get Started', href: '#mulai' },
      { label: 'About', href: '#tentang' },
      { label: 'FAQ', href: '#faq' },
    ],
    v1: [
      { label: 'Strengths', href: '#keunggulan' },
      { label: 'Features', href: '#fitur' },
      { label: 'Solutions', href: '#solusi' },
      { label: 'Integrations', href: '#integrasi-ekosistem' },
      { label: 'FAQ', href: '#faq' },
    ],
    v2: [
      { label: 'Strengths', href: '#keunggulan' },
      { label: 'Screens', href: '#tampilan' },
      { label: 'Modules', href: '#modul' },
      { label: 'Highlights', href: '#sorotan' },
      { label: 'Face ID & Gate', href: '#face-id' },
    ],
  },
};

type ProductItem = { variant: 'v1' | 'v2'; href: string; name: string; chip: string; desc: string };

const PRODUCTS: Record<Lang, { label: string; items: ProductItem[]; all: string }> = {
  id: {
    label: 'Produk',
    all: 'Lihat kedua sistem',
    items: [
      { variant: 'v1', href: '/coad-v1', name: 'COAD V1', chip: 'V1', desc: 'Dasbor gym COAD generasi pertama' },
      { variant: 'v2', href: '/coad-v2', name: 'COAD V2', chip: 'V2', desc: 'Versi terbaru yang direkomendasikan: lebih cepat dan real-time' },
    ],
  },
  en: {
    label: 'Products',
    all: 'See both systems',
    items: [
      { variant: 'v1', href: '/coad-v1', name: 'COAD V1', chip: 'V1', desc: 'The first-generation COAD gym dashboard' },
      { variant: 'v2', href: '/coad-v2', name: 'COAD V2', chip: 'V2', desc: 'The recommended newest version: faster and real-time' },
    ],
  },
};

function NavItem({ item, className, onClick }: { item: NavLink; className: string; onClick?: () => void }) {
  if (item.href.startsWith('/')) {
    return (
      <Link href={item.href} className={className} onClick={onClick}>
        {item.label}
      </Link>
    );
  }
  return (
    <a href={item.href} className={className} onClick={onClick}>
      {item.label}
    </a>
  );
}

function Chevron({ open, className = 'w-3.5 h-3.5' }: { open: boolean; className?: string }) {
  return (
    <svg
      className={`${className} opacity-70 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const NAV_COPY = {
  id: {
    homeLabel: 'Beranda ETM Indonesia',
    cta: 'Konsultasi Gratis',
    menuOpen: 'Buka menu navigasi',
    menuClose: 'Tutup menu navigasi',
    langLabel: 'Pilih bahasa',
    current: 'Halaman ini',
  },
  en: {
    homeLabel: 'ETM Indonesia Home',
    cta: 'Free Consultation',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    langLabel: 'Select language',
    current: 'This page',
  },
} as const;

export default function Navbar({ variant = 'home' }: { variant?: NavVariant }) {
  const { lang, setLang } = useLanding();
  const copy = NAV_COPY[lang];
  const links = NAV_LINKS[lang][variant];
  const products = PRODUCTS[lang];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [navTheme, setNavTheme] = useState<NavTheme>('light');

  const navbarRef = useRef<HTMLElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);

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
        setProductsOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (langRef.current && !langRef.current.contains(target)) setLangOpen(false);
      if (productsRef.current && !productsRef.current.contains(target)) setProductsOpen(false);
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
      } else {
        // Only the COAD V1 hero has the inline form; other pages scroll to their contact CTA.
        document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
  const linkTone = isDark ? 'text-[#A1A1AA] hover:text-white' : 'text-[#4B5563] hover:text-[#111111]';
  const panelTone = isDark
    ? 'border-white/[0.15] bg-[#141414] shadow-[0_12px_32px_rgba(0,0,0,0.48)]'
    : 'border-[#E5E7EB] bg-white shadow-[0_10px_28px_rgba(0,0,0,0.08)]';
  const chipTone = (item: ProductItem) =>
    item.variant === 'v2' ? 'bg-[#C2410C] text-white' : isDark ? 'bg-white text-[#111111]' : 'bg-[#111111] text-white';

  return (
    <header
      ref={navbarRef}
      data-theme={navTheme}
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,color] duration-300 ease-out ${
        isDark ? 'bg-[#0A0A0A] border-white/[0.12] text-white' : 'bg-white border-[#E5E7EB] text-[#111111]'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-4">
        <div className="flex items-center min-w-0">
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

          <span aria-hidden="true" className={`hidden lg:block ml-6 h-5 w-px ${isDark ? 'bg-white/[0.14]' : 'bg-[#E5E7EB]'}`} />

          <nav className="hidden lg:flex items-center ml-6 gap-1 font-inter" aria-label="Navigasi Utama">
            {/* Products menu */}
            <div ref={productsRef} className="relative">
              <button
                type="button"
                onClick={() => setProductsOpen((v) => !v)}
                aria-expanded={productsOpen}
                aria-controls="nav-products-menu"
                className={`inline-flex items-center gap-1 h-9 px-2.5 rounded-[8px] text-[13.5px] font-medium whitespace-nowrap transition-colors duration-200 ${
                  productsOpen ? (isDark ? 'text-white bg-white/[0.08]' : 'text-[#111111] bg-[#F3F4F6]') : linkTone
                } ${focusRing}`}
              >
                {products.label}
                <Chevron open={productsOpen} />
              </button>

              {productsOpen && (
                <div
                  id="nav-products-menu"
                  className={`absolute left-0 top-full mt-2 w-[340px] rounded-[14px] border p-2 animate-fadeIn ${panelTone}`}
                >
                  <ul>
                    {products.items.map((item) => {
                      const isCurrent = item.variant === variant;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setProductsOpen(false)}
                            aria-current={isCurrent ? 'page' : undefined}
                            className={`flex items-start gap-3 rounded-[10px] p-3 transition-colors duration-150 ${
                              isDark ? 'hover:bg-white/[0.07]' : 'hover:bg-[#F6F7F9]'
                            } ${isCurrent ? (isDark ? 'bg-white/[0.06]' : 'bg-[#F6F7F9]') : ''} ${focusRing}`}
                          >
                            <span
                              className={`mt-0.5 inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-[7px] font-mono text-[11.5px] font-semibold ${chipTone(item)}`}
                            >
                              {item.chip}
                            </span>
                            <span className="min-w-0">
                              <span className="flex items-center gap-2 text-[14px] font-semibold">
                                {item.name}
                                {isCurrent && (
                                  <span className={`text-[11px] font-medium ${isDark ? 'text-[#A1A1AA]' : 'text-[#6B7280]'}`}>
                                    {copy.current}
                                  </span>
                                )}
                              </span>
                              <span className={`mt-0.5 block text-[12.5px] leading-snug ${isDark ? 'text-[#A1A1AA]' : 'text-[#6B7280]'}`}>
                                {item.desc}
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <Link
                    href="/#sistem"
                    onClick={() => setProductsOpen(false)}
                    className={`mt-1 flex items-center justify-between rounded-[10px] border-t px-3 pb-1.5 pt-3 text-[12.5px] font-medium ${
                      isDark ? 'border-white/[0.1] text-[#D4D4D8] hover:text-white' : 'border-[#F0F1F3] text-[#374151] hover:text-[#111111]'
                    } ${focusRing}`}
                  >
                    {products.all}
                    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              )}
            </div>

            {links.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                className={`inline-flex items-center h-9 px-2.5 rounded-[8px] text-[13.5px] font-medium whitespace-nowrap transition-colors duration-200 ${linkTone} ${focusRing}`}
              />
            ))}
          </nav>
        </div>

        {/* Right: language, then the primary action */}
        <div className="hidden lg:flex items-center gap-1.5 shrink-0 font-inter">
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-haspopup="menu"
              aria-label={copy.langLabel}
              className={`inline-flex items-center gap-1 rounded-[8px] px-2.5 h-9 text-[12.5px] font-medium transition-colors duration-200 ${
                isDark ? 'text-[#D4D4D8] hover:text-white hover:bg-white/[0.08]' : 'text-[#374151] hover:text-[#111111] hover:bg-[#F3F4F6]'
              } ${focusRing}`}
            >
              <svg className="h-3.5 w-3.5 opacity-80" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.3" />
                <path d="M1.8 8h12.4M8 1.8c1.7 1.8 2.5 3.9 2.5 6.2S9.7 12.4 8 14.2C6.3 12.4 5.5 10.3 5.5 8S6.3 3.6 8 1.8Z" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              <span>{lang.toUpperCase()}</span>
              <Chevron open={langOpen} />
            </button>

            {langOpen && (
              <div role="menu" className={`absolute right-0 top-full mt-2 w-[150px] rounded-[10px] border p-1.5 animate-fadeIn ${panelTone}`}>
                {(
                  [
                    ['id', 'ID (Bahasa)'],
                    ['en', 'EN (English)'],
                  ] as const
                ).map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={lang === code}
                    onClick={() => handleSelectLang(code)}
                    className={`w-full flex items-center justify-between rounded-[6px] px-3 py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${
                      isDark ? 'focus-visible:ring-white' : 'focus-visible:ring-[#111111]'
                    } ${
                      lang === code
                        ? isDark
                          ? 'bg-white/[0.12] text-white font-semibold'
                          : 'bg-[#F3F4F6] text-[#111111] font-semibold'
                        : isDark
                          ? 'text-[#A1A1AA] hover:bg-white/[0.08] hover:text-white'
                          : 'text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111111]'
                    }`}
                  >
                    <span>{label}</span>
                    {lang === code && (
                      <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleScheduleDemoClick}
            className={`inline-flex items-center justify-center rounded-[8px] px-4 h-9 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 active:scale-[0.98] ${
              isDark ? 'bg-white text-[#111111] hover:bg-[#E4E4E7]' : 'bg-[#111111] text-white hover:bg-black'
            } ${focusRing}`}
          >
            {copy.cta}
          </button>
        </div>

        {/* Mobile Hamburger (< 1024px) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          aria-controls="nav-mobile-drawer"
          aria-label={mobileMenuOpen ? copy.menuClose : copy.menuOpen}
          className={`lg:hidden inline-flex items-center justify-center gap-1.5 rounded-[8px] border px-3 min-w-[44px] min-h-[44px] transition-colors duration-300 ease-out ${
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
          id="nav-mobile-drawer"
          className={`fixed inset-x-0 top-[64px] bottom-0 z-40 border-t lg:hidden overflow-y-auto transition-colors duration-300 ease-out ${
            isDark ? 'bg-[#0A0A0A] border-white/[0.12]' : 'bg-white border-[#E5E7EB]'
          }`}
        >
          <nav className="flex flex-col px-5 pt-5 pb-8 font-inter" aria-label="Navigasi Mobile">
            <p className={`px-2 pb-2 text-[12.5px] font-semibold ${isDark ? 'text-[#A1A1AA]' : 'text-[#6B7280]'}`}>{products.label}</p>
            <ul className="grid gap-2">
              {products.items.map((item) => {
                const isCurrent = item.variant === variant;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`flex items-start gap-3 rounded-[12px] border p-3.5 min-h-[56px] focus-visible:outline-none focus-visible:ring-2 ${
                        isDark ? 'border-white/[0.12] focus-visible:ring-white' : 'border-[#E5E7EB] focus-visible:ring-[#111111]'
                      } ${isCurrent ? (isDark ? 'bg-white/[0.06]' : 'bg-[#F6F7F9]') : ''}`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-[7px] font-mono text-[11.5px] font-semibold ${chipTone(item)}`}
                      >
                        {item.chip}
                      </span>
                      <span>
                        <span className="flex items-center gap-2 text-[15px] font-semibold">
                          {item.name}
                          {isCurrent && (
                            <span className={`text-[11.5px] font-medium ${isDark ? 'text-[#A1A1AA]' : 'text-[#6B7280]'}`}>{copy.current}</span>
                          )}
                        </span>
                        <span className={`mt-0.5 block text-[13px] leading-snug ${isDark ? 'text-[#A1A1AA]' : 'text-[#6B7280]'}`}>
                          {item.desc}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5">
              {links.map((item) => (
                <NavItem
                  key={item.href}
                  item={item}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3 px-2 text-[16px] font-medium border-b min-h-[48px] flex items-center transition-colors duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 ${
                    isDark ? 'text-white border-white/[0.12] focus-visible:ring-white' : 'text-[#111111] border-[#E5E7EB] focus-visible:ring-[#111111]'
                  }`}
                />
              ))}
            </div>

            <div
              className={`flex items-center justify-between py-4 px-2 border-b transition-colors duration-300 ease-out ${
                isDark ? 'border-white/[0.12]' : 'border-[#E5E7EB]'
              }`}
            >
              <span className={`text-[14px] font-medium ${isDark ? 'text-[#A1A1AA]' : 'text-[#4B5563]'}`}>{copy.langLabel}</span>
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

            <button
              type="button"
              onClick={handleScheduleDemoClick}
              className={`mt-6 w-full inline-flex items-center justify-center rounded-[10px] font-semibold text-[15px] min-h-[48px] px-5 transition-colors duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                isDark
                  ? 'bg-white text-[#111111] hover:bg-[#E4E4E7] focus-visible:ring-white focus-visible:ring-offset-[#0A0A0A]'
                  : 'bg-[#111111] text-white hover:bg-black focus-visible:ring-[#111111]'
              }`}
            >
              {copy.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
