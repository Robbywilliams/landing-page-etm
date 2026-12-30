'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { useLanding } from './LandingContext';
import EtmProductBackdrop3D from './EtmProductBackdrop3D';

interface ProductSlot {
  id: 'coad' | 'slot-02' | 'slot-03' | 'slot-04';
  step: string;
  header: string;
  isLaunched: boolean;
  category?: string;
  body: string;
  statusLabel?: string;
  startX: number;
  startRotate: number;
}

const COPY = {
  id: {
    eyebrow: 'Produk ETM Indonesia',
    headline: 'Sistem yang kami bangun untuk bisnis Anda.',
    cursorCta: 'Buka coadgym.com',
    cardAria: 'Kunjungi situs resmi COAD Sistem Manajemen Gym di coadgym.com (membuka tab baru)',
    screenAlt: 'Tampilan beranda aplikasi COAD V2 Sistem Manajemen Gym dari ETM Indonesia',
    redactedAlt: 'Slot produk ETM Indonesia yang belum diluncurkan',
    slots: [
      {
        id: 'coad',
        step: '01',
        header: '01 · COAD',
        isLaunched: true,
        category: 'Sistem Manajemen Gym',
        body: 'Sistem manajemen gym untuk mengelola member, check-in QR, Personal Trainer, kasir POS, dan laporan keuangan dalam satu aplikasi.',
        startX: 0,
        startRotate: 0,
      },
      {
        id: 'slot-02',
        step: '02',
        header: '02 · *****',
        isLaunched: false,
        body: '*****',
        statusLabel: 'Segera hadir',
        startX: -25,
        startRotate: 5.5,
      },
      {
        id: 'slot-03',
        step: '03',
        header: '03 · *****',
        isLaunched: false,
        body: '*****',
        statusLabel: 'Segera hadir',
        startX: 25,
        startRotate: -5.5,
      },
      {
        id: 'slot-04',
        step: '04',
        header: '04 · *****',
        isLaunched: false,
        body: '*****',
        statusLabel: 'Segera hadir',
        startX: -24,
        startRotate: 5,
      },
    ] as ProductSlot[],
  },
  en: {
    eyebrow: 'Products by ETM Indonesia',
    headline: 'Systems we build for your business.',
    cursorCta: 'Open coadgym.com',
    cardAria: 'Visit official COAD Gym Management System website at coadgym.com (opens in a new tab)',
    screenAlt: 'COAD V2 Gym Management System live dashboard screen built by ETM Indonesia',
    redactedAlt: 'Upcoming ETM Indonesia product slot',
    slots: [
      {
        id: 'coad',
        step: '01',
        header: '01 · COAD',
        isLaunched: true,
        category: 'Gym Management System',
        body: 'Gym management system for members, QR check-in, Personal Trainer sessions, POS cashier, and financial reports in one place.',
        startX: 0,
        startRotate: 0,
      },
      {
        id: 'slot-02',
        step: '02',
        header: '02 · *****',
        isLaunched: false,
        body: '*****',
        statusLabel: 'Coming soon',
        startX: -25,
        startRotate: 5.5,
      },
      {
        id: 'slot-03',
        step: '03',
        header: '03 · *****',
        isLaunched: false,
        body: '*****',
        statusLabel: 'Coming soon',
        startX: 25,
        startRotate: -5.5,
      },
      {
        id: 'slot-04',
        step: '04',
        header: '04 · *****',
        isLaunched: false,
        body: '*****',
        statusLabel: 'Coming soon',
        startX: -24,
        startRotate: 5,
      },
    ] as ProductSlot[],
  },
} as const;

// WCAG AA verified header luminance stops (all >= 5.52:1 against #120E24 dark text)
const HEADER_RGB_STOPS: [number, number, number][] = [
  [245, 243, 250], // depth 0 (front-most active): #F5F3FA (17.13:1)
  [203, 199, 217], // depth 1: #CBC7D9 (11.41:1)
  [169, 164, 186], // depth 2: #A9A4BA (7.82:1)
  [141, 136, 159], // depth 3 (back-most): #8D889F (5.52:1)
];

function lerpHeaderBg(depth: number): string {
  const clamped = Math.max(0, Math.min(3, depth));
  const idx = Math.floor(clamped);
  const next = Math.min(3, idx + 1);
  const frac = clamped - idx;
  const [r1, g1, b1] = HEADER_RGB_STOPS[idx];
  const [r2, g2, b2] = HEADER_RGB_STOPS[next];
  const r = Math.round(r1 + (r2 - r1) * frac);
  const g = Math.round(g1 + (g2 - g1) * frac);
  const b = Math.round(b1 + (b2 - b1) * frac);
  return `rgb(${r}, ${g}, ${b})`;
}

// Arrival windows inside scroll progress 0..1
const ARRIVAL_WINDOWS: [number, number][] = [
  [0, 0],
  [0.05, 0.35],
  [0.37, 0.67],
  [0.69, 0.94],
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 2.6);
}

/**
 * Redacted geometric bar motif inspired by Raineira's "Product / Real Build" upcoming rows,
 * rendered in ETM's platinum-violet monochrome palette.
 */
function RedactedProductBars({ variant }: { variant: number }) {
  return (
    <div
      className="inline-flex items-stretch gap-1.5 h-10 sm:h-11 select-none"
      aria-hidden="true"
    >
      <span className="w-1 rounded-[1px] bg-[#6C3FF5]/55" />
      <span className="w-2.5 rounded-[1px] bg-[#A78BFA]/70" />
      <span
        className={`rounded-[1px] bg-[#D8D0F5]/85 ${
          variant === 1 ? 'w-8' : variant === 2 ? 'w-12' : 'w-6'
        }`}
      />
      <span
        className={`rounded-[1px] bg-[#F5F3FA] ${
          variant === 1 ? 'w-16 sm:w-20' : variant === 2 ? 'w-14 sm:w-16' : 'w-20 sm:w-24'
        }`}
      />
      <span className="w-2.5 rounded-[1px] bg-[#A78BFA]/70" />
      <span className="w-1 rounded-[1px] bg-[#6C3FF5]/55" />
    </div>
  );
}

export default function EtmProductsSection() {
  const { lang, isAnimationsPaused } = useLanding();
  const copy = COPY[lang];

  const runwayRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([null, null, null, null]);
  const headerRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const cursorPillRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const backdropKickRef = useRef<(() => void) | null>(null);

  const cursorStateRef = useRef({
    visible: false,
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    rafId: 0 as number,
  });

  const [reducedMotion, setReducedMotion] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const motionDisabled = reducedMotion || isAnimationsPaused;

  useEffect(() => {
    if (motionDisabled) return;

    let rafId = 0;
    let lastP = -1;
    let isInView = true;

    const updateDeck = () => {
      rafId = 0;
      if (!isInView) return;
      const runway = runwayRef.current;
      if (!runway) return;

      const rect = runway.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const travel = Math.max(1, runway.offsetHeight - vh);
      const p = clamp01(-rect.top / travel);
      scrollProgressRef.current = p;

      if (Math.abs(p - lastP) < 0.0004) return;
      lastP = p;

      backdropKickRef.current?.();

      const isDesktop = window.innerWidth >= 1024;
      const xMult = isDesktop ? 1 : 0.55;
      const rotMult = isDesktop ? 1 : 0.65;
      const flyDistance = isDesktop ? 650 : 520;

      const arrivals = [1, 0, 0, 0];
      for (let i = 1; i < 4; i++) {
        const [start, end] = ARRIVAL_WINDOWS[i];
        const raw = clamp01((p - start) / (end - start));
        arrivals[i] = easeOutCubic(raw);
      }

      for (let i = 0; i < 4; i++) {
        const cardEl = cardRefs.current[i];
        const headerEl = headerRefs.current[i];
        const spec = copy.slots[i];

        if (cardEl && i > 0) {
          const rem = 1 - arrivals[i];
          const txPct = spec.startX * xMult * rem;
          const tyPx = flyDistance * rem;
          const rotDeg = spec.startRotate * rotMult * rem;
          cardEl.style.transform = `translate3d(${txPct.toFixed(2)}%, ${tyPx.toFixed(
            1
          )}px, 0) rotate(${rotDeg.toFixed(2)}deg)`;
        } else if (cardEl && i === 0) {
          cardEl.style.transform = 'translate3d(0, 0, 0)';
        }

        if (headerEl) {
          let depthBehind = 0;
          for (let k = i + 1; k < 4; k++) {
            depthBehind += arrivals[k];
          }
          headerEl.style.backgroundColor = lerpHeaderBg(depthBehind);
        }
      }
    };

    const schedule = () => {
      if (!isInView) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateDeck);
      }
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && runwayRef.current) {
      io = new IntersectionObserver(
        (entries) => {
          isInView = Boolean(entries[0]?.isIntersecting);
          if (isInView) {
            lastP = -1;
            schedule();
          }
        },
        { rootMargin: '160px 0px' }
      );
      io.observe(runwayRef.current);
    }

    updateDeck();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (io) io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [motionDisabled, copy.slots]);

  // Auto-hide floating cursor pill when scrolling so it never lingers off-card
  useEffect(() => {
    const onScrollHide = () => {
      if (cursorStateRef.current.visible) {
        cursorStateRef.current.visible = false;
        setCursorVisible(false);
      }
    };
    window.addEventListener('scroll', onScrollHide, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollHide);
      if (cursorStateRef.current.rafId) {
        window.cancelAnimationFrame(cursorStateRef.current.rafId);
        cursorStateRef.current.rafId = 0;
      }
    };
  }, []);

  const animateCursorPill = () => {
    const cs = cursorStateRef.current;
    const pill = cursorPillRef.current;
    if (!pill) {
      cs.rafId = 0;
      return;
    }

    const lerp = motionDisabled ? 1 : 0.24;
    cs.curX += (cs.targetX - cs.curX) * lerp;
    cs.curY += (cs.targetY - cs.curY) * lerp;
    pill.style.transform = `translate3d(${(cs.curX + 16).toFixed(1)}px, ${(cs.curY + 18).toFixed(
      1
    )}px, 0)`;

    const dist = Math.abs(cs.targetX - cs.curX) + Math.abs(cs.targetY - cs.curY);
    if (cs.visible && dist > 0.4) {
      cs.rafId = window.requestAnimationFrame(animateCursorPill);
    } else {
      cs.rafId = 0;
    }
  };

  const handleCoadPointerEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === 'touch') return;
    const cs = cursorStateRef.current;
    cs.targetX = e.clientX;
    cs.targetY = e.clientY;
    cs.curX = e.clientX;
    cs.curY = e.clientY;
    cs.visible = true;
    setCursorVisible(true);
    if (cursorPillRef.current) {
      cursorPillRef.current.style.transform = `translate3d(${(e.clientX + 16).toFixed(1)}px, ${(
        e.clientY + 18
      ).toFixed(1)}px, 0)`;
    }
  };

  const handleCoadPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === 'touch') return;
    const cs = cursorStateRef.current;
    cs.targetX = e.clientX;
    cs.targetY = e.clientY;
    if (!cs.visible) {
      cs.curX = e.clientX;
      cs.curY = e.clientY;
      cs.visible = true;
      setCursorVisible(true);
    }
    if (!cs.rafId) {
      cs.rafId = window.requestAnimationFrame(animateCursorPill);
    }
  };

  const handleCoadPointerLeave = () => {
    const cs = cursorStateRef.current;
    cs.visible = false;
    setCursorVisible(false);
    if (cs.rafId) {
      window.cancelAnimationFrame(cs.rafId);
      cs.rafId = 0;
    }
  };

  const renderCardHeader = (slot: ProductSlot, idx: number, bindRef: boolean) => (
    <div
      ref={
        bindRef
          ? (el) => {
              headerRefs.current[idx] = el;
            }
          : undefined
      }
      style={{ backgroundColor: 'rgb(245, 243, 250)' }}
      className="h-[50px] sm:h-[58px] lg:h-[62px] px-5 sm:px-6 flex items-center justify-between text-[#120E24] select-none"
    >
      <span className="w-2 h-2 rounded-full bg-[#120E24] shrink-0" aria-hidden="true" />
      <span
        className={`font-display font-bold text-[15px] sm:text-[17px] lg:text-[19px] tracking-[0.06em] text-[#120E24] truncate px-3 ${
          slot.isLaunched ? '' : 'font-mono'
        }`}
      >
        {slot.header}
      </span>
      {slot.isLaunched ? (
        <svg
          className="w-4 h-4 text-[#120E24] shrink-0 transition-transform duration-200 group-hover/deck-card:translate-x-0.5 group-hover/deck-card:-translate-y-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.3}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7V15" />
        </svg>
      ) : (
        <span className="w-2 h-2 rounded-full bg-[#120E24] shrink-0" aria-hidden="true" />
      )}
    </div>
  );

  const renderCardBody = (slot: ProductSlot, idx: number, compact = false) => {
    const bodyHeightClass = compact
      ? 'min-h-[290px] p-5 sm:p-6'
      : 'h-[340px] sm:h-[372px] lg:h-[400px] p-5 sm:p-6 lg:p-7';

    if (slot.isLaunched) {
      return (
        <div
          className={`${bodyHeightClass} flex flex-col items-center justify-center text-center bg-[#120F1D] px-7 sm:px-10`}
        >
          <Image
            src="/brand/coad-logo-white.png"
            alt="Logo COAD"
            width={751}
            height={129}
            className="h-[34px] sm:h-[40px] w-auto object-contain transition-transform duration-300 group-hover/deck-card:scale-[1.03]"
            style={{ width: 'auto' }}
            unoptimized
          />

          <p className="mt-8 text-[15.5px] sm:text-[18px] leading-[1.65] text-[#ECE9F7] max-w-[390px] text-balance">
            {slot.body}
          </p>
        </div>
      );
    }

    return (
      <div
        className={`${bodyHeightClass} flex flex-col items-center justify-center text-center bg-[#120F1D] gap-5`}
      >
        <span className="font-mono text-[13px] tracking-[0.22em] text-[#B7B2C9]">
          {slot.step}
        </span>

        <RedactedProductBars variant={idx} />

        <div className="space-y-1.5">
          <p className="font-mono text-[18px] sm:text-[21px] tracking-[0.35em] text-[#DDD9EC] pl-[0.35em]">
            {slot.body}
          </p>
          <p className="text-[13px] font-medium text-[#B7B2C9]">{slot.statusLabel}</p>
        </div>
      </div>
    );
  };

  return (
    <section
      id="produk"
      data-nav-theme="dark"
      className="relative w-full bg-[#0B0A10] text-white border-t border-white/10 scroll-mt-16 pb-16 sm:pb-24"
    >
      {/* Clean Centered Section Header Above Deck */}
      <div className="max-w-[760px] mx-auto px-4 sm:px-6 pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8 text-center">
        <p className="text-[13px] font-semibold tracking-wide text-[#B794F6] mb-3">
          {copy.eyebrow}
        </p>
        <h2 className="font-display font-semibold text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.1] tracking-[-0.03em] text-white text-balance">
          {copy.headline}
        </h2>
      </div>

      {motionDisabled ? (
        /* Reduced Motion Fallback: Static Centered 2x2 Grid */
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {copy.slots.map((slot, idx) =>
              slot.isLaunched ? (
                <a
                  key={slot.id}
                  href={siteConfig.coad.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.cardAria}
                  onPointerEnter={handleCoadPointerEnter}
                  onPointerMove={handleCoadPointerMove}
                  onPointerLeave={handleCoadPointerLeave}
                  className="group/deck-card block rounded-[14px] overflow-hidden border border-white/25 bg-[#120F1D] cursor-pointer hover:border-[#B794F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B794F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0A10]"
                >
                  {renderCardHeader(slot, idx, false)}
                  {renderCardBody(slot, idx, true)}
                </a>
              ) : (
                <article
                  key={slot.id}
                  aria-label={`${slot.step} - ${slot.statusLabel}`}
                  className="rounded-[14px] overflow-hidden border border-white/18 bg-[#120F1D]"
                >
                  {renderCardHeader(slot, idx, false)}
                  {renderCardBody(slot, idx, true)}
                </article>
              )
            )}
          </div>
        </div>
      ) : (
        /* Pure Centered Scroll-Stacking Product Deck + Scroll-Driven 3D Geometric Backdrop */
        <div ref={runwayRef} className="relative w-full h-[250vh] lg:h-[300vh]">
          <div className="sticky top-0 h-[100dvh] lg:h-screen w-full overflow-x-clip overflow-y-hidden flex items-center justify-center px-4 sm:px-6 pt-14 lg:pt-16">
            <EtmProductBackdrop3D
              progressRef={scrollProgressRef}
              motionDisabled={motionDisabled}
              kickRef={backdropKickRef}
            />
            <div className="relative z-10 w-full max-w-[450px] sm:max-w-[510px] lg:max-w-[540px] h-[540px] sm:h-[604px] lg:h-[648px]">
              {copy.slots.map((slot, idx) => {
                const topClass =
                  idx === 0
                    ? 'top-0'
                    : idx === 1
                      ? 'top-[50px] sm:top-[58px] lg:top-[62px]'
                      : idx === 2
                        ? 'top-[100px] sm:top-[116px] lg:top-[124px]'
                        : 'top-[150px] sm:top-[174px] lg:top-[186px]';

                const sharedStyle: React.CSSProperties = {
                  zIndex: 10 + idx,
                  transform:
                    idx === 0
                      ? 'translate3d(0, 0, 0)'
                      : `translate3d(${slot.startX}%, 650px, 0) rotate(${slot.startRotate}deg)`,
                };

                if (slot.isLaunched) {
                  return (
                    <a
                      key={slot.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      href={siteConfig.coad.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={copy.cardAria}
                      onPointerEnter={handleCoadPointerEnter}
                      onPointerMove={handleCoadPointerMove}
                      onPointerLeave={handleCoadPointerLeave}
                      style={sharedStyle}
                      className={`group/deck-card absolute left-0 right-0 ${topClass} block rounded-[14px] overflow-hidden border border-white/25 bg-[#120F1D] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.82)] will-change-transform cursor-pointer transition-[border-color] duration-200 hover:border-[#B794F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B794F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0A10]`}
                    >
                      {renderCardHeader(slot, idx, true)}
                      {renderCardBody(slot, idx, false)}
                    </a>
                  );
                }

                return (
                  <article
                    key={slot.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    aria-label={`${slot.step} - ${copy.redactedAlt} (${slot.statusLabel})`}
                    style={sharedStyle}
                    className={`absolute left-0 right-0 ${topClass} block rounded-[14px] overflow-hidden border border-white/20 bg-[#120F1D] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.82)] will-change-transform`}
                  >
                    {renderCardHeader(slot, idx, true)}
                    {renderCardBody(slot, idx, false)}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Floating Desktop Hover Cursor Tag for COAD Card */}
      <div
        ref={cursorPillRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-50 hidden lg:inline-flex items-center gap-1.5 rounded-full bg-white text-[#120E24] border border-black/10 px-4 py-2 text-[13px] font-semibold shadow-[0_14px_32px_-8px_rgba(0,0,0,0.65)] will-change-transform transition-opacity duration-150 ${
          cursorVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span>{copy.cursorCta}</span>
        <svg
          className="w-3.5 h-3.5 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.3}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7V15" />
        </svg>
      </div>
    </section>
  );
}
