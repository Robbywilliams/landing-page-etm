'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLanding } from './LandingContext';
import LanguageSelector from './LanguageSelector';

const NAV_COPY = {
  id: {
    homeLabel: 'Beranda ETM Indonesia',
    links: [
      { id: 'beranda', label: 'Beranda', href: '#beranda' },
      { id: 'tentang', label: 'Tentang', href: '#tentang' },
      { id: 'keunggulan', label: 'Keunggulan', href: '#keunggulan' },
      { id: 'produk', label: 'Produk', href: '#produk' },
      { id: 'faq', label: 'FAQ', href: '#faq' },
    ],
    cta: 'Hubungi Kami',
    menuLabel: 'Menu',
    closeLabel: 'Tutup',
    menuOpen: 'Buka menu navigasi',
    menuClose: 'Tutup menu navigasi',
    langLabel: 'Bahasa',
  },
  en: {
    homeLabel: 'ETM Indonesia Home',
    links: [
      { id: 'beranda', label: 'Home', href: '#beranda' },
      { id: 'tentang', label: 'About', href: '#tentang' },
      { id: 'keunggulan', label: 'Strengths', href: '#keunggulan' },
      { id: 'produk', label: 'Products', href: '#produk' },
      { id: 'faq', label: 'FAQ', href: '#faq' },
    ],
    cta: 'Contact Us',
    menuLabel: 'Menu',
    closeLabel: 'Close',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    langLabel: 'Language',
  },
} as const;

export default function Navbar() {
  const { lang, setLang, heroReady } = useLanding();
  const copy = NAV_COPY[lang];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [navTheme, setNavTheme] = useState<'light' | 'dark'>('light');
  const [pillRect, setPillRect] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const [isVisible, setIsVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const lastScrollYRef = useRef(0);
  const scrollDeltaRef = useRef(0);
  const lastUserScrollIntentRef = useRef(0);
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Headroom-style auto-hide on real user scroll down (>80px) & auto-reveal on scroll up, plus scroll-spy
  useEffect(() => {
    let rafId = 0;
    const sectionIds = ['beranda', 'tentang', 'keunggulan', 'produk', 'faq'];

    const markUserScrollIntent = () => {
      lastUserScrollIntentRef.current = performance.now();
    };

    const onKeyDownScroll = (e: KeyboardEvent) => {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageDown' ||
        e.key === 'PageUp' ||
        e.key === 'Space' ||
        e.key === ' ' ||
        e.key === 'Home' ||
        e.key === 'End'
      ) {
        markUserScrollIntent();
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const currentY = Math.max(0, window.scrollY);
        const diff = currentY - lastScrollYRef.current;

        // Keep baseline synced without auto-hiding while preloader is active or during synthetic scroll restoration
        const hasRecentUserIntent = performance.now() - lastUserScrollIntentRef.current < 900;

        if (!heroReady || currentY <= 80 || mobileMenuOpen) {
          setIsVisible(true);
          scrollDeltaRef.current = 0;
        } else if (hasRecentUserIntent) {
          if (Math.sign(diff) !== Math.sign(scrollDeltaRef.current)) {
            scrollDeltaRef.current = 0;
          }
          scrollDeltaRef.current += diff;

          if (scrollDeltaRef.current > 14) {
            setIsVisible(false);
            scrollDeltaRef.current = 0;
          } else if (scrollDeltaRef.current < -14) {
            setIsVisible(true);
            scrollDeltaRef.current = 0;
          }
        } else {
          scrollDeltaRef.current = 0;
        }
        lastScrollYRef.current = currentY;

        // Scroll-spy: pick section closest to upper viewport band
        const triggerOffset = 160;
        let currentActive = 'beranda';
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerOffset) {
            currentActive = id;
          }
        }
        setActiveSection((prev) => (prev === currentActive ? prev : currentActive));

        // Adaptive dark/light surface detection based on [data-nav-theme] behind the floating bar
        const probeY = 44;
        const themedEls = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
        let nextTheme: 'light' | 'dark' = 'light';
        for (let i = 0; i < themedEls.length; i++) {
          const r = themedEls[i].getBoundingClientRect();
          if (r.top <= probeY && r.bottom >= probeY) {
            nextTheme = themedEls[i].dataset.navTheme === 'dark' ? 'dark' : 'light';
            break;
          }
        }
        setNavTheme((prev) => (prev === nextTheme ? prev : nextTheme));
      });
    };

    lastScrollYRef.current = window.scrollY;
    scrollDeltaRef.current = 0;
    onScroll();
    window.addEventListener('wheel', markUserScrollIntent, { passive: true });
    window.addEventListener('touchmove', markUserScrollIntent, { passive: true });
    window.addEventListener('pointerdown', markUserScrollIntent, { passive: true });
    window.addEventListener('keydown', onKeyDownScroll, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', markUserScrollIntent);
      window.removeEventListener('touchmove', markUserScrollIntent);
      window.removeEventListener('pointerdown', markUserScrollIntent);
      window.removeEventListener('keydown', onKeyDownScroll);
      window.removeEventListener('scroll', onScroll);
    };
  }, [mobileMenuOpen, heroReady]);

  // Escape closes mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Always clear hover state when navbar hides or browser window loses focus
  useEffect(() => {
    if (!isVisible) {
      setHoveredSection(null);
    }
  }, [isVisible]);

  useEffect(() => {
    const clearHover = () => setHoveredSection(null);
    window.addEventListener('blur', clearHover);
    return () => window.removeEventListener('blur', clearHover);
  }, []);

  // Measure and smoothly glide the ETM underline bar to the hovered or active link
  const indicatorTarget = hoveredSection ?? activeSection;
  useEffect(() => {
    const updatePill = () => {
      const navEl = navRef.current;
      const targetEl = linkRefs.current[indicatorTarget];
      if (!navEl || !targetEl) return;
      const navBox = navEl.getBoundingClientRect();
      const itemBox = targetEl.getBoundingClientRect();
      if (itemBox.width === 0) return;
      setPillRect({
        left: itemBox.left - navBox.left,
        width: itemBox.width,
        ready: true,
      });
    };

    const raf = window.requestAnimationFrame(updatePill);
    window.addEventListener('resize', updatePill, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', updatePill);
    };
  }, [indicatorTarget, lang, isVisible]);

  const handleContactClick = () => {
    setMobileMenuOpen(false);
    setIsVisible(true);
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

  const isDark = navTheme === 'dark';

  const focusRing = isDark
    ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B794F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#13111E]'
    : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3FF5] focus-visible:ring-offset-2 focus-visible:ring-offset-white';

  const showBar = isVisible || mobileMenuOpen;
  const desktopTotal = copy.links.length + 3; // 0: logo, 1..5: links, 6: lang, 7: CTA

  const getItemStyle = (index: number, total = desktopTotal): React.CSSProperties => {
    if (prefersReducedMotion) {
      return {
        opacity: showBar ? 1 : 0,
        transform: 'none',
        transition: 'none',
      };
    }

    if (showBar) {
      const delayMs = 100 + index * 50;
      return {
        opacity: 1,
        transform: 'translateY(0px)',
        transition: `opacity 360ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 360ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
      };
    }

    const reverseIndex = Math.max(0, total - 1 - index);
    const delayMs = reverseIndex * 20;
    return {
      opacity: 0,
      transform: 'translateY(-6px)',
      transition: `opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) ${delayMs}ms, transform 200ms cubic-bezier(0.4, 0, 0.2, 1) ${delayMs}ms`,
    };
  };

  return (
    <>
      {/* Mobile Blurred Backdrop (Matches floating dropdown model) */}
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-[#14102B]/45 backdrop-blur-[2px] lg:hidden animate-fadeIn"
        />
      )}

      <header
        onFocusCapture={() => setIsVisible(true)}
        className="pointer-events-none sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8"
        style={{
          transform: showBar ? 'translateY(0%)' : 'translateY(-115%)',
          opacity: showBar ? 1 : 0,
          transition: prefersReducedMotion
            ? 'none'
            : showBar
              ? 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1) 0ms, opacity 320ms ease 0ms'
              : 'transform 320ms cubic-bezier(0.4, 0, 0.2, 1) 90ms, opacity 240ms ease 90ms',
        }}
      >
        <div className="relative mx-auto max-w-6xl">
          {/* ═══ FLOATING ROUNDED CARD BAR (ADAPTIVE LIGHT / DARK OBSIDIAN) ═══ */}
          <div
            data-nav-surface={isDark ? 'dark' : 'light'}
            className={`${
              showBar ? 'pointer-events-auto' : 'pointer-events-none'
            } flex items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 transition-[background-color,border-color,box-shadow] duration-300 sm:px-6 lg:gap-4 ${
              isDark
                ? 'border-white/15 bg-[#13111E]/95 shadow-[0_14px_38px_rgba(0,0,0,0.52)] backdrop-blur-md'
                : 'border-[#14102B]/15 bg-white shadow-md'
            }`}
          >
            {/* Left: ETM Indonesia Brand Lockup (Index 0) */}
            <div className="shrink-0 will-change-[transform,opacity]" style={getItemStyle(0)}>
              <Link
                href="#beranda"
                onClick={() => setActiveSection('beranda')}
                aria-label={copy.homeLabel}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg transition-colors duration-200 ${
                  isDark ? 'text-white' : 'text-[#14102B]'
                } ${focusRing}`}
              >
                <svg
                  viewBox="0 0 455 305"
                  className={`h-[20px] sm:h-[22px] w-auto shrink-0 transition-colors duration-200 ${
                    isDark ? 'text-white' : 'text-[#14102B]'
                  }`}
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M 74 102 L 122 46 C 138 28 152 25 176 25 L 425 26 C 428 26 429 28 426 31 L 389 75 C 374 91 360 93 336 93 L 140 94 C 110 95 88 99 74 102 Z" />
                  <path d="M 23 193 L 64 144 C 79 128 92 125 114 125 L 356 126 C 359 126 360 128 357 131 L 321 174 C 306 190 293 193 271 193 L 23 193 Z" />
                  <path d="M 92 224 L 435 224 C 438 224 439 226 436 229 L 398 274 C 383 287 370 289 348 289 L 92 289 C 72 289 59 275 59 256.5 C 59 238 72 224 92 224 Z" />
                </svg>
                <span
                  className={`font-display font-bold text-[15px] sm:text-[16px] tracking-[-0.025em] transition-colors duration-200 ${
                    isDark ? 'text-white' : 'text-[#14102B]'
                  }`}
                >
                  ETM Indonesia
                </span>
              </Link>
            </div>

            {/* Center: Flat Navigation Links with ETM Underline Indicator & Kinetic Letter Hover (Indices 1..5) */}
            <nav
              ref={navRef}
              aria-label="Navigasi utama"
              onPointerLeave={() => setHoveredSection(null)}
              className="relative hidden items-center gap-0.5 lg:flex lg:gap-1 font-sans"
            >
              {/* Clean ETM Brand Underline Indicator */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1.5 left-0 flex justify-center"
                style={{
                  width: pillRect.width,
                  transform: `translate3d(${pillRect.left}px, 0, 0)`,
                  opacity: pillRect.ready && showBar ? 1 : 0,
                  transition: prefersReducedMotion
                    ? 'none'
                    : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease',
                }}
              >
                <span
                  className={`h-[2.5px] rounded-full transition-all duration-200 ${
                    isDark ? 'bg-[#9A7CFF]' : 'bg-[#6C3FF5]'
                  } ${hoveredSection ? 'w-6' : 'w-5'}`}
                />
              </span>

              {copy.links.map((item, idx) => {
                const isActive = activeSection === item.id;
                const chars = Array.from(item.label);
                return (
                  <div
                    key={item.id}
                    className="relative z-10 will-change-[transform,opacity]"
                    style={getItemStyle(idx + 1)}
                  >
                    <a
                      ref={(el) => {
                        linkRefs.current[item.id] = el;
                      }}
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') {
                          setHoveredSection(item.id);
                        }
                      }}
                      onClick={(e) => {
                        setActiveSection(item.id);
                        setHoveredSection(null);
                        e.currentTarget.blur();
                      }}
                      className={`etm-kinetic-link ${
                        isDark ? 'etm-kinetic-link-dark' : ''
                      } inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl px-3.5 text-sm transition-colors duration-200 ${focusRing} ${
                        isDark
                          ? isActive
                            ? 'font-semibold text-white'
                            : 'font-medium text-white/80'
                          : isActive
                            ? 'font-semibold text-[#14102B]'
                            : 'font-medium text-[#14102B]/85'
                      }`}
                    >
                      <span className="sr-only">{item.label}</span>
                      <span className="etm-kinetic-text" aria-hidden="true">
                        {chars.map((ch, charIdx) => (
                          <span
                            key={`${item.id}-${charIdx}`}
                            className="etm-kinetic-char"
                            style={{ '--char-index': charIdx } as React.CSSProperties}
                          >
                            <span className="etm-kinetic-char-top">
                              {ch === ' ' ? '\u00A0' : ch}
                            </span>
                            <span className="etm-kinetic-char-bottom">
                              {ch === ' ' ? '\u00A0' : ch}
                            </span>
                          </span>
                        ))}
                      </span>
                    </a>
                  </div>
                );
              })}
            </nav>

            {/* Right: Expanding Language Selector + Solid Pill CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <div
                className="relative z-30 will-change-[transform,opacity]"
                style={getItemStyle(copy.links.length + 1)}
              >
                <LanguageSelector
                  lang={lang}
                  onSelect={setLang}
                  variant="desktop"
                  forceClose={!isVisible}
                  theme={navTheme}
                />
              </div>

              <div
                className="will-change-[transform,opacity]"
                style={getItemStyle(copy.links.length + 2)}
              >
                <button
                  type="button"
                  onClick={handleContactClick}
                  className={`etm-nav-btn inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full border px-5 text-sm font-semibold cursor-pointer ${focusRing} ${
                    isDark
                      ? 'etm-nav-btn-light-on-dark border-white bg-white text-[#14102B]'
                      : 'etm-nav-btn-primary border-[#14102B] bg-[#14102B] text-white'
                  }`}
                >
                  {copy.cta}
                </button>
              </div>
            </div>

            {/* Mobile & Tablet Menu Trigger (< 1024px, Index 1 of 2) */}
            <div className="lg:hidden will-change-[transform,opacity]" style={getItemStyle(1, 2)}>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? copy.menuClose : copy.menuOpen}
                className={`etm-nav-btn inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-xl border px-3 text-sm font-semibold cursor-pointer ${focusRing} ${
                  isDark
                    ? 'etm-nav-btn-dark border-white/20 bg-white/[0.06] text-white'
                    : 'etm-nav-btn-outline border-[#14102B]/20 bg-white text-[#14102B]'
                }`}
              >
                {mobileMenuOpen ? (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>{copy.closeLabel}</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <span>{copy.menuLabel}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* ═══ MOBILE & TABLET FLOATING DROPDOWN CARD (< 1024px) ═══ */}
          {mobileMenuOpen && (
            <div
              className={`pointer-events-auto absolute inset-x-0 top-full z-50 mt-2 rounded-2xl border px-4 pb-5 pt-3 shadow-2xl lg:hidden animate-fadeIn ${
                isDark
                  ? 'border-white/15 bg-[#13111E] text-white'
                  : 'border-[#14102B]/15 bg-white text-[#14102B]'
              }`}
            >
              <nav className="space-y-1 font-sans" aria-label="Navigasi Mobile">
                {copy.links.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => {
                        setActiveSection(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex min-h-[44px] items-center rounded-lg px-3 text-base transition-colors ${focusRing} ${
                        isDark
                          ? isActive
                            ? 'bg-white/10 font-semibold text-white'
                            : 'font-medium text-white/85 hover:bg-white/[0.06] hover:text-[#C4B5FD]'
                          : isActive
                            ? 'bg-[#14102B]/10 font-semibold text-[#14102B]'
                            : 'font-medium text-[#14102B] hover:bg-[#14102B]/5 hover:text-[#6C3FF5]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              {/* Expanding Language Selector inside Mobile Card */}
              <LanguageSelector lang={lang} onSelect={setLang} variant="mobile" theme={navTheme} />

              {/* Bottom Full-Width Pill CTA */}
              <div className={`mt-4 border-t pt-4 ${isDark ? 'border-white/15' : 'border-[#14102B]/15'}`}>
                <button
                  type="button"
                  onClick={handleContactClick}
                  className={`etm-nav-btn inline-flex min-h-[48px] w-full items-center justify-center rounded-full border px-5 text-base font-semibold cursor-pointer ${focusRing} ${
                    isDark
                      ? 'etm-nav-btn-light-on-dark border-white bg-white text-[#14102B]'
                      : 'etm-nav-btn-primary border-[#14102B] bg-[#14102B] text-white'
                  }`}
                >
                  {copy.cta}
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
