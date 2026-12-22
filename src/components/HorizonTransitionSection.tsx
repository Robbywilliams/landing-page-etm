'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanding } from './LandingContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FeatureColumn {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FEATURES_ID: FeatureColumn[] = [
  {
    id: 'checkin',
    title: 'Check-in QR & Manual',
    description:
      'Presensi member lewat scan QR atau pencarian nama, kode, dan nomor HP. Member nonaktif atau habis masa aktifnya langsung ditolak.',
    icon: (
      <svg className="w-4 h-4 shrink-0 text-[#D4D4D8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 13.5h2.25v2.25H13.5V13.5Zm4.5 0h2.25v2.25H18V13.5Zm-2.25 2.25H18V18h-2.25v-2.25ZM13.5 18h2.25v2.25H13.5V18Zm4.5 0h2.25v2.25H18V18Z" />
      </svg>
    ),
  },
  {
    id: 'membership',
    title: 'Data Membership',
    description:
      'Pantau masa aktif paket, sisa masa berlaku, dan riwayat perpanjangan member tanpa spreadsheet.',
    icon: (
      <svg className="w-4 h-4 shrink-0 text-[#D4D4D8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z" />
      </svg>
    ),
  },
  {
    id: 'pos',
    title: 'Kasir POS & QRIS',
    description:
      'Proses pendaftaran paket, penjualan F&B, serta pembayaran tunai dan QRIS dalam satu kasir.',
    icon: (
      <svg className="w-4 h-4 shrink-0 text-[#D4D4D8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp Siap Kirim',
    description:
      'Satu klik membuka WhatsApp dengan pesan kartu member, pengingat perpanjangan, atau jadwal sesi PT yang sudah terisi.',
    icon: (
      <svg className="w-4 h-4 shrink-0 text-[#D4D4D8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
      </svg>
    ),
  },
  {
    id: 'reports',
    title: 'Jadwal & Rekap Omzet',
    description:
      'Kelola jadwal Personal Trainer, kelas harian, dan rekap omzet harian & bulanan dalam satu layar.',
    icon: (
      <svg className="w-4 h-4 shrink-0 text-[#D4D4D8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
  },
];

const FEATURES_EN: FeatureColumn[] = [
  {
    id: 'checkin',
    title: 'QR & Manual Check-in',
    description:
      'Members check in by QR scan or a name, code, or phone search. Inactive or expired members are refused right away.',
    icon: FEATURES_ID[0].icon,
  },
  {
    id: 'membership',
    title: 'Membership Records',
    description:
      'Track active plans, remaining validity, and renewal status without separate spreadsheets.',
    icon: FEATURES_ID[1].icon,
  },
  {
    id: 'pos',
    title: 'POS Cashier & QRIS',
    description:
      'Process plan sign-ups, F&B items, and cash or QRIS payments from a single counter.',
    icon: FEATURES_ID[2].icon,
  },
  {
    id: 'whatsapp',
    title: 'Ready-to-send WhatsApp',
    description:
      'One click opens WhatsApp with the member card, a renewal reminder, or a PT session schedule already filled in.',
    icon: FEATURES_ID[3].icon,
  },
  {
    id: 'reports',
    title: 'Schedules & Revenue',
    description:
      'Manage Personal Trainer sessions, daily classes, and daily & monthly revenue summaries in one view.',
    icon: FEATURES_ID[4].icon,
  },
];

export default function HorizonTransitionSection() {
  const { lang, isAnimationsPaused } = useLanding();
  const features = lang === 'en' ? FEATURES_EN : FEATURES_ID;

  const sectionRef = useRef<HTMLElement>(null);
  const rimPathRef = useRef<SVGPathElement>(null);
  const glowPathRef = useRef<SVGPathElement>(null);
  const raysSpotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rimPath = rimPathRef.current;
    const glowPath = glowPathRef.current;
    const raysSpot = raysSpotRef.current;
    if (!section || !rimPath || !glowPath || !raysSpot) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let ctx: gsap.Context | null = null;

    const setupAnimation = () => {
      if (ctx) {
        ctx.revert();
        ctx = null;
      }

      if (isAnimationsPaused || motionQuery.matches) {
        gsap.set([rimPath, glowPath], {
          attr: { 'stroke-dasharray': '100 0', 'stroke-dashoffset': 0 },
        });
        gsap.set(raysSpot, { xPercent: 0 });
        return;
      }

      ctx = gsap.context(() => {
        gsap.set([rimPath, glowPath], {
          attr: { 'stroke-dasharray': '65 100', 'stroke-dashoffset': 65 },
        });
        gsap.set(raysSpot, { xPercent: -25 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'bottom 35%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          [rimPath, glowPath],
          {
            attr: { 'stroke-dashoffset': -35 },
            ease: 'none',
          },
          0
        ).to(
          raysSpot,
          {
            xPercent: 25,
            ease: 'none',
          },
          0
        );
      }, section);
    };

    setupAnimation();
    motionQuery.addEventListener('change', setupAnimation);

    return () => {
      motionQuery.removeEventListener('change', setupAnimation);
      if (ctx) ctx.revert();
    };
  }, [isAnimationsPaused]);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#000000] text-white py-20 sm:py-28 font-sans"
    >
      {/* Subtle 120px Vertical Grid Lines across Clean Obsidian Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            to right,
            rgba(255, 255, 255, 0.04) 0px,
            rgba(255, 255, 255, 0.04) 1px,
            transparent 1px,
            transparent 120px
          )`,
        }}
      />

      {/* Seamless bottom blend from #000000 into #111111 (SwitchToCoad) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36"
        style={{
          background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, #111111 100%)',
        }}
      />

      {/* ═══ ZONA 1 (ATAS): RUANG HITAM BERSIH UNTUK EYEBROW, JUDUL & SUBJUDUL ═══ */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mx-auto text-center">
          <p className="font-inter text-[13px] font-medium tracking-[-0.01em] text-[#A1A1AA] mb-3">
            {lang === 'en' ? 'COAD Operational Architecture' : 'Arsitektur Operasional COAD'}
          </p>
          <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-semibold tracking-[-0.03em] leading-[1.12] text-white text-balance">
            {lang === 'en'
              ? 'Built for complete control over gym operations.'
              : 'Dirancang untuk kendali penuh operasional gym Anda.'}
          </h2>
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] leading-[1.6] text-[#A1A1AA] text-balance">
            {lang === 'en'
              ? 'From front-desk check-in to daily financial reconciliation, COAD connects every operational workflow in one unified system.'
              : 'Dari check-in member di pintu masuk hingga rekap kasir harian, seluruh alur operasional terhubung rapi dalam satu sistem.'}
          </p>
        </div>
      </div>

      {/* ═══ ZONA 2 (TENGAH): ATTIO ECLIPSE HORIZON ARC + VERTICAL LIGHT RAYS (48px BELOW SUBHEADLINE) ═══ */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full mt-[48px] h-[112px] sm:h-[144px] select-none pointer-events-none"
      >
        {/* Helper SVG for Exact Convex Horizon Clip Path (objectBoundingBox) */}
        <svg width="0" height="0" className="absolute">
          <defs>
            {/* Clips strictly to the region ABOVE the upward curve: M 0 138 Q 720 20 1440 138 inside 1440x160 */}
            <clipPath id="etm-horizon-above" clipPathUnits="objectBoundingBox">
              <path d="M 0 0 L 1 0 L 1 0.8625 Q 0.5 0.125 0 0.8625 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Lapisan C: Vertical Light Rays strictly clipped above the horizon arc */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: 'url(#etm-horizon-above)' }}
        >
          {/* Base ambient vertical 28px light rays fading upward */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 28px)',
              maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
            }}
          />

          {/* Scroll-synced moving rays & orange-cyan-blue atmospheric wash (-25% -> +25%) */}
          <div
            ref={raysSpotRef}
            className="absolute inset-y-0 -inset-x-[15%] will-change-transform"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(48% 95% at 50% 100%, rgba(125, 211, 252, 0.22) 0%, rgba(251, 146, 60, 0.14) 38%, rgba(59, 130, 246, 0.14) 62%, transparent 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 1px, transparent 1px, transparent 28px)',
                maskImage:
                  'radial-gradient(50% 100% at 50% 100%, black 0%, rgba(0,0,0,0.45) 55%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(50% 100% at 50% 100%, black 0%, rgba(0,0,0,0.45) 55%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* Lapisan B (16px Blur Bloom Glow) + Lapisan A (2.2px Sharp Rim Stroke) */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="etm-horizon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FB923C" stopOpacity="0" />
              <stop offset="25%" stopColor="#FB923C" stopOpacity="1" />
              <stop offset="55%" stopColor="#7DD3FC" stopOpacity="1" />
              <stop offset="80%" stopColor="#3B82F6" stopOpacity="1" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Lapisan B: Bloom Glow (synced pathLength & strokeDashoffset) */}
          <path
            ref={glowPathRef}
            d="M 0 138 Q 720 20 1440 138"
            pathLength={100}
            fill="none"
            stroke="url(#etm-horizon-grad)"
            strokeWidth={16}
            strokeLinecap="round"
            strokeDasharray={isAnimationsPaused ? '100 0' : '65 100'}
            strokeDashoffset={isAnimationsPaused ? 0 : 65}
            strokeOpacity={0.7}
            vectorEffect="non-scaling-stroke"
            style={{ filter: 'blur(14px)' }}
          />
          {/* Lapisan A: Garis Rim Tajam 2.2px */}
          <path
            ref={rimPathRef}
            d="M 0 138 Q 720 20 1440 138"
            pathLength={100}
            fill="none"
            stroke="url(#etm-horizon-grad)"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeDasharray={isAnimationsPaused ? '100 0' : '65 100'}
            strokeDashoffset={isAnimationsPaused ? 0 : 65}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* ═══ ZONA 3 (BAWAH): 5-COLUMN FEATURE GRID (MINIMALIST INLINE WHITE ICONS) ═══ */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-2 sm:mt-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-y-7 sm:gap-y-8 lg:gap-y-0">
          {features.map((item, index) => {
            const isLast = index === features.length - 1;
            const dividerClass =
              index > 0
                ? 'pt-5 border-t border-white/10 sm:pt-0 sm:border-t-0 lg:border-l lg:border-white/10'
                : '';

            return (
              <div
                key={item.id}
                className={`px-5 ${isLast ? 'sm:col-span-2 lg:col-span-1' : ''} ${dividerClass}`}
              >
                <div className="flex items-center gap-2">
                  {item.icon}
                  <h3 className="font-display text-[14.5px] font-semibold leading-[1.35] tracking-[-0.01em] text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#8E929B]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
