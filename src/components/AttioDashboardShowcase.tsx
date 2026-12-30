'use client';

import { useEffect, useRef, useState } from 'react';
import DashboardMockup from './DashboardMockup';
import { useLanding } from './LandingContext';

interface Position {
  x: number;
  y: number;
}

const leftExchangesId = [
  {
    id: 'member-risk',
    channel: '# member-risk',
    user: {
      name: 'Alex',
      avatarBg: 'bg-blue-600',
      initial: 'A',
      time: '10:31',
      mention: '@COAD',
      question: 'ada member yang perlu di-follow up minggu ini?',
    },
    bot: {
      name: 'COAD',
      badge: 'APP',
      time: '10:31',
      highlight: 'Budi Santoso & Rian Pratama',
      reply: ': paket habis setelah cuti. Mau saya siapkan draf WhatsApp perpanjangan?',
    },
  },
  {
    id: 'revenue',
    channel: '# revenue',
    user: {
      name: 'Sarah',
      avatarBg: 'bg-emerald-600',
      initial: 'S',
      time: '10:26',
      mention: '@COAD',
      question: 'bagaimana progres target pendapatan bulan ini?',
    },
    bot: {
      name: 'COAD',
      badge: 'APP',
      time: '10:26',
      highlight: 'Pemasukan Rp 42,5 jt',
      reply: ' tercapai dari target Rp 50 jt (85%). 14 paket membership berpotensi closing minggu ini.',
    },
  },
  {
    id: 'live-presensi',
    channel: '# presensi-gate',
    user: {
      name: 'Marcus',
      avatarBg: 'bg-violet-600',
      initial: 'M',
      time: '10:24',
      mention: '@COAD',
      question: 'jam ramai dan sesi coach yang perlu dipersiapkan hari ini?',
    },
    bot: {
      name: 'COAD',
      badge: 'APP',
      time: '10:24',
      highlight: 'Puncak jam ramai pukul 17:00',
      reply: ' (prediksi 48 check-in). 3 sesi PT Coach Anton bersama Maya Putri sudah terkonfirmasi.',
    },
  },
];

const leftExchangesEn = [
  {
    id: 'member-risk',
    channel: '# member-risk',
    user: {
      name: 'Alex',
      avatarBg: 'bg-blue-600',
      initial: 'A',
      time: '10:31',
      mention: '@COAD',
      question: 'are there members needing renewal follow-up this week?',
    },
    bot: {
      name: 'COAD',
      badge: 'APP',
      time: '10:31',
      highlight: 'Members #283 & #282',
      reply: ': plans expired post-leave. Shall I prepare automated WhatsApp renewal drafts?',
    },
  },
  {
    id: 'revenue',
    channel: '# revenue',
    user: {
      name: 'Sarah',
      avatarBg: 'bg-emerald-600',
      initial: 'S',
      time: '10:26',
      mention: '@COAD',
      question: 'how is this month revenue target progressing?',
    },
    bot: {
      name: 'COAD',
      badge: 'APP',
      time: '10:26',
      highlight: 'Revenue Rp 42.5M',
      reply: ' reached of Rp 50M target (85%). 14 memberships likely to close this week.',
    },
  },
  {
    id: 'live-presensi',
    channel: '# presensi-gate',
    user: {
      name: 'Marcus',
      avatarBg: 'bg-violet-600',
      initial: 'M',
      time: '10:24',
      mention: '@COAD',
      question: 'peak hours and coach sessions to prepare today?',
    },
    bot: {
      name: 'COAD',
      badge: 'APP',
      time: '10:24',
      highlight: 'Peak attendance at 17:00',
      reply: ' (forecasted 48 check-ins). 3 PT sessions with Coach Anton are confirmed.',
    },
  },
];

const demoChaptersId = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    startTime: 0,
    endTime: 9,
    initials: 'DB',
    avatarClass: 'bg-sky-100 text-sky-700',
    title: 'Dashboard Gym',
    subtitle: 'Pemasukan hari ini Rp 1.973.000',
    badge: 'Aktif',
  },
  {
    id: 'checkin',
    label: 'Check-in',
    startTime: 9,
    endTime: 23,
    initials: 'BS',
    avatarClass: 'bg-purple-100 text-purple-700',
    title: 'Budi Santoso (M-0001)',
    subtitle: 'Scan QR & Presensi Member · 8 sesi',
    badge: 'Hadir',
  },
  {
    id: 'pos',
    label: 'Kasir POS',
    startTime: 23,
    endTime: 32,
    initials: 'KP',
    avatarClass: 'bg-amber-100 text-amber-700',
    title: 'Kasir POS & Struk',
    subtitle: 'Pembayaran Tunai Rp 31.000 · Struk PDF',
    badge: 'Lunas',
  },
  {
    id: 'laporan',
    label: 'Laporan',
    startTime: 32,
    endTime: 99,
    initials: 'LP',
    avatarClass: 'bg-indigo-100 text-indigo-700',
    title: 'Laporan Transaksi',
    subtitle: 'Rekap Pendapatan & Export Excel',
    badge: 'Siap',
  },
];

const demoChaptersEn = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    startTime: 0,
    endTime: 9,
    initials: 'DB',
    avatarClass: 'bg-sky-100 text-sky-700',
    title: 'Gym Dashboard',
    subtitle: 'Today revenue Rp 1,973,000',
    badge: 'Active',
  },
  {
    id: 'checkin',
    label: 'Check-in',
    startTime: 9,
    endTime: 23,
    initials: 'BS',
    avatarClass: 'bg-purple-100 text-purple-700',
    title: 'Budi Santoso (M-0001)',
    subtitle: 'QR Scan & Member Check-in · 8 sessions',
    badge: 'Checked-in',
  },
  {
    id: 'pos',
    label: 'POS Cashier',
    startTime: 23,
    endTime: 32,
    initials: 'KP',
    avatarClass: 'bg-amber-100 text-amber-700',
    title: 'POS Cashier & Receipt',
    subtitle: 'Cash Payment Rp 31,000 · PDF Receipt',
    badge: 'Paid',
  },
  {
    id: 'laporan',
    label: 'Reports',
    startTime: 32,
    endTime: 99,
    initials: 'LP',
    avatarClass: 'bg-indigo-100 text-indigo-700',
    title: 'Financial Reports',
    subtitle: 'Revenue Summary & Excel Export',
    badge: 'Ready',
  },
];

export default function AttioDashboardShowcase({
  embeddedInHero = false,
}: {
  embeddedInHero?: boolean;
}) {
  const { lang } = useLanding();
  const leftExchanges = lang === 'en' ? leftExchangesEn : leftExchangesId;
  const demoChapters = lang === 'en' ? demoChaptersEn : demoChaptersId;
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDesktopWide, setIsDesktopWide] = useState(true);
  const [isMdViewport, setIsMdViewport] = useState(true);
  const [frameScale, setFrameScale] = useState(978 / 1140);
  const [innerHeight, setInnerHeight] = useState(880);
  const dashboardFrameRef = useRef<HTMLDivElement>(null);
  const dashboardInnerRef = useRef<HTMLDivElement>(null);
  const [isLeftPopupOpen, setIsLeftPopupOpen] = useState(true);
  const [isRightPopupOpen, setIsRightPopupOpen] = useState(true);

  // Rotating chat exchange for left card (Attio style)
  const [exchangeIndex, setExchangeIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const isHoveredRef = useRef(false);

  // Video playback time tracking & HiDPI 2-step canvas crisp downscaler for right companion card
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoCanvasRef = useRef<HTMLCanvasElement>(null);
  const [videoProgress, setVideoProgress] = useState({ current: 0, duration: 0 });

  const formatVideoTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const video = videoRef.current;
    const canvas = videoCanvasRef.current;
    if (!video || !canvas || !isRightPopupOpen) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // 2-step offscreen downsample canvas (1920x1080 -> 960x540 -> HiDPI display) prevents bilinear UI text aliasing
    const midCanvas = document.createElement('canvas');
    midCanvas.width = 960;
    midCanvas.height = 540;
    const midCtx = midCanvas.getContext('2d', { alpha: false });
    if (!midCtx) return;

    let stopped = false;
    let isVisible = true;
    let rafId = 0;
    let vfcId = 0;

    const renderFrame = () => {
      if (stopped || !isVisible || video.readyState < 2 || !video.videoWidth) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      midCtx.imageSmoothingEnabled = true;
      midCtx.imageSmoothingQuality = 'high';
      midCtx.drawImage(video, 0, 0, 960, 540);

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(midCanvas, 0, 0, targetW, targetH);
    };

    const videoWithVFC = video as HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: () => void) => number;
      cancelVideoFrameCallback?: (id: number) => void;
    };
    const hasVFC = typeof videoWithVFC.requestVideoFrameCallback === 'function';

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (vfcId && typeof videoWithVFC.cancelVideoFrameCallback === 'function') {
        videoWithVFC.cancelVideoFrameCallback(vfcId);
      }
      vfcId = 0;
    };

    const tickVFC = () => {
      vfcId = 0;
      if (stopped) return;
      renderFrame();
      if (isVisible && videoWithVFC.requestVideoFrameCallback) {
        vfcId = videoWithVFC.requestVideoFrameCallback(tickVFC);
      }
    };

    const tickRAF = () => {
      rafId = 0;
      if (stopped) return;
      renderFrame();
      if (isVisible) {
        rafId = requestAnimationFrame(tickRAF);
      }
    };

    const startLoop = () => {
      if (stopped || !isVisible) return;
      if (video.paused) {
        video.play().catch(() => {});
      }
      if (hasVFC && videoWithVFC.requestVideoFrameCallback) {
        if (!vfcId) {
          vfcId = videoWithVFC.requestVideoFrameCallback(tickVFC);
        }
      } else if (!rafId) {
        rafId = requestAnimationFrame(tickRAF);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) {
          renderFrame();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    video.addEventListener('loadeddata', renderFrame);
    video.addEventListener('seeked', renderFrame);
    video.addEventListener('timeupdate', renderFrame);
    video.addEventListener('play', startLoop);
    startLoop();

    return () => {
      stopped = true;
      stopLoop();
      io.disconnect();
      video.removeEventListener('loadeddata', renderFrame);
      video.removeEventListener('seeked', renderFrame);
      video.removeEventListener('timeupdate', renderFrame);
      video.removeEventListener('play', startLoop);
    };
  }, [isRightPopupOpen]);

  // Draggable window coordinates
  const [leftPos, setLeftPos] = useState<Position>({ x: 0, y: 0 });
  const [rightPos, setRightPos] = useState<Position>({ x: 0, y: 0 });
  const [dashboardPos, setDashboardPos] = useState<Position>({ x: 0, y: 0 });

  // Window z-index stacking order (active window on top once emerged)
  type LayerId = 'dashboard' | 'leftTop' | 'right';
  const [activeLayer, setActiveLayer] = useState<LayerId | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const bringToFront = (id: LayerId) => {
    setActiveLayer(id);
  };

  const getZIndex = (id: LayerId) => {
    if (activeLayer === id) return 40;
    if (id === 'dashboard') return 10;
    // Before scrolling out, keep satellites hidden behind central dashboard (z-5);
    // once emerging on sides, elevate above dashboard edge (z-20).
    return scrollProgress > 0.12 || !isDesktopWide ? 20 : 5;
  };

  const handlePointerDown = (
    id: LayerId,
    pos: Position,
    setPos: React.Dispatch<React.SetStateAction<Position>>,
    e: React.PointerEvent<HTMLElement>
  ) => {
    // Only primary mouse click (button 0) or touch
    if (e.button !== 0) return;

    // Do not initiate drag if clicking directly on buttons or inputs
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('input') ||
      target.closest('a') ||
      target.closest('select') ||
      target.closest('textarea') ||
      target.closest('[data-no-drag="true"]')
    ) {
      bringToFront(id);
      return;
    }

    // For dashboard, initiate drag only from the window drag bar or top navbar so inner scrolling/content never hijacks clicks
    if (id === 'dashboard') {
      const isHeader = target.closest('header') || target.closest('[data-drag-handle="true"]');
      if (!isHeader) {
        bringToFront(id);
        return;
      }
    }

    bringToFront(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const initialX = pos.x;
    const initialY = pos.y;
    const pointerId = e.pointerId;
    const element = e.currentTarget;

    let hasCaptured = false;
    try {
      element.setPointerCapture(pointerId);
      hasCaptured = true;
    } catch {}

    setDraggingId(id);

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) return;
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;

      // Generous clamp boundaries so elements stay comfortably on canvas
      const maxRangeX = id === 'dashboard' ? 360 : 560;
      const maxRangeY = id === 'dashboard' ? 260 : 420;
      const clampedX = Math.max(-maxRangeX, Math.min(maxRangeX, initialX + dx));
      const clampedY = Math.max(-maxRangeY, Math.min(maxRangeY, initialY + dy));

      setPos({ x: clampedX, y: clampedY });
    };

    const onPointerUp = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== pointerId) return;
      setDraggingId(null);
      if (hasCaptured) {
        try {
          element.releasePointerCapture(pointerId);
        } catch {}
      }
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  };

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1100px)');
    const syncBreakpoint = () => setIsDesktopWide(mq.matches);
    syncBreakpoint();
    mq.addEventListener('change', syncBreakpoint);
    return () => mq.removeEventListener('change', syncBreakpoint);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const syncMd = () => setIsMdViewport(mq.matches);
    syncMd();
    mq.addEventListener('change', syncMd);
    return () => mq.removeEventListener('change', syncMd);
  }, []);

  useEffect(() => {
    if (!isMdViewport) return;
    const frameEl = dashboardFrameRef.current;
    const innerEl = dashboardInnerRef.current;
    if (!frameEl || !innerEl) return;

    const updateMetrics = () => {
      const w = frameEl.clientWidth;
      if (w > 0) {
        setFrameScale(Math.min(1, w / 1140));
      }
      const h = innerEl.offsetHeight;
      if (h > 0) {
        setInnerHeight(h);
      }
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    ro.observe(frameEl);
    ro.observe(innerEl);
    return () => ro.disconnect();
  }, [isMdViewport]);

  useEffect(() => {
    // Respect user's motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setScrollProgress(1);
      return;
    }

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!containerRef.current) {
            ticking = false;
            return;
          }

          if (embeddedInHero) {
            // Keep satellites tucked cleanly behind dashboard at scrollY = 0;
            // scrub outward linearly as dashboard glides into center screen.
            const startY = 30;
            const endY = 340;
            const progress = Math.min(1, Math.max(0, (window.scrollY - startY) / (endY - startY)));
            setScrollProgress(progress);
          } else {
            const rect = containerRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const enterPoint = windowHeight * 0.95;
            const completePoint = windowHeight * 0.42;
            const progress = Math.min(
              1,
              Math.max(0, (enterPoint - rect.top) / (enterPoint - completePoint))
            );
            setScrollProgress(progress);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [embeddedInHero]);

  // Rotating chat exchange effect (Attio style)
  useEffect(() => {
    const timer = setInterval(() => {
      if (isHoveredRef.current || draggingId === 'leftTop') return;
      setIsFading(true);
      setTimeout(() => {
        setExchangeIndex((prev) => (prev + 1) % leftExchanges.length);
        setIsFading(false);
      }, 300);
    }, 4500);

    return () => clearInterval(timer);
  }, [draggingId, leftExchanges.length]);

  // Smooth scroll-driven interpolation (Attio style)
  const mainScale = embeddedInHero ? 0.985 + scrollProgress * 0.015 : 0.94 + scrollProgress * 0.06;
  const mainTranslateY = embeddedInHero ? (1 - scrollProgress) * 10 : (1 - scrollProgress) * 36;
  const mainOpacity = embeddedInHero ? 1 : 0.85 + scrollProgress * 0.15;

  // Satellite scrubbed transforms (hidden at center behind dashboard at p=0, emerged on sides at p=1)
  const satScale = 0.9 + scrollProgress * 0.1;
  const satOpacity = scrollProgress;
  const leftTopOffsetX = (1 - scrollProgress) * 90;
  const rightOffsetX = (1 - scrollProgress) * -90;

  const currentExchange = leftExchanges[exchangeIndex] || leftExchanges[0];

  const activeChapter =
    demoChapters.find(
      (ch) => videoProgress.current >= ch.startTime && videoProgress.current < ch.endTime
    ) || demoChapters[0];

  const handleJumpToChapter = (startTime: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = startTime;
    setVideoProgress((prev) => ({ ...prev, current: startTime }));
  };

  const isAnyMoved =
    leftPos.x !== 0 ||
    leftPos.y !== 0 ||
    rightPos.x !== 0 ||
    rightPos.y !== 0 ||
    dashboardPos.x !== 0 ||
    dashboardPos.y !== 0;

  const OuterTag = embeddedInHero ? 'div' : 'section';

  return (
    <OuterTag
      id="produk"
      ref={containerRef}
      data-nav-theme="light"
      className={
        embeddedInHero
          ? 'relative w-full scroll-mt-24'
          : 'relative w-full overflow-hidden bg-white pt-16 sm:pt-24 pb-28 md:pb-40 scroll-mt-20'
      }
    >
      {/* ═══ 1. ATTIO SIGNATURE BACKGROUND (Only rendered standalone when not embedded inside HeroSection) ═══ */}
      {!embeddedInHero && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-white"
        >
          {/* Exact Attio Masked Container: smooth radial fade-out at top, rich bloom at sides/bottom */}
          <div
            className="absolute inset-0 overflow-hidden transition-opacity duration-300"
            style={{
              opacity: 0.75,
              maskImage:
                'radial-gradient(280% 160% at 50% 0%, transparent 28%, #000 64%)',
              WebkitMaskImage:
                'radial-gradient(280% 160% at 50% 0%, transparent 28%, #000 64%)',
            }}
          >
            {/* Layer 1: Attio signature periwinkle radial bloom */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(90% 80% at 50% 100%, #e6ecff 0%, #bccbff 45%, #86a0ee 100%)',
              }}
            />

            {/* Layer 2: Attio signature delicate 8px pinstripes texture */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.78) 0 1px, transparent 1px 8px)',
              }}
            />
          </div>

          {/* Seamless bottom fade out to pure white: dissolves bloom and pinstripes smoothly */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-48 sm:h-64 bg-gradient-to-b from-transparent via-white/80 to-white pointer-events-none"
          />
        </div>
      )}

      {/* ═══ 2. MAIN DASHBOARD SHOWCASE CONTAINER (DRAGGABLE & FULLY INTERACTIVE) ═══ */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Optional Reset Position Tooltip Pill */}
        {isAnyMoved && (
          <div className="mb-4 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setLeftPos({ x: 0, y: 0 });
                setRightPos({ x: 0, y: 0 });
                setDashboardPos({ x: 0, y: 0 });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-xs font-medium text-slate-700 shadow-md hover:bg-slate-50 transition cursor-pointer"
            >
              <svg className="w-3.5 h-3.5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>{lang === 'en' ? 'Reset window positions' : 'Atur ulang posisi jendela'}</span>
            </button>
          </div>
        )}

        <div className="relative w-full max-w-[980px] mx-auto">
          {/* ═══ CENTRAL DASHBOARD WINDOW (max-w-[980px], proportional 1140px desktop scale, z-10) ═══ */}
          <div
            onPointerDownCapture={() => bringToFront('dashboard')}
            onClickCapture={() => bringToFront('dashboard')}
            onPointerDown={(e) => handlePointerDown('dashboard', dashboardPos, setDashboardPos, e)}
            onDoubleClick={() => setDashboardPos({ x: 0, y: 0 })}
            className="relative w-full max-w-[980px] mx-auto overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_25px_60px_rgba(0,0,0,0.08)] transition-shadow duration-200"
            style={{
              position: 'relative',
              transform: `scale(${mainScale}) translateY(${mainTranslateY}px) translate3d(${dashboardPos.x}px, ${dashboardPos.y}px, 0)`,
              opacity: mainOpacity,
              zIndex: getZIndex('dashboard'),
            }}
          >
            {/* Top Desktop Window Drag Handle Bar */}
            <div
              data-drag-handle="true"
              title={lang === 'en' ? 'Drag to move dashboard. Double-click to reset position.' : 'Tahan & geser untuk memindahkan dashboard. Klik ganda untuk atur ulang posisi.'}
              className={`shrink-0 touch-none flex items-center justify-between px-4 py-2 bg-slate-50/90 border-b border-[#E5E7EB] text-[11px] font-mono text-slate-600 select-none transition-colors ${
                draggingId === 'dashboard' ? 'cursor-grabbing bg-slate-100' : 'cursor-grab hover:bg-slate-100/80'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]/40" />
                <span className="ml-1.5 font-medium text-slate-700">COAD V2 · Gym Management System</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                </svg>
                <span className="hidden sm:inline">{lang === 'en' ? 'Hold & drag window' : 'Tahan & geser jendela'}</span>
              </div>
            </div>

            {isMdViewport ? (
              <div
                ref={dashboardFrameRef}
                className="relative w-full overflow-hidden"
                style={{ height: Math.ceil(innerHeight * frameScale) }}
              >
                <div
                  ref={dashboardInnerRef}
                  style={{
                    width: 1140,
                    transform: `scale(${frameScale})`,
                    transformOrigin: 'top left',
                  }}
                >
                  <DashboardMockup embeddedInFrame />
                </div>
              </div>
            ) : (
              <DashboardMockup embeddedInFrame />
            )}
          </div>

          {/* ═══ SATELLITE CARDS STAGE (Stacks neatly under dashboard below 1100px; floats on sides >= 1100px) ═══ */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 min-[1100px]:mt-0 min-[1100px]:contents">
            {/* ═══ SATELLITE 1: LEFT TOP (TEAM CHAT / PRESENCE - CLEAN WHITE ATTIO CARD) ═══ */}
            {isLeftPopupOpen && (
              <div
                onPointerDownCapture={() => bringToFront('leftTop')}
                onClickCapture={() => bringToFront('leftTop')}
                onPointerDown={(e) => handlePointerDown('leftTop', leftPos, setLeftPos, e)}
                onDoubleClick={() => setLeftPos({ x: 0, y: 0 })}
                onMouseEnter={() => {
                  isHoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  isHoveredRef.current = false;
                }}
                title={lang === 'en' ? 'Drag to move. Double-click to reset position.' : 'Tahan & geser untuk memindahkan. Klik ganda untuk atur ulang posisi.'}
                className={`min-[1100px]:absolute min-[1100px]:-left-14 min-[1100px]:top-10 min-[1100px]:w-[258px] touch-none select-none transition-shadow duration-200 ${
                  draggingId === 'leftTop' ? 'cursor-grabbing shadow-2xl' : 'min-[1100px]:cursor-grab'
                }`}
                style={{
                  transform: isDesktopWide
                    ? `translate3d(${leftTopOffsetX + leftPos.x}px, ${leftPos.y}px, 0) scale(${satScale})`
                    : 'none',
                  opacity: isDesktopWide ? satOpacity : 1,
                  zIndex: getZIndex('leftTop'),
                  pointerEvents: isDesktopWide && scrollProgress <= 0.08 ? 'none' : 'auto',
                }}
              >
                <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-3.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.10)] transition-shadow duration-300 hover:shadow-[0_24px_55px_-12px_rgba(0,0,0,0.15)]">
                  {/* Minimal Channel Header */}
                  <div className="flex items-center justify-between mb-3 text-[12px] font-semibold text-slate-900 tracking-tight">
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 font-normal">#</span>
                      <span>{currentExchange.channel.replace('# ', '')}</span>
                    </div>
                    <button
                      type="button"
                      data-no-drag="true"
                      onClick={() => setIsLeftPopupOpen(false)}
                      title={lang === 'en' ? 'Close card' : 'Tutup kartu'}
                      aria-label={lang === 'en' ? 'Close card' : 'Tutup kartu'}
                      className="inline-flex items-center justify-center w-5 h-5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                    >
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.6}>
                        <path strokeLinecap="round" d="M3 3l6 6M9 3l-6 6" />
                      </svg>
                    </button>
                  </div>

                  {/* Rotating Message Exchange */}
                  <div
                    className={`flex flex-col gap-3 text-left transition-all duration-300 ease-out ${
                      isFading
                        ? 'opacity-0 translate-y-1 scale-[0.98]'
                        : 'opacity-100 translate-y-0 scale-100'
                    }`}
                  >
                    {/* Message 1: Staff / User */}
                    <div className="flex items-start gap-2.5">
                      <div
                        className={`w-[24px] h-[24px] rounded-[6px] ${currentExchange.user.avatarBg} text-white font-bold text-[10px] flex items-center justify-center shrink-0`}
                      >
                        {currentExchange.user.initial}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-1">
                          <span className="text-[11.5px] font-semibold text-slate-900">
                            {currentExchange.user.name}
                          </span>
                          <span className="text-[10.5px] text-slate-400 font-normal">
                            {currentExchange.user.time}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11.5px] leading-snug text-slate-700">
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-[#EBF3FE] text-[#1B66D9] font-medium text-[10.5px] mr-1">
                            {currentExchange.user.mention}
                          </span>
                          {currentExchange.user.question}
                        </p>
                      </div>
                    </div>

                    {/* Message 2: COAD Bot */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-[24px] h-[24px] rounded-[6px] bg-[#111111] text-white flex items-center justify-center shrink-0">
                        <span className="font-black text-[11px] tracking-tighter text-white font-sans">C</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-1">
                          <span className="text-[11.5px] font-semibold text-slate-900">
                            {currentExchange.bot.name}
                          </span>
                          <span className="text-[9px] font-bold px-1 py-0.5 rounded-[3px] bg-slate-100 text-slate-500 uppercase tracking-wider">
                            {currentExchange.bot.badge}
                          </span>
                          <span className="text-[10.5px] text-slate-400 font-normal">
                            {currentExchange.bot.time}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11.5px] leading-snug text-slate-700">
                          <strong className="font-semibold text-slate-900">
                            {currentExchange.bot.highlight}
                          </strong>
                          {currentExchange.bot.reply}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}


            {/* ═══ SATELLITE 3: RIGHT MIDDLE (LIVE MONITORING / VIDEO PREVIEW - CLEAN WHITE CARD) ═══ */}
            {isRightPopupOpen && (
              <div
                onPointerDownCapture={() => bringToFront('right')}
                onClickCapture={() => bringToFront('right')}
                onPointerDown={(e) => handlePointerDown('right', rightPos, setRightPos, e)}
                onDoubleClick={() => setRightPos({ x: 0, y: 0 })}
                title={lang === 'en' ? 'Drag to move. Double-click to reset position.' : 'Tahan & geser untuk memindahkan. Klik ganda untuk atur ulang posisi.'}
                className={`min-[1100px]:absolute min-[1100px]:-right-14 min-[1100px]:top-24 min-[1100px]:w-[310px] touch-none select-none transition-shadow duration-200 ${
                  draggingId === 'right' ? 'cursor-grabbing shadow-2xl' : 'min-[1100px]:cursor-grab'
                }`}
                style={{
                  transform: isDesktopWide
                    ? `translate3d(${rightOffsetX + rightPos.x}px, ${rightPos.y}px, 0) scale(${satScale})`
                    : 'none',
                  opacity: isDesktopWide ? satOpacity : 1,
                  zIndex: getZIndex('right'),
                  pointerEvents: isDesktopWide && scrollProgress <= 0.08 ? 'none' : 'auto',
                }}
              >
                <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-2.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.10)] transition-shadow duration-300 hover:shadow-[0_24px_55px_-12px_rgba(0,0,0,0.16)]">
                  {/* Minimal Monitoring Header */}
                  <div className="flex items-center justify-between px-1 pb-2 text-[11.5px] font-semibold text-slate-900">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      <span>{lang === 'en' ? 'Live Monitoring' : 'Monitoring Langsung'}</span>
                    </div>
                    <button
                      type="button"
                      data-no-drag="true"
                      onClick={() => setIsRightPopupOpen(false)}
                      title={lang === 'en' ? 'Close card' : 'Tutup kartu'}
                      aria-label={lang === 'en' ? 'Close card' : 'Tutup kartu'}
                      className="inline-flex items-center justify-center w-5 h-5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                    >
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.6}>
                        <path strokeLinecap="round" d="M3 3l6 6M9 3l-6 6" />
                      </svg>
                    </button>
                  </div>

                  {/* Video Player Container (Crisp HiDPI 2-step canvas overlay + clean light border) */}
                  <div className="relative rounded-xl overflow-hidden bg-white border border-[#E5E7EB]">
                    <video
                      ref={videoRef}
                      src="/brand/Demo%20COAD.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      disablePictureInPicture
                      onTimeUpdate={() => {
                        if (videoRef.current) {
                          setVideoProgress({
                            current: videoRef.current.currentTime || 0,
                            duration: videoRef.current.duration || 0,
                          });
                        }
                      }}
                      onLoadedMetadata={() => {
                        if (videoRef.current) {
                          setVideoProgress({
                            current: videoRef.current.currentTime || 0,
                            duration: videoRef.current.duration || 0,
                          });
                        }
                      }}
                      className="w-full aspect-video object-cover block pointer-events-none"
                    />
                    <canvas
                      ref={videoCanvasRef}
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full pointer-events-none block"
                    />

                    {/* Compact Bottom Progress & Time Scrim */}
                    <div className="absolute inset-x-0 bottom-0 px-2.5 pb-2 pt-5 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none select-none">
                      <div className="flex items-center justify-between text-white font-medium text-[11px] tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] mb-1 px-0.5">
                        <span className="font-mono">{formatVideoTime(videoProgress.current)}</span>
                        <span className="font-mono text-white/90">{formatVideoTime(videoProgress.duration)}</span>
                      </div>

                      <div className="relative w-full h-[3px] flex items-center">
                        <div
                          className="absolute inset-0 rounded-full overflow-hidden opacity-40"
                          style={{
                            backgroundImage:
                              'repeating-linear-gradient(90deg, #ffffff 0, #ffffff 28px, transparent 28px, transparent 32px)',
                          }}
                        />

                        <div
                          className="absolute left-0 top-0 bottom-0 rounded-l-full bg-white shadow-[0_0_4px_rgba(255,255,255,0.4)]"
                          style={{
                            width: `${
                              videoProgress.duration > 0
                                ? Math.min(100, Math.max(0, (videoProgress.current / videoProgress.duration) * 100))
                                : 0
                            }%`,
                          }}
                        />

                        <div
                          className="absolute -translate-x-1/2 w-2 h-2 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.6)] ring-1.5 ring-white/50"
                          style={{
                            left: `${
                              videoProgress.duration > 0
                                ? Math.min(100, Math.max(0, (videoProgress.current / videoProgress.duration) * 100))
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Sub-tabs / Interactive Chapter Pills synced with Demo COAD.mp4 */}
                  <div className="flex items-center gap-1 mt-2 pb-2 border-b border-slate-100 text-[10.5px] overflow-x-auto scrollbar-none">
                    {demoChapters.map((chapter) => {
                      const isActive = chapter.id === activeChapter.id;
                      return (
                        <button
                          key={chapter.id}
                          type="button"
                          data-no-drag="true"
                          onClick={() => handleJumpToChapter(chapter.startTime)}
                          className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                            isActive
                              ? 'bg-slate-100 text-slate-900 font-semibold'
                              : 'text-slate-400 hover:text-slate-600 font-medium'
                          }`}
                        >
                          {chapter.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Bottom Live Demo Context Row */}
                  <div className="mt-2 flex items-center justify-between gap-2 text-left">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={`w-6 h-6 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 transition-colors ${activeChapter.avatarClass}`}
                      >
                        {activeChapter.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11.5px] font-semibold text-slate-900 truncate">
                          {activeChapter.title}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">
                          {activeChapter.subtitle}
                        </div>
                      </div>
                    </div>

                    <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[9.5px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                      {activeChapter.badge}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </OuterTag>
  );
}
