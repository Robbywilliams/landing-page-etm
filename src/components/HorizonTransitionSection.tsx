'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { useLanding } from './LandingContext';

interface ArchitecturePillar {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const PILLARS_ID: ArchitecturePillar[] = [
  {
    id: 'web-based',
    title: 'Berbasis web, akses fleksibel',
    description:
      'Langsung dibuka dari browser laptop maupun tablet kasir tanpa instalasi rumit di tiap perangkat.',
    icon: (
      <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.65} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
  {
    id: 'realtime',
    title: 'Sinkronisasi real-time',
    description:
      'Perubahan data dari front-desk, kasir, hingga admin langsung terbaca serentak di seluruh akun tim.',
    icon: (
      <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.65} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
  },
  {
    id: 'permissions',
    title: 'Hak akses sesuai peran',
    description:
      'Pemilik, manajer, dan staf hanya melihat menu serta data yang relevan dengan tanggung jawabnya.',
    icon: (
      <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.65} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
  },
  {
    id: 'ecosystem',
    title: 'Siap terhubung ke ekosistem',
    description:
      'Struktur modular memudahkan integrasi pembayaran digital, notifikasi pesan, maupun perangkat akses.',
    icon: (
      <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.65} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 0 0 2.25-2.25V6a2.25 2.25 0 0 0-2.25-2.25H6A2.25 2.25 0 0 0 3.75 6v2.25A2.25 2.25 0 0 0 6 10.5Zm0 9.75h2.25A2.25 2.25 0 0 0 10.5 18v-2.25a2.25 2.25 0 0 0-2.25-2.25H6a2.25 2.25 0 0 0-2.25 2.25V18A2.25 2.25 0 0 0 6 20.25Zm9.75-9.75H18a2.25 2.25 0 0 0 2.25-2.25V6A2.25 2.25 0 0 0 18 3.75h-2.25A2.25 2.25 0 0 0 13.5 6v2.25a2.25 2.25 0 0 0 2.25 2.25Z" />
      </svg>
    ),
  },
];

const PILLARS_EN: ArchitecturePillar[] = [
  {
    id: 'web-based',
    title: 'Web-based, zero friction',
    description:
      'Runs directly in desktop and counter browsers without heavy local installations on every device.',
    icon: PILLARS_ID[0].icon,
  },
  {
    id: 'realtime',
    title: 'Real-time synchronization',
    description:
      'Updates from front-desk, cashier, and admin reflect immediately across every connected team account.',
    icon: PILLARS_ID[1].icon,
  },
  {
    id: 'permissions',
    title: 'Role-based permissions',
    description:
      'Owners, managers, and staff see only the controls and operational records tied to their duties.',
    icon: PILLARS_ID[2].icon,
  },
  {
    id: 'ecosystem',
    title: 'Built for integration',
    description:
      'Modular structure connects cleanly with digital payments, messaging notices, and access devices.',
    icon: PILLARS_ID[3].icon,
  },
];

interface FallingBeam {
  left: string;
  height: number;
  duration: string;
  delay: string;
  opacity: number;
}

const FALLING_BEAMS: FallingBeam[] = [
  { left: '6%', height: 120, duration: '5.4s', delay: '-1.2s', opacity: 0.24 },
  { left: '14%', height: 165, duration: '4.2s', delay: '-3.1s', opacity: 0.36 },
  { left: '23%', height: 110, duration: '6.1s', delay: '-0.5s', opacity: 0.22 },
  { left: '32%', height: 180, duration: '4.8s', delay: '-2.4s', opacity: 0.34 },
  { left: '41%', height: 135, duration: '5.7s', delay: '-4.0s', opacity: 0.26 },
  { left: '51%', height: 190, duration: '4.0s', delay: '-1.8s', opacity: 0.40 },
  { left: '60%', height: 125, duration: '6.4s', delay: '-3.6s', opacity: 0.24 },
  { left: '69%', height: 170, duration: '4.5s', delay: '-0.9s', opacity: 0.36 },
  { left: '78%', height: 145, duration: '5.2s', delay: '-2.9s', opacity: 0.30 },
  { left: '86%', height: 160, duration: '4.6s', delay: '-4.3s', opacity: 0.32 },
  { left: '93%', height: 115, duration: '5.9s', delay: '-1.5s', opacity: 0.24 },
];

export default function HorizonTransitionSection() {
  const { lang, isAnimationsPaused } = useLanding();
  const pillars = lang === 'en' ? PILLARS_EN : PILLARS_ID;
  const uid = useId();
  const clipAboveId = `etm-dome-above-${uid}`;
  const rimGradId = `etm-dome-grad-${uid}`;

  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  // Smooth 60fps scroll-linked reveal (hidden before entering, emerges from blur as section arrives)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncReduced = () => {
      const paused = mq.matches || isAnimationsPaused;
      setReducedMotion(paused);
      if (paused) setScrollProgress(1);
    };
    syncReduced();
    mq.addEventListener('change', syncReduced);

    if (mq.matches || isAnimationsPaused) {
      return () => mq.removeEventListener('change', syncReduced);
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.78;
      const end = vh * 0.06;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setScrollProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener('change', syncReduced);
    };
  }, [isAnimationsPaused]);

  // Continuous scroll-driven reveal values
  const titleProgress = reducedMotion
    ? 1
    : Math.min(1, Math.max(0, (scrollProgress - 0.14) / 0.54));
  const eyebrowProgress = reducedMotion
    ? 1
    : Math.min(1, Math.max(0, (scrollProgress - 0.24) / 0.48));
  const titleBlur = (1 - titleProgress) * 11;
  const titleOffsetY = (1 - titleProgress) * 26;
  const titleScale = 0.965 + titleProgress * 0.035;

  // Sweeping ETM horizon rim: ignites from 0% on entry -> 100% full arch
  const litLength = reducedMotion ? 100 : Math.min(100, Math.max(0, scrollProgress * 104));
  const rimVisible = litLength > 0.5;
  const spotShiftX = reducedMotion ? 0 : -20 + scrollProgress * 40;

  return (
    <section
      id="arsitektur"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#09090B] text-white font-sans scroll-mt-16 border-t border-white/[0.08]"
    >
      {/* Framed Architectural Container with Crisp Vertical Rail Borders */}
      <div className="relative mx-auto max-w-[1360px] border-x border-white/[0.08]">
        {/* ═══ UPPER STAGE: FLUTED OBSIDIAN SKY + FALLING BEAMS + MONUMENTAL HEADLINE + RISING PLATINUM DOME ═══ */}
        <div className="relative overflow-hidden pt-24 sm:pt-32 lg:pt-40">
          {/* Fine 8px vertical architectural flute lines in crisp cool silver */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.038) 0px, rgba(255,255,255,0.038) 1px, transparent 1px, transparent 8px)',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,1) 55%, rgba(0,0,0,0.9) 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,1) 55%, rgba(0,0,0,0.9) 100%)',
            }}
          />

          {/* Subtle falling vertical platinum-white light streaks tucked behind the solid dome */}
          {!reducedMotion && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[2]">
              {FALLING_BEAMS.map((beam, idx) => (
                <span
                  key={idx}
                  className="etm-sky-beam absolute top-0 w-px"
                  style={{
                    left: beam.left,
                    height: `${beam.height}px`,
                    animationDuration: beam.duration,
                    animationDelay: beam.delay,
                    background: `linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(226,232,240,${(beam.opacity * 0.5).toFixed(2)}) 62%, rgba(255,255,255,${beam.opacity.toFixed(2)}) 100%)`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Centered Monumental Display Headline (hidden before entering, emerges from blur on scroll) */}
          <div className="relative z-20 mx-auto max-w-[980px] px-4 sm:px-6 text-center pb-8 sm:pb-12">
            <p
              className="text-[13.5px] sm:text-[15px] font-medium tracking-[-0.01em] text-[#A1A1AA] will-change-[opacity,transform,filter]"
              style={{
                opacity: eyebrowProgress,
                filter: eyebrowProgress > 0.98 ? 'none' : `blur(${((1 - eyebrowProgress) * 6).toFixed(2)}px)`,
                transform: `translate3d(0, ${((1 - eyebrowProgress) * 14).toFixed(1)}px, 0)`,
                transition: reducedMotion ? 'none' : 'opacity 140ms linear, filter 140ms linear, transform 160ms linear',
              }}
            >
              {lang === 'en'
                ? 'ETM Indonesia Technology Foundation'
                : 'Fondasi Teknologi ETM Indonesia'}
            </p>
            <h2
              className="mt-3 font-display text-[36px] sm:text-[54px] lg:text-[68px] font-semibold tracking-[-0.038em] leading-[1.06] text-white text-balance will-change-[opacity,transform,filter]"
              style={{
                opacity: titleProgress,
                filter: titleBlur <= 0.15 ? 'none' : `blur(${titleBlur.toFixed(2)}px)`,
                transform: `translate3d(0, ${titleOffsetY.toFixed(1)}px, 0) scale(${titleScale.toFixed(4)})`,
                transition: reducedMotion ? 'none' : 'opacity 140ms linear, filter 140ms linear, transform 160ms linear',
              }}
            >
              {lang === 'en'
                ? 'One Architecture, Built for Control.'
                : 'Satu Arsitektur, Semua Terkendali.'}
            </h2>
          </div>

          {/* Rising Obsidian Dome + Platinum Silver-White Rim Light */}
          <div
            aria-hidden="true"
            className="relative z-10 w-full h-[210px] sm:h-[290px] lg:h-[360px] select-none pointer-events-none"
          >
            {/* Atmospheric platinum silver mist feathering seamlessly upward */}
            <div
              className="absolute -top-24 inset-x-0 bottom-0 pointer-events-none"
              style={{
                opacity: reducedMotion ? 1 : Math.min(1, scrollProgress * 1.35),
                transform: `translate3d(${spotShiftX.toFixed(1)}%, 0, 0)`,
                transition: reducedMotion ? 'none' : 'transform 140ms linear, opacity 180ms linear',
                maskImage: 'linear-gradient(to bottom, transparent 0%, black 44%, black 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 44%, black 100%)',
              }}
            >
              <div
                className="absolute inset-x-[-10%] inset-y-0"
                style={{
                  background:
                    'radial-gradient(46% 58% at 50% 42%, rgba(255, 255, 255, 0.11) 0%, rgba(203, 213, 225, 0.08) 38%, rgba(100, 116, 139, 0.05) 64%, transparent 100%)',
                }}
              />
            </div>

            <svg
              viewBox="0 0 1360 360"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full overflow-visible"
            >
              <defs>
                {/* Exact 0..1360 clipPath above the dome arch (0px offset) */}
                <clipPath id={clipAboveId}>
                  <path d="M -40 -60 L 1400 -60 L 1400 360 L 1360 360 Q 680 -308 0 360 L -40 360 Z" />
                </clipPath>

                {/* Architectural Platinum-Silver Rim Gradient */}
                <linearGradient id={rimGradId} x1="0%" y1="100%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#64748B" stopOpacity="0.85" />
                  <stop offset="22%" stopColor="#CBD5E1" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="78%" stopColor="#CBD5E1" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#64748B" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              {/* Upward platinum halo bloom strictly above the dome */}
              {rimVisible && (
                <g clipPath={`url(#${clipAboveId})`}>
                  <path
                    d="M 0 360 Q 680 -308 1360 360"
                    pathLength={100}
                    fill="none"
                    stroke={`url(#${rimGradId})`}
                    strokeWidth={28}
                    strokeLinecap="round"
                    strokeDasharray={`${litLength.toFixed(1)} 100`}
                    strokeDashoffset={0}
                    strokeOpacity={0.34}
                    vectorEffect="non-scaling-stroke"
                    style={{ filter: 'blur(22px)' }}
                  />
                  <path
                    d="M 0 360 Q 680 -308 1360 360"
                    pathLength={100}
                    fill="none"
                    stroke={`url(#${rimGradId})`}
                    strokeWidth={7}
                    strokeLinecap="round"
                    strokeDasharray={`${litLength.toFixed(1)} 100`}
                    strokeDashoffset={0}
                    strokeOpacity={0.58}
                    vectorEffect="non-scaling-stroke"
                    style={{ filter: 'blur(5px)' }}
                  />
                </g>
              )}

              {/* Pure Matte Obsidian Dome Hemisphere */}
              <path
                d="M 0 360 Q 680 -308 1360 360 L 1360 364 L 0 364 Z"
                fill="#09090B"
              />

              {/* Subtle full-arch hairline base */}
              <path
                d="M 0 360 Q 680 -308 1360 360"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth={1.2}
                vectorEffect="non-scaling-stroke"
              />

              {/* Crisp 2.1px Luminous Platinum Rim Stroke */}
              {rimVisible && (
                <path
                  d="M 0 360 Q 680 -308 1360 360"
                  pathLength={100}
                  fill="none"
                  stroke={`url(#${rimGradId})`}
                  strokeWidth={2.1}
                  strokeLinecap="round"
                  strokeDasharray={`${litLength.toFixed(1)} 100`}
                  strokeDashoffset={0}
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </svg>
          </div>
        </div>

        {/* ═══ LOWER STAGE: 4-COLUMN PLATINUM ARCHITECTURAL PILLARS (01–04) ═══ */}
        <div className="relative z-10 border-y border-white/[0.09] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, index) => (
            <div
              key={item.id}
              className={`group relative flex flex-col justify-between min-h-[210px] sm:min-h-[245px] lg:min-h-[275px] p-6 sm:p-8 transition-colors duration-200 hover:bg-white/[0.03] ${
                index > 0 ? 'border-t border-white/[0.09] lg:border-t-0 lg:border-l' : ''
              } ${index === 1 ? 'sm:border-t-0 sm:border-l' : ''} ${
                index === 3 ? 'sm:border-l' : ''
              }`}
            >
              {/* Subtle top platinum-white hairline accent on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-white/30 via-white to-white/30 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              {/* Top row: Minimal framed icon */}
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.03] text-[#D4D4D8] transition-colors duration-200 group-hover:border-white/30 group-hover:bg-white/[0.08] group-hover:text-white">
                {item.icon}
              </div>

              {/* Bottom row: Aligned Title & Description */}
              <div className="mt-10 sm:mt-14 lg:mt-16 lg:min-h-[104px]">
                <h3 className="font-display text-[16px] font-semibold leading-[1.35] tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet architectural dark spacing below the grid */}
        <div className="h-14 sm:h-20" aria-hidden="true" />
      </div>
    </section>
  );
}
