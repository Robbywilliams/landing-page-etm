'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanding } from './LandingContext';

interface DialPrinciple {
  num: string;
  label: string;
  body: string;
}

const COPY = {
  id: {
    introMuted: 'TIDAK ADA LAGI SPREADSHEET BERANTAKAN DAN KERJA ULANG.',
    introStrong: 'INI CARA BARU MENGELOLA BISNIS ANDA.',
    items: [
      {
        num: '01',
        label: 'ALUR KERJA NYATA',
        body: 'Setiap produk dirancang mengikuti kebiasaan kerja tim di lapangan, bukan memaksa bisnis Anda tunduk pada template kaku.',
      },
      {
        num: '02',
        label: 'SATU SISTEM TERPADU',
        body: 'Data pelanggan, presensi, kasir, stok, hingga rekap laporan saling terhubung langsung tanpa pindah spreadsheet setiap hari.',
      },
      {
        num: '03',
        label: 'RINGKAS DIPAKAI TIM',
        body: 'Antarmuka dibuat jelas agar pemilik, manajer, maupun staf baru bisa langsung bekerja tanpa pelatihan berbelit.',
      },
      {
        num: '04',
        label: 'TUMBUH BERSAMA USAHA',
        body: 'Mulai dari kebutuhan inti hari ini, lalu siap diperluas ke cabang baru, hak akses peran, maupun integrasi perangkat.',
      },
    ] as DialPrinciple[],
  },
  en: {
    introMuted: 'NO MORE MESSY SPREADSHEETS AND REPETITIVE MANUAL WORK.',
    introStrong: 'A NEW WAY TO RUN YOUR BUSINESS.',
    items: [
      {
        num: '01',
        label: 'REAL WORKFLOWS',
        body: 'Every product is shaped around how teams actually operate on the floor, never forcing your business into rigid templates.',
      },
      {
        num: '02',
        label: 'ONE CONNECTED SYSTEM',
        body: 'Customer records, check-ins, cashier sales, inventory, and revenue summaries stay synced without daily spreadsheet hopping.',
      },
      {
        num: '03',
        label: 'CLEAR FOR EVERY TEAM',
        body: 'Interfaces stay focused so owners, managers, and new staff can start working right away without long onboarding.',
      },
      {
        num: '04',
        label: 'BUILT TO GROW',
        body: 'Start with the core operations you need today, then expand cleanly to new branches, role permissions, and hardware.',
      },
    ] as DialPrinciple[],
  },
} as const;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function buildArcPath(radius: number, startDeg: number, endDeg: number): string {
  const r1 = (startDeg * Math.PI) / 180;
  const r2 = (endDeg * Math.PI) / 180;
  const x1 = (radius * Math.sin(r1)).toFixed(2);
  const y1 = (-radius * Math.cos(r1)).toFixed(2);
  const x2 = (radius * Math.sin(r2)).toFixed(2);
  const y2 = (-radius * Math.cos(r2)).toFixed(2);
  return `M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`;
}

/**
 * Clean single-contour tall-condensed geometric vector digits (`0`-`4`).
 * Leaves inner holes in `0` and `4` genuinely transparent so the `-|-|-|` ruler peeks through cleanly.
 */
const DIGIT_PATHS: Record<string, string> = {
  '0':
    'M 48 8 H 64 C 89 8 104 26 104 54 V 166 C 104 194 89 212 64 212 H 48 C 23 212 8 194 8 166 V 54 C 8 26 23 8 48 8 Z ' +
    'M 50 36 H 62 C 70 36 76 44 76 56 V 164 C 76 176 70 184 62 184 H 50 C 42 184 36 176 36 164 V 56 C 36 44 42 36 50 36 Z',
  '1': 'M 48 8 H 78 V 212 H 48 V 44 L 22 60 V 32 L 48 8 Z',
  '2':
    'M 12 70 C 12 28 30 8 58 8 C 86 8 102 26 102 58 C 102 78 97 92 86 110 L 45 184 H 102 V 212 H 12 V 184 L 62 96 C 70 82 74 72 74 59 C 74 44 67 36 56 36 C 45 36 39 44 39 62 V 70 H 12 Z',
  '3':
    'M 12 64 C 12 26 30 8 57 8 C 85 8 101 25 101 56 C 101 76 94 92 80 105 C 96 116 104 134 104 158 C 104 193 86 212 57 212 C 28 212 11 193 11 156 H 39 C 39 175 46 184 57 184 C 69 184 75 174 75 156 C 75 137 67 122 50 122 H 42 V 94 H 50 C 66 94 73 81 73 60 C 73 44 67 36 56 36 C 45 36 40 44 40 64 H 12 Z',
  '4':
    'M 60 8 H 92 V 140 H 106 V 168 H 92 V 212 H 64 V 168 H 8 V 140 L 60 8 Z ' +
    'M 64 68 L 36 140 H 64 V 68 Z',
};

interface Tall3DNumeralProps {
  num: string;
  fill: string;
  backLayerRef?: (el: SVGGElement | null) => void;
  midLayerRef?: (el: SVGGElement | null) => void;
}

/**
 * Multi-layered 3D extruded hollow outline numeral.
 * Three physical depth planes (rear violet-slate extrusion + mid platinum bevel + crisp front hollow face)
 * shift in perspective as the wheel turns, creating real architectural 3D depth on a clean matte canvas.
 */
function Tall3DOutlineNumeral({ num, fill, backLayerRef, midLayerRef }: Tall3DNumeralProps) {
  const d0 = DIGIT_PATHS[num[0]] || DIGIT_PATHS['0'];
  const d1 = DIGIT_PATHS[num[1]] || DIGIT_PATHS['1'];

  return (
    <svg
      className="w-[172px] h-[168px] sm:w-[218px] sm:h-[212px] lg:w-[246px] lg:h-[240px] overflow-visible select-none"
      viewBox="0 0 236 220"
      aria-hidden="true"
    >
      {/* Layer 1: Deep Rear 3D Extruded Shadow Plane */}
      <g ref={backLayerRef} transform="translate(11, 11)">
        <path
          d={d0}
          fill="#1B1533"
          fillRule="evenodd"
          stroke="rgba(167, 139, 250, 0.42)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <g transform="translate(122, 0)">
          <path
            d={d1}
            fill="#1B1533"
            fillRule="evenodd"
            stroke="rgba(167, 139, 250, 0.42)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Layer 2: Mid 3D Bevel Extrusion Plane */}
      <g ref={midLayerRef} transform="translate(5.5, 5.5)">
        <path
          d={d0}
          fill="#141026"
          fillRule="evenodd"
          stroke="rgba(216, 208, 245, 0.56)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <g transform="translate(122, 0)">
          <path
            d={d1}
            fill="#141026"
            fillRule="evenodd"
            stroke="rgba(216, 208, 245, 0.56)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Layer 3: Razor-Sharp Front Hollow Face */}
      <g>
        <path
          d={d0}
          fill={fill}
          fillRule="evenodd"
          stroke="#F5F3FA"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <g transform="translate(122, 0)">
          <path
            d={d1}
            fill={fill}
            fillRule="evenodd"
            stroke="#F5F3FA"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}

export default function EtmStandardsDialSection() {
  const { lang, isAnimationsPaused } = useLanding();
  const copy = COPY[lang];

  const runwayRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const item3dRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const numBackRefs = useRef<(SVGGElement | null)[]>([null, null, null, null]);
  const numMidRefs = useRef<(SVGGElement | null)[]>([null, null, null, null]);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [geometry, setGeometry] = useState({ radius: 2200, stepDeg: 18.5 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);

    const syncGeo = () => {
      const w = window.innerWidth;
      if (w >= 1280) {
        setGeometry({ radius: 2200, stepDeg: 18.5 });
      } else if (w >= 1024) {
        setGeometry({ radius: 1900, stepDeg: 20 });
      } else if (w >= 640) {
        setGeometry({ radius: 1400, stepDeg: 24 });
      } else {
        setGeometry({ radius: 960, stepDeg: 28 });
      }
    };
    syncGeo();
    window.addEventListener('resize', syncGeo, { passive: true });

    return () => {
      mq.removeEventListener('change', syncMotion);
      window.removeEventListener('resize', syncGeo);
    };
  }, []);

  const motionDisabled = reducedMotion || isAnimationsPaused;

  useEffect(() => {
    if (motionDisabled) return;

    let rafId = 0;
    let lastP = -1;
    let isInView = true;

    const updateWheel = () => {
      rafId = 0;
      if (!isInView) return;
      const runway = runwayRef.current;
      const wheel = wheelRef.current;
      if (!runway || !wheel) return;

      const rect = runway.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const travel = Math.max(1, runway.offsetHeight - vh);
      const raw = clamp01(-rect.top / travel);
      const p = clamp01((raw - 0.04) / 0.92);

      if (Math.abs(p - lastP) < 0.0004) return;
      lastP = p;

      const maxAngle = geometry.stepDeg * (copy.items.length - 1);
      const wheelAngle = -p * maxAngle;
      wheel.style.transform = `rotate(${wheelAngle.toFixed(3)}deg)`;

      // Dynamic 3D cylindrical perspective & live extrusion shift for each item as it sweeps across center
      for (let i = 0; i < copy.items.length; i++) {
        const relDeg = i * geometry.stepDeg + wheelAngle; // 0 when centered, >0 right, <0 left
        const clamped = Math.max(-28, Math.min(28, relDeg));
        const norm = clamped / 28; // -1..+1

        const card3d = item3dRefs.current[i];
        if (card3d) {
          const rotY = -clamped * 0.95; // curves into 3D space around the cylinder
          const rotX = Math.abs(norm) * 7;
          const sc = 1 - Math.abs(norm) * 0.06;
          card3d.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(
            2
          )}deg) rotateX(${rotX.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        }

        // Shift 3D numeral extrusion walls smoothly based on viewing angle
        const backX = 6 - norm * 16; // shows left extrusion when on right, right extrusion when on left
        const backY = 10 + Math.abs(norm) * 4;
        const backG = numBackRefs.current[i];
        const midG = numMidRefs.current[i];
        if (backG) {
          backG.setAttribute('transform', `translate(${backX.toFixed(2)}, ${backY.toFixed(2)})`);
        }
        if (midG) {
          midG.setAttribute(
            'transform',
            `translate(${(backX * 0.5).toFixed(2)}, ${(backY * 0.5).toFixed(2)})`
          );
        }
      }
    };

    const schedule = () => {
      if (!isInView) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateWheel);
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

    updateWheel();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (io) io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [motionDisabled, geometry, copy.items.length]);

  const rulerArcPath = buildArcPath(geometry.radius, -38, 108);

  return (
    <section
      id="standar-produk"
      data-nav-theme="dark"
      className="relative w-full text-white scroll-mt-16"
      style={{
        background: 'linear-gradient(180deg, #0B0A10 0%, #0D0B13 50%, #0F0D15 100%)',
      }}
    >
      {/* Top Centered Manifesto Statement */}
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 pt-24 sm:pt-32 pb-8 sm:pb-12 text-center">
        <p className="font-display text-[22px] sm:text-[32px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] font-bold text-[#B794F6] text-balance">
          {copy.introMuted}
          <span className="text-white block mt-1.5">{copy.introStrong}</span>
        </p>
      </div>

      {motionDisabled ? (
        /* Reduced Motion Fallback: Static 2x2 Grid with Clean 3D Extruded Accents */
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {copy.items.map((item) => (
              <div
                key={item.num}
                className="flex flex-col items-center text-center p-6 rounded-[18px] border border-white/15 bg-[#120F1D]"
              >
                <div className="inline-flex items-center justify-center mb-6">
                  <Tall3DOutlineNumeral num={item.num} fill="#120F1D" />
                </div>

                <div className="relative inline-flex items-center gap-3 rounded-[10px] bg-[#F5F3FA] text-[#120E24] px-5 py-2.5 font-display font-bold text-[14.5px] tracking-[0.06em] shadow-[5px_6px_0px_0px_#6C3FF5]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#120E24]" aria-hidden="true" />
                  <span>{item.label}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#120E24]" aria-hidden="true" />
                </div>

                <p className="mt-6 text-[15.5px] leading-[1.6] text-[#ECE9F7] max-w-[380px]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Continuous Static Dark Gradient Canvas + Scroll-Rotated 3D Sculpted Orbital Dial */
        <div ref={runwayRef} className="relative w-full h-[270vh] lg:h-[320vh]">
          <div className="sticky top-0 h-[100dvh] lg:h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Orbital Dial Stage */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <div
                ref={wheelRef}
                className="absolute left-1/2 will-change-transform"
                style={{
                  width: 0,
                  height: 0,
                  top: `calc(31% + ${geometry.radius}px)`,
                  transformOrigin: '0px 0px',
                  transform: 'rotate(0deg)',
                }}
              >
                {/* Dense Alternating `- | - | - | - |` Curved Ruler Track */}
                <svg
                  width="1"
                  height="1"
                  className="pointer-events-none absolute left-0 top-0 overflow-visible"
                  aria-hidden="true"
                >
                  <path
                    d={rulerArcPath}
                    fill="none"
                    stroke="rgba(236, 232, 248, 0.50)"
                    strokeWidth="9"
                    strokeDasharray="1.5 16.5"
                  />
                  <path
                    d={rulerArcPath}
                    fill="none"
                    stroke="rgba(236, 232, 248, 0.42)"
                    strokeWidth="1.5"
                    strokeDasharray="5 13"
                    strokeDashoffset="-7.25"
                  />
                </svg>

                {/* Radially Mounted 3D Extruded Principles Along the Orbital Rim */}
                {copy.items.map((item, idx) => {
                  const itemDeg = idx * geometry.stepDeg;
                  return (
                    <div
                      key={item.num}
                      className="absolute left-0 top-0 w-0 h-0"
                      style={{
                        transformOrigin: '0px 0px',
                        transform: `rotate(${itemDeg}deg) translateY(-${geometry.radius}px)`,
                      }}
                    >
                      <div className="-translate-x-1/2 -translate-y-[84px] sm:-translate-y-[106px] lg:-translate-y-[119px] w-[310px] sm:w-[440px] lg:w-[500px] px-3">
                        <div
                          ref={(el) => {
                            item3dRefs.current[idx] = el;
                          }}
                          className="flex flex-col items-center text-center will-change-transform"
                        >
                          {/* 3D Extruded Tall Outlined Vector Numeral */}
                          <div className="inline-flex items-center justify-center">
                            <Tall3DOutlineNumeral
                              num={item.num}
                              fill="#0D0B13"
                              backLayerRef={(el) => {
                                numBackRefs.current[idx] = el;
                              }}
                              midLayerRef={(el) => {
                                numMidRefs.current[idx] = el;
                              }}
                            />
                          </div>

                          {/* 3D Slab-Backed Platinum Title Plaque */}
                          <div className="mt-8 sm:mt-10 inline-flex items-center gap-3.5 rounded-[10px] bg-[#F5F3FA] text-[#120E24] px-6 sm:px-8 py-3 sm:py-3.5 font-display font-bold text-[15px] sm:text-[18px] lg:text-[19.5px] tracking-[0.06em] shadow-[5px_6px_0px_0px_#6C3FF5,0_20px_38px_-14px_rgba(0,0,0,0.85)]">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#120E24]"
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#120E24]"
                              aria-hidden="true"
                            />
                          </div>

                          {/* Crisp Centered Principle Copy */}
                          <p className="mt-6 sm:mt-7 text-[17px] sm:text-[20px] lg:text-[23px] leading-[1.48] text-[#ECE9F7] max-w-[460px] text-balance">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
