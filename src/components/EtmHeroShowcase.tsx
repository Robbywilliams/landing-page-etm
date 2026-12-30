'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { useLanding } from './LandingContext';

interface TrayClock {
  time: string;
  date: string;
}

function getJakartaTrayClock(lang: 'id' | 'en'): TrayClock {
  const now = new Date();
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);
  const date = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(now);
  return { time, date };
}

export default function EtmHeroShowcase() {
  const { lang, isAnimationsPaused } = useLanding();
  const demoRef = useRef<HTMLVideoElement>(null);

  const [trayClock, setTrayClock] = useState<TrayClock>({ time: '09:55', date: '25/12/2026' });

  useEffect(() => {
    setTrayClock(getJakartaTrayClock(lang));
    const timer = window.setInterval(() => setTrayClock(getJakartaTrayClock(lang)), 30000);
    return () => window.clearInterval(timer);
  }, [lang]);

  useEffect(() => {
    const demo = demoRef.current;
    if (!demo) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isAnimationsPaused || prefersReduced) {
      demo.pause();
    } else {
      demo.play().catch(() => {});
    }
  }, [isAnimationsPaused]);

  const t =
    lang === 'en'
      ? {
          tab: 'COAD V2 · Overview',
          openCoad: 'Open coadgym.com',
          videoLabel: 'Screen recording of the COAD V2 dashboard being used',
        }
      : {
          tab: 'COAD V2 · Beranda',
          openCoad: 'Buka coadgym.com',
          videoLabel: 'Rekaman layar penggunaan dashboard COAD V2',
        };

  const taskbarEdgeMask: React.CSSProperties = {
    maskImage:
      'linear-gradient(90deg, transparent 0%, #000 6px, #000 calc(100% - 6px), transparent 100%)',
    WebkitMaskImage:
      'linear-gradient(90deg, transparent 0%, #000 6px, #000 calc(100% - 6px), transparent 100%)',
  };

  return (
    <div className="max-w-[1360px] mx-auto px-2.5 sm:px-5 lg:px-8">
      {/* Static violet wallpaper stage with a wide Chrome window and slim Windows 11 taskbar */}
      <div className="relative overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#0B0A14] border border-[#14102B]/20 shadow-[0_32px_85px_-24px_rgba(14,12,26,0.38)] px-2 pt-3 pb-[40px] sm:px-5 sm:pt-5 sm:pb-[48px] lg:px-7 lg:pt-6 lg:pb-[56px]">
        <Image
          src="/brand/etm-wallpaper.jpg"
          alt=""
          aria-hidden="true"
          width={1344}
          height={756}
          priority
          unoptimized
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Chrome window */}
        <div className="relative z-10 mx-auto w-full rounded-[10px] sm:rounded-[13px] overflow-hidden border border-white/[0.12] bg-[#141417] shadow-[0_28px_72px_rgba(0,0,0,0.68),0_2px_6px_rgba(0,0,0,0.45)]">
          {/* Tab strip */}
          <div className="flex items-center justify-between h-[34px] bg-[#141417] px-2.5 border-b border-white/[0.06] select-none">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="mt-1 flex items-center gap-2 h-[29px] rounded-t-[8px] bg-[#1F1F24] border-t border-x border-white/[0.08] px-3 text-[11.5px] font-medium text-[#F2F2F2] max-w-[230px] sm:max-w-[260px]">
                <span className="w-2 h-2 rounded-full bg-[#EA580C] shrink-0" aria-hidden="true" />
                <span className="truncate">{t.tab}</span>
                <span className="ml-1 text-white/40 text-[12px] leading-none" aria-hidden="true">
                  ×
                </span>
              </div>
              <a
                href={siteConfig.coad.url}
                target="_blank"
                rel="noopener noreferrer"
                title={t.openCoad}
                aria-label={t.openCoad}
                className="relative mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md text-[#C8C8D4] hover:text-white hover:bg-white/[0.1] active:bg-white/[0.16] transition-colors after:content-[''] after:absolute after:-inset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7CFF]"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <path strokeLinecap="round" d="M8 3.5v9M3.5 8h9" />
                </svg>
              </a>
            </div>

            <div className="flex items-center gap-1 text-white/45" aria-hidden="true">
              <span className="inline-flex items-center justify-center w-7 h-6">
                <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.3}>
                  <path d="M2.5 6.5h7" />
                </svg>
              </span>
              <span className="inline-flex items-center justify-center w-7 h-6">
                <svg className="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.3}>
                  <rect x="2" y="2" width="8" height="8" rx="1" />
                </svg>
              </span>
              <span className="inline-flex items-center justify-center w-7 h-6">
                <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.3}>
                  <path d="M3 3l6 6M9 3l-6 6" />
                </svg>
              </span>
            </div>
          </div>

          {/* Address bar */}
          <div className="flex items-center gap-2 sm:gap-2.5 h-[38px] bg-[#1F1F24] px-3 border-b border-white/[0.08] select-none">
            <div className="hidden sm:flex items-center gap-1 text-white/50" aria-hidden="true">
              <span className="inline-flex items-center justify-center w-6 h-6">
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 3.5L5.5 8 10 12.5" />
                </svg>
              </span>
              <span className="inline-flex items-center justify-center w-6 h-6 text-white/25">
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 3.5L10.5 8 6 12.5" />
                </svg>
              </span>
              <span className="inline-flex items-center justify-center w-6 h-6">
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12.5 8a4.5 4.5 0 1 1-1.3-3.2M12.5 3.5v2.8H9.7" />
                </svg>
              </span>
            </div>

            <div className="flex-1 flex items-center justify-between gap-2 h-[26px] rounded-full bg-[#2A2A31] border border-white/[0.08] px-3 text-[11.5px] min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <svg className="w-3.5 h-3.5 text-white/55 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <rect x="3.5" y="7" width="9" height="6" rx="1.2" />
                  <path strokeLinecap="round" d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
                </svg>
                <span className="truncate font-mono tracking-[-0.01em] text-[#F2F2F2]">coad.id</span>
              </div>
              <a
                href={siteConfig.coad.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative hidden sm:inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-[#C8C8D4] hover:text-white active:text-[#9A7CFF] transition-colors shrink-0 after:content-[''] after:absolute after:-inset-y-2 after:-inset-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7CFF]"
              >
                <span>coadgym.com</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <svg className="hidden sm:block w-3.5 h-3.5 text-white/55" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <circle cx="8" cy="3.5" r="1.1" />
              <circle cx="8" cy="8" r="1.1" />
              <circle cx="8" cy="12.5" r="1.1" />
            </svg>
          </div>

          {/* Page viewport: recorded COAD V2 walkthrough */}
          <div className="relative bg-[#FAF9F6] aspect-[1900/842] w-full overflow-hidden">
            <video
              ref={demoRef}
              src="/brand/coad-v2-demo.mp4"
              poster="/brand/coad-v2-demo-poster.jpg"
              width={1900}
              height={842}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              controlsList="nodownload noplaybackrate nofullscreen"
              aria-label={t.videoLabel}
              className="pointer-events-none select-none h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Slim Windows 11 taskbar matched to PNG edge color (#282829) with feathered masks */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-[28px] sm:h-[30px] md:h-[32px] lg:h-[34px] bg-[#282829] border-t border-white/[0.08] flex items-center justify-center sm:justify-between md:grid md:grid-cols-[1fr_auto_1fr] px-2 sm:px-2.5 md:px-0 select-none">
          <div className="hidden md:block" aria-hidden="true" />

          <Image
            src="/brand/win-taskbar-icons.png"
            alt=""
            aria-hidden="true"
            width={510}
            height={55}
            unoptimized
            style={taskbarEdgeMask}
            className="h-[26px] sm:h-[28px] md:h-[30px] lg:h-[32px] w-auto max-w-[88%] sm:max-w-[66%] md:max-w-none object-contain md:justify-self-center"
          />

          <div className="hidden sm:flex items-center justify-end gap-1.5 md:pr-3 md:justify-self-end" aria-hidden="true">
            <Image
              src="/brand/win-tray-icons.png"
              alt=""
              width={160}
              height={55}
              unoptimized
              style={taskbarEdgeMask}
              className="h-[26px] sm:h-[28px] md:h-[30px] lg:h-[32px] w-auto"
            />
            <div className="text-right leading-[1.18] tabular-nums text-[#F4F4F4] text-[9px] md:text-[9.5px] lg:text-[10px] font-normal whitespace-nowrap">
              <div>{trayClock.time}</div>
              <div>{trayClock.date}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}