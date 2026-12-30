'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanding } from './LandingContext';

type QuadrantId = 'easy' | 'efficient' | 'scalable' | 'reliable';
type AccentTone = 'blue' | 'amber' | 'violet' | 'emerald';

interface ToneStyle {
  hex: string;
  chipRest: string;
  chipActive: string;
  cardActive: string;
  quadChipRest: string;
  quadActive: string;
  dotActive: string;
}

const TONE_STYLES: Record<AccentTone, ToneStyle> = {
  blue: {
    hex: '#2563EB',
    chipRest: 'bg-blue-50 text-[#1D4ED8] border-blue-200/80 group-hover:border-blue-300',
    chipActive: 'bg-[#2563EB] text-white border-[#2563EB]',
    cardActive: 'border-[#2563EB] bg-blue-50/50 shadow-[0_6px_20px_-8px_rgba(37,99,235,0.22)] lg:translate-x-1.5',
    quadChipRest: 'bg-blue-50 text-[#1D4ED8]',
    quadActive: 'bg-blue-50/70 border-[#2563EB]',
    dotActive: 'bg-[#2563EB]',
  },
  amber: {
    hex: '#D97706',
    chipRest: 'bg-amber-50 text-[#B45309] border-amber-200/80 group-hover:border-amber-300',
    chipActive: 'bg-[#D97706] text-white border-[#D97706]',
    cardActive: 'border-[#D97706] bg-amber-50/50 shadow-[0_6px_20px_-8px_rgba(217,119,6,0.22)] lg:translate-x-1.5',
    quadChipRest: 'bg-amber-50 text-[#B45309]',
    quadActive: 'bg-amber-50/70 border-[#D97706]',
    dotActive: 'bg-[#D97706]',
  },
  violet: {
    hex: '#6C3FF5',
    chipRest: 'bg-violet-50 text-[#5B2FE0] border-violet-200/80 group-hover:border-violet-300',
    chipActive: 'bg-[#6C3FF5] text-white border-[#6C3FF5]',
    cardActive: 'border-[#6C3FF5] bg-violet-50/50 shadow-[0_6px_20px_-8px_rgba(108,63,245,0.22)] lg:translate-x-1.5',
    quadChipRest: 'bg-violet-50 text-[#5B2FE0]',
    quadActive: 'bg-violet-50/70 border-[#6C3FF5]',
    dotActive: 'bg-[#6C3FF5]',
  },
  emerald: {
    hex: '#059669',
    chipRest: 'bg-emerald-50 text-[#047857] border-emerald-200/80 group-hover:border-emerald-300',
    chipActive: 'bg-[#059669] text-white border-[#059669]',
    cardActive: 'border-[#059669] bg-emerald-50/50 shadow-[0_6px_20px_-8px_rgba(5,150,105,0.22)] lg:translate-x-1.5',
    quadChipRest: 'bg-emerald-50 text-[#047857]',
    quadActive: 'bg-emerald-50/70 border-[#059669]',
    dotActive: 'bg-[#059669]',
  },
};

const QUADRANT_TONES: Record<QuadrantId, AccentTone> = {
  easy: 'blue',
  efficient: 'amber',
  scalable: 'violet',
  reliable: 'emerald',
};

interface FlowSource {
  id: string;
  quadrant: QuadrantId;
  tone: AccentTone;
  name: string;
  detail: string;
  ballColor: string;
  pupil: { x: number; y: number };
}

interface QuadrantItem {
  id: QuadrantId;
  title: string;
  summary: string;
}

interface LineCoords {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

function ModuleIcon({ id, className = 'w-5 h-5' }: { id: string; className?: string }) {
  switch (id) {
    case 'fitness':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 9.5v5M6.5 7v10M6.5 12h11M17.5 7v10M20.5 9.5v5" />
        </svg>
      );
    case 'retail':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
        </svg>
      );
    case 'service':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0" />
        </svg>
      );
    case 'org':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
        </svg>
      );
    case 'custom':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
        </svg>
      );
    case 'easy':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      );
    case 'efficient':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
        </svg>
      );
    case 'scalable':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
        </svg>
      );
    default:
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
        </svg>
      );
  }
}

const COPY = {
  id: {
    aboutEyebrow: 'Tentang ETM Indonesia',
    manifesto: [
      { text: 'Easy to Manage', accent: true },
      { text: ' membangun aplikasi agar Anda ', accent: false },
      { text: 'lebih mudah mengelola bisnis Anda sendiri', accent: true },
      { text: ' setiap hari.', accent: false },
    ],
    detailLeftLabel: 'Fokus produk',
    detailLeftText:
      'Dimulai dari industri kebugaran lewat COAD, kami terus mengembangkan sistem manajemen terintegrasi untuk berbagai sektor bisnis dan organisasi.',
    detailRightLabel: 'Cara kami membangun',
    detailRightText:
      'Aplikasi dirancang mengikuti alur kerja harian di lapangan, sehingga tim Anda bisa langsung memakainya tanpa pelatihan panjang.',
    strengthsEyebrow: 'Keunggulan ETM',
    strengthsHeadline: 'Setiap kebutuhan bisnis, dibangun jadi sistem yang mudah dikelola.',
    strengths: [
      {
        id: 'ground',
        title: 'Dirancang dari alur nyata',
        description:
          'Setiap aplikasi dimulai dari kebiasaan kerja tim di lapangan agar langsung nyaman dipakai dalam operasional harian.',
      },
      {
        id: 'unified',
        title: 'Satu pintu pengelolaan',
        description:
          'Pencatatan harian, administrasi, hingga laporan disatukan dalam satu aplikasi web yang ringan diakses tim Anda.',
      },
      {
        id: 'grow',
        title: 'Tumbuh bersama bisnis Anda',
        description:
          'Dimulai dari kebutuhan inti hari ini dan siap diperluas saat layanan, cabang, atau skala organisasi Anda bertambah.',
      },
    ],
    flowSources: [
      {
        id: 'fitness',
        quadrant: 'easy' as QuadrantId,
        tone: 'blue' as AccentTone,
        name: 'Industri Kebugaran & Gym',
        detail: 'Dimulai lewat COAD untuk operasional harian',
        ballColor: '#2563EB',
        pupil: { x: -6.0, y: -4.0 },
      },
      {
        id: 'retail',
        quadrant: 'efficient' as QuadrantId,
        tone: 'amber' as AccentTone,
        name: 'Usaha Retail & Penjualan',
        detail: 'Pencatatan transaksi, stok, dan rekap usaha',
        ballColor: '#D97706',
        pupil: { x: -6.5, y: -2.0 },
      },
      {
        id: 'service',
        quadrant: 'efficient' as QuadrantId,
        tone: 'amber' as AccentTone,
        name: 'Bisnis Jasa & Layanan',
        detail: 'Alur layanan, penjadwalan, dan tim lapangan',
        ballColor: '#D97706',
        pupil: { x: -6.5, y: 0 },
      },
      {
        id: 'org',
        quadrant: 'scalable' as QuadrantId,
        tone: 'violet' as AccentTone,
        name: 'Komunitas & Organisasi',
        detail: 'Pendataan anggota dan administrasi teratur',
        ballColor: '#6C3FF5',
        pupil: { x: -6.5, y: 2.0 },
      },
      {
        id: 'custom',
        quadrant: 'reliable' as QuadrantId,
        tone: 'emerald' as AccentTone,
        name: 'Kebutuhan Internal Khusus',
        detail: 'Aplikasi custom mengikuti proses usaha Anda',
        ballColor: '#059669',
        pupil: { x: -6.0, y: 4.0 },
      },
    ] as FlowSource[],
    hubTitle: 'Pusat sistem terpadu ETM Indonesia',
    unifiedTitle: 'ETM Easy to Manage System',
    quadrants: [
      {
        id: 'easy' as QuadrantId,
        title: 'Mudah digunakan',
        summary: 'Langsung dipakai tanpa pelatihan rumit.',
      },
      {
        id: 'efficient' as QuadrantId,
        title: 'Operasional efisien',
        summary: 'Alur harian berjalan rapi dan otomatis.',
      },
      {
        id: 'scalable' as QuadrantId,
        title: 'Skalabel & fleksibel',
        summary: 'Tumbuh mengikuti skala bisnis Anda.',
      },
      {
        id: 'reliable' as QuadrantId,
        title: 'Andal & aman',
        summary: 'Data terstruktur dengan hak akses jelas.',
      },
    ] as QuadrantItem[],
  },
  en: {
    aboutEyebrow: 'About ETM Indonesia',
    manifesto: [
      { text: 'Easy to Manage', accent: true },
      { text: ' builds applications that make it ', accent: false },
      { text: 'easier for you to run your own business', accent: true },
      { text: ' every day.', accent: false },
    ],
    detailLeftLabel: 'Product focus',
    detailLeftText:
      'Starting with the fitness industry through COAD, we continue building integrated management systems for businesses and organizations across sectors.',
    detailRightLabel: 'How we build',
    detailRightText:
      'Every application follows real day-to-day workflows so your team can start using it without lengthy training.',
    strengthsEyebrow: 'Why ETM',
    strengthsHeadline: 'Every business need, built into a system that is easy to manage.',
    strengths: [
      {
        id: 'ground',
        title: 'Built from real workflows',
        description:
          'Every application starts from how teams work on the ground so it feels natural in daily operations.',
      },
      {
        id: 'unified',
        title: 'One place to manage',
        description:
          'Daily logging, administration, and reporting come together in one lightweight web application.',
      },
      {
        id: 'grow',
        title: 'Grows with your business',
        description:
          'Starts with your core needs today and expands smoothly as your services, branches, or team grow.',
      },
    ],
    flowSources: [
      {
        id: 'fitness',
        quadrant: 'easy' as QuadrantId,
        tone: 'blue' as AccentTone,
        name: 'Fitness & Gym Sector',
        detail: 'Started with COAD for daily club operations',
        ballColor: '#2563EB',
        pupil: { x: -6.0, y: -4.0 },
      },
      {
        id: 'retail',
        quadrant: 'efficient' as QuadrantId,
        tone: 'amber' as AccentTone,
        name: 'Retail & Commerce',
        detail: 'Sales records, stock flow, and daily recaps',
        ballColor: '#D97706',
        pupil: { x: -6.5, y: -2.0 },
      },
      {
        id: 'service',
        quadrant: 'efficient' as QuadrantId,
        tone: 'amber' as AccentTone,
        name: 'Service Businesses',
        detail: 'Client bookings, schedules, and field teams',
        ballColor: '#D97706',
        pupil: { x: -6.5, y: 0 },
      },
      {
        id: 'org',
        quadrant: 'scalable' as QuadrantId,
        tone: 'violet' as AccentTone,
        name: 'Communities & Organizations',
        detail: 'Member records and structured administration',
        ballColor: '#6C3FF5',
        pupil: { x: -6.5, y: 2.0 },
      },
      {
        id: 'custom',
        quadrant: 'reliable' as QuadrantId,
        tone: 'emerald' as AccentTone,
        name: 'Custom Internal Workflows',
        detail: 'Tailored applications for your own processes',
        ballColor: '#059669',
        pupil: { x: -6.0, y: 4.0 },
      },
    ] as FlowSource[],
    hubTitle: 'ETM Indonesia unified hub',
    unifiedTitle: 'ETM Easy to Manage System',
    quadrants: [
      {
        id: 'easy' as QuadrantId,
        title: 'Easy to use',
        summary: 'Ready to use without steep training.',
      },
      {
        id: 'efficient' as QuadrantId,
        title: 'Efficient operations',
        summary: 'Daily workflows run tidy and automated.',
      },
      {
        id: 'scalable' as QuadrantId,
        title: 'Scalable & flexible',
        summary: 'Scales cleanly as your business grows.',
      },
      {
        id: 'reliable' as QuadrantId,
        title: 'Reliable & secure',
        summary: 'Structured data with clear role access.',
      },
    ] as QuadrantItem[],
  },
} as const;

export default function EtmCompanySection() {
  const { lang, isAnimationsPaused } = useLanding();
  const copy = COPY[lang];

  const headingRef = useRef<HTMLHeadingElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [systemReducedMotion, setSystemReducedMotion] = useState<boolean>(false);

  // Interactive converging hub state for #keunggulan
  const [hoveredSourceId, setHoveredSourceId] = useState<string | null>(null);
  const [pinnedSourceId, setPinnedSourceId] = useState<string | null>(null);
  const [hoveredQuadrantId, setHoveredQuadrantId] = useState<QuadrantId | null>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);

  const isInteractingRef = useRef(false);
  const isPausedRef = useRef(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const faceRef = useRef<HTMLButtonElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  const [lines, setLines] = useState<LineCoords[]>([]);
  const [rightLine, setRightLine] = useState<LineCoords | null>(null);

  const effectivePaused = systemReducedMotion || isAnimationsPaused;
  const activeSourceId = hoveredSourceId ?? pinnedSourceId;
  const activeSourceObj = copy.flowSources.find((s) => s.id === activeSourceId) ?? null;
  const highlightedQuadrant: QuadrantId | null =
    hoveredQuadrantId ?? activeSourceObj?.quadrant ?? null;

  useEffect(() => {
    isPausedRef.current = effectivePaused;
  }, [effectivePaused]);

  // Listen to OS prefers-reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setSystemReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Smooth 60fps scroll-linked blur-to-sharp illumination tied directly to the #tentang <h2>
  useEffect(() => {
    if (effectivePaused) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const el = headingRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.90;
      const end = vh * 0.36;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setScrollProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [effectivePaused]);

  // Pixel-exact SVG connector calculation attached directly to card borders (desktop lg+)
  const updateLineCoordinates = useCallback(() => {
    if (!canvasRef.current || !faceRef.current) return;
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const faceRect = faceRef.current.getBoundingClientRect();
    if (faceRect.width === 0 || faceRect.height === 0) return;

    const faceCenterX = faceRect.left + faceRect.width / 2 - canvasRect.left;
    const faceCenterY = faceRect.top + faceRect.height / 2 - canvasRect.top;

    const calculatedLines: LineCoords[] = cardRefs.current
      .map((card) => {
        if (!card) return null;
        const cardRect = card.getBoundingClientRect();
        if (cardRect.width === 0) return null;
        return {
          x1: cardRect.right - canvasRect.left - 2,
          y1: cardRect.top + cardRect.height / 2 - canvasRect.top,
          x2: faceCenterX,
          y2: faceCenterY,
        };
      })
      .filter((l): l is LineCoords => l !== null);

    setLines(calculatedLines);

    if (rightCardRef.current) {
      const rCardRect = rightCardRef.current.getBoundingClientRect();
      setRightLine({
        x1: faceCenterX,
        y1: faceCenterY,
        x2: rCardRect.left - canvasRect.left + 2,
        y2: rCardRect.top + rCardRect.height / 2 - canvasRect.top,
      });
    }
  }, []);

  useEffect(() => {
    updateLineCoordinates();

    const handleResize = () => {
      window.requestAnimationFrame(updateLineCoordinates);
    };

    window.addEventListener('resize', handleResize);
    const timer = window.setTimeout(updateLineCoordinates, 180);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && canvasRef.current) {
      ro = new ResizeObserver(handleResize);
      ro.observe(canvasRef.current);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.clearTimeout(timer);
      if (ro) ro.disconnect();
    };
  }, [updateLineCoordinates, lang]);

  // Sync character eyes to active source card or hovered right quadrant
  useEffect(() => {
    if (activeSourceObj) {
      isInteractingRef.current = true;
      setPupilOffset(activeSourceObj.pupil);
    } else if (hoveredQuadrantId) {
      isInteractingRef.current = true;
      setPupilOffset({ x: 6.2, y: 0 });
    } else {
      isInteractingRef.current = false;
      setPupilOffset({ x: 0, y: 0 });
    }
  }, [activeSourceObj, hoveredQuadrantId]);

  // Authentic glancing & natural blinking routine (pauses when animations paused or reduced motion)
  useEffect(() => {
    let isCancelled = false;

    const runGlanceRoutine = async () => {
      while (!isCancelled) {
        if (isInteractingRef.current || isPausedRef.current) {
          await new Promise((r) => setTimeout(r, 300));
          continue;
        }

        // Look left toward incoming operational modules
        setPupilOffset({ x: -6.2, y: -0.5 });
        await new Promise((r) => setTimeout(r, 2200));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // Natural blink
        setIsBlinking(true);
        await new Promise((r) => setTimeout(r, 120));
        setIsBlinking(false);
        await new Promise((r) => setTimeout(r, 200));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // Look right toward unified ETM Management System
        setPupilOffset({ x: 6.2, y: 0 });
        await new Promise((r) => setTimeout(r, 2000));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // Natural blink
        setIsBlinking(true);
        await new Promise((r) => setTimeout(r, 120));
        setIsBlinking(false);
        await new Promise((r) => setTimeout(r, 200));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // Look center
        setPupilOffset({ x: 0, y: 0 });
        await new Promise((r) => setTimeout(r, 2200));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // Subtle glance top-left
        setPupilOffset({ x: -2.4, y: -2.4 });
        await new Promise((r) => setTimeout(r, 1500));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // Blink back to center
        setIsBlinking(true);
        await new Promise((r) => setTimeout(r, 120));
        setIsBlinking(false);
        setPupilOffset({ x: 0, y: 0 });
        await new Promise((r) => setTimeout(r, 1800));
      }
    };

    runGlanceRoutine();

    return () => {
      isCancelled = true;
    };
  }, []);

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (effectivePaused || activeSourceId || hoveredQuadrantId) return;
    isInteractingRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(6.2, Math.hypot(dx, dy) / 36);
    setPupilOffset({
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
    });
  };

  const handleCanvasMouseLeave = () => {
    if (!pinnedSourceId) {
      isInteractingRef.current = false;
      setPupilOffset({ x: 0, y: 0 });
    }
  };

  const triggerFaceBlink = () => {
    setPinnedSourceId(null);
    setHoveredSourceId(null);
    setHoveredQuadrantId(null);
    setPupilOffset({ x: 0, y: 0 });
    setIsBlinking(true);
    window.setTimeout(() => setIsBlinking(false), 180);
  };

  const manifestoWords = copy.manifesto.flatMap((seg) =>
    seg.text
      .split(/(\s+)/)
      .filter((part) => part.length > 0)
      .map((part) => ({ text: part, accent: seg.accent, isSpace: /^\s+$/.test(part) }))
  );
  const wordCount = manifestoWords.filter((w) => !w.isSpace).length;

  const detailProgress = effectivePaused
    ? 1
    : Math.min(1, Math.max(0, (scrollProgress - 0.52) / 0.44));

  let nonSpaceIndex = 0;

  return (
    <div data-nav-theme="light" className="w-full bg-white text-[#14102B]">
      {/* ═══ 1. TENTANG ETM = EASY TO MANAGE (CLEAN EDITORIAL BLUR-TO-SHARP MANIFESTO) ═══ */}
      <section
        id="tentang"
        className="relative py-24 sm:py-32 lg:py-40 border-b border-[#EAE8F2] scroll-mt-16 overflow-x-clip"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quiet architectural top line */}
          <div className="pb-6 border-b border-[#EAE8F2]">
            <p className="text-[13px] font-semibold tracking-[-0.01em] text-[#5B2FE0]">
              {copy.aboutEyebrow}
            </p>
          </div>

          {/* Scroll-driven blur-to-sharp editorial manifesto */}
          <div className="py-12 sm:py-16 lg:py-20">
            <h2
              ref={headingRef}
              className="font-display font-semibold text-[28px] sm:text-[40px] lg:text-[48px] leading-[1.2] tracking-[-0.03em] max-w-[1020px] text-balance"
            >
              {manifestoWords.map((token, idx) => {
                if (token.isSpace) {
                  return <React.Fragment key={idx}>{token.text}</React.Fragment>;
                }

                const currentWordIdx = nonSpaceIndex++;
                const thresholdStart = (currentWordIdx / Math.max(1, wordCount)) * 0.78;
                const localProgress = effectivePaused
                  ? 1
                  : Math.min(1, Math.max(0, (scrollProgress - thresholdStart) / 0.22));

                const targetColor = token.accent ? '#6C3FF5' : '#14102B';
                const wordOpacity = 0.22 + localProgress * 0.78;
                const blurPx = (1 - localProgress) * 8;

                return (
                  <span
                    key={idx}
                    className="inline-block will-change-[filter,opacity]"
                    style={{
                      color: targetColor,
                      opacity: wordOpacity,
                      filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
                      transition: effectivePaused ? 'none' : 'opacity 160ms linear, filter 160ms linear',
                    }}
                  >
                    {token.text}
                  </span>
                );
              })}
            </h2>
          </div>

          {/* Architectural hairline rule that draws cleanly with scroll */}
          <div className="relative h-px w-full bg-[#EAE8F2] overflow-hidden" aria-hidden="true">
            <div
              className="absolute inset-y-0 left-0 w-full bg-[#14102B]/25 origin-left"
              style={{
                transform: `scaleX(${effectivePaused ? 1 : scrollProgress})`,
                transition: effectivePaused ? 'none' : 'transform 160ms linear',
              }}
            />
          </div>

          {/* Clean 2-column supporting detail strip */}
          <div className="pt-10 sm:pt-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            <div
              className="md:col-span-6"
              style={{
                opacity: effectivePaused ? 1 : 0.3 + detailProgress * 0.7,
                filter:
                  effectivePaused || detailProgress > 0.96
                    ? 'none'
                    : `blur(${((1 - detailProgress) * 4).toFixed(2)}px)`,
                transform: effectivePaused
                  ? 'none'
                  : `translate3d(0, ${((1 - detailProgress) * 12).toFixed(1)}px, 0)`,
                transition: effectivePaused
                  ? 'none'
                  : 'opacity 220ms ease-out, filter 220ms ease-out, transform 240ms ease-out',
              }}
            >
              <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[#14102B]">
                {copy.detailLeftLabel}
              </h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.68] text-[#525866] max-w-[46ch]">
                {copy.detailLeftText}
              </p>
            </div>

            <div
              className="md:col-span-6"
              style={{
                opacity: effectivePaused ? 1 : 0.3 + detailProgress * 0.7,
                filter:
                  effectivePaused || detailProgress > 0.96
                    ? 'none'
                    : `blur(${((1 - detailProgress) * 4).toFixed(2)}px)`,
                transform: effectivePaused
                  ? 'none'
                  : `translate3d(0, ${((1 - detailProgress) * 12).toFixed(1)}px, 0)`,
                transition: effectivePaused
                  ? 'none'
                  : 'opacity 220ms ease-out, filter 220ms ease-out, transform 240ms ease-out',
              }}
            >
              <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[#14102B]">
                {copy.detailRightLabel}
              </h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.68] text-[#525866] max-w-[46ch]">
                {copy.detailRightText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 2. KEUNGGULAN ETM (CONNECTED ECOSYSTEM FLOW ON CLEAN LIGHT CANVAS) ═══ */}
      <section
        id="keunggulan"
        data-nav-theme="light"
        className="relative w-full bg-white py-20 sm:py-28 lg:py-32 border-b border-[#EAE8F2] scroll-mt-16 overflow-x-clip"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Header + 4 ETM Core Strength Pillars */}
          <div className="text-left mb-12 sm:mb-16">
            <p className="text-[13px] font-semibold tracking-[-0.01em] text-[#5B2FE0]">
              {copy.strengthsEyebrow}
            </p>
            <h2 className="mt-3 font-display font-semibold text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.16] tracking-[-0.03em] text-[#14102B] max-w-[24ch] text-balance">
              {copy.strengthsHeadline}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-14 mt-9 sm:mt-11 pt-8 sm:pt-10 border-t border-[#EAE8F2]">
              {copy.strengths.map((item) => (
                <div key={item.id}>
                  <h3 className="font-semibold text-[16px] sm:text-[17px] text-[#14102B] tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-[#525866] leading-[1.65]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Converging Workflow Canvas */}
          <div
            ref={canvasRef}
            onMouseMove={handleCanvasMouseMove}
            onMouseLeave={handleCanvasMouseLeave}
            className="relative w-full pt-2 pb-4 sm:pt-4 sm:pb-6"
          >
            {/* Desktop pixel-locked SVG dashed connectors & flowing data balls */}
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              {lines.map((line, idx) => {
                const src = copy.flowSources[idx];
                const isLineActive =
                  src &&
                  (activeSourceId === src.id ||
                    (hoveredQuadrantId !== null && src.quadrant === hoveredQuadrantId));
                const activeStroke = src ? TONE_STYLES[src.tone].hex : '#6C3FF5';

                return (
                  <g key={src ? src.id : idx}>
                    <line
                      x1={line.x1}
                      y1={line.y1}
                      x2={line.x2}
                      y2={line.y2}
                      stroke={isLineActive ? activeStroke : '#CBD5E1'}
                      strokeWidth={isLineActive ? 2.2 : 1.7}
                      strokeDasharray="5 5"
                    />
                    <circle
                      cx={line.x1}
                      cy={line.y1}
                      r={isLineActive ? 5.4 : 4.6}
                      fill={src?.ballColor || '#2563EB'}
                      opacity={effectivePaused ? 0.35 : 0.95}
                    >
                      {!effectivePaused && (
                        <>
                          <animate
                            attributeName="cx"
                            from={line.x1}
                            to={line.x2}
                            dur="1.15s"
                            repeatCount="indefinite"
                            begin={`${idx * 0.22}s`}
                          />
                          <animate
                            attributeName="cy"
                            from={line.y1}
                            to={line.y2}
                            dur="1.15s"
                            repeatCount="indefinite"
                            begin={`${idx * 0.22}s`}
                          />
                        </>
                      )}
                    </circle>
                  </g>
                );
              })}

              {rightLine && (
                <g>
                  <line
                    x1={rightLine.x1}
                    y1={rightLine.y1}
                    x2={rightLine.x2}
                    y2={rightLine.y2}
                    stroke={
                      activeSourceObj
                        ? TONE_STYLES[activeSourceObj.tone].hex
                        : highlightedQuadrant
                          ? TONE_STYLES[QUADRANT_TONES[highlightedQuadrant]].hex
                          : '#CBD5E1'
                    }
                    strokeWidth={highlightedQuadrant ? 2.2 : 1.7}
                    strokeDasharray="5 5"
                  />
                  <circle
                    cx={rightLine.x1}
                    cy={rightLine.y1}
                    r="5.0"
                    fill="#14102B"
                    opacity={effectivePaused ? 0.35 : 0.92}
                  >
                    {!effectivePaused && (
                      <>
                        <animate
                          attributeName="cx"
                          from={rightLine.x1}
                          to={rightLine.x2}
                          dur="0.9s"
                          repeatCount="indefinite"
                          begin="0.15s"
                        />
                        <animate
                          attributeName="cy"
                          from={rightLine.y1}
                          to={rightLine.y2}
                          dur="0.9s"
                          repeatCount="indefinite"
                          begin="0.15s"
                        />
                      </>
                    )}
                  </circle>
                </g>
              )}
            </svg>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
              {/* LEFT: 5 Business Sector Cards (5 cols desktop, balanced with coad-v1) */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-4 relative z-10">
                {copy.flowSources.map((item, idx) => {
                  const isActive =
                    activeSourceId === item.id ||
                    (hoveredQuadrantId !== null && item.quadrant === hoveredQuadrantId);
                  const isPinned = pinnedSourceId === item.id;
                  const tone = TONE_STYLES[item.tone];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      aria-pressed={isPinned}
                      onMouseEnter={() => setHoveredSourceId(item.id)}
                      onMouseLeave={() => setHoveredSourceId(null)}
                      onFocus={() => setHoveredSourceId(item.id)}
                      onBlur={() => setHoveredSourceId(null)}
                      onClick={() =>
                        setPinnedSourceId((prev) => (prev === item.id ? null : item.id))
                      }
                      className={`group relative w-full text-left rounded-2xl bg-white border p-4 sm:p-[18px] min-h-[68px] transition-all duration-200 cursor-pointer flex items-center justify-between gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14102B] focus-visible:ring-offset-2 ${
                        idx === copy.flowSources.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                      } ${
                        isActive
                          ? tone.cardActive
                          : 'border-[#E6E4F0] shadow-[0_1px_3px_rgba(20,16,43,0.04)] hover:border-slate-300 hover:shadow-[0_4px_14px_-6px_rgba(20,16,43,0.1)]'
                      }`}
                    >
                      {/* Desktop right-edge connector anchor */}
                      <span
                        aria-hidden="true"
                        className={`hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border border-white z-20 pointer-events-none transition-colors ${
                          isActive ? tone.dotActive : 'bg-[#CBD5E1]'
                        }`}
                      />

                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                            isActive ? tone.chipActive : tone.chipRest
                          }`}
                        >
                          <ModuleIcon id={item.id} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#14102B] leading-snug">
                            {item.name}
                          </div>
                          <div className="text-[13px] text-[#525866] leading-snug mt-0.5">
                            {item.detail}
                          </div>
                        </div>
                      </div>

                      {/* Connected check indicator */}
                      <span
                        aria-hidden="true"
                        className="w-6 h-6 rounded-full bg-[#047857] text-white flex items-center justify-center shrink-0"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* MIDDLE: Glancing Character Hub Node (2 cols desktop for clean dashed-line spacing on both sides) */}
              <div className="lg:col-span-2 flex flex-col items-center justify-center relative py-2 lg:py-0 lg:min-h-[420px]">
                {/* Mobile/tablet top vertical dashed bridge */}
                <span
                  aria-hidden="true"
                  className="lg:hidden block w-px h-7 border-l-2 border-dashed border-[#CBD5E1] mb-2"
                />

                <button
                  ref={faceRef}
                  type="button"
                  title={copy.hubTitle}
                  aria-label={copy.hubTitle}
                  onMouseEnter={() => {
                    isInteractingRef.current = true;
                    setPupilOffset({ x: 0, y: 0 });
                    setIsBlinking(true);
                    window.setTimeout(() => setIsBlinking(false), 180);
                  }}
                  onMouseLeave={() => {
                    if (!pinnedSourceId) {
                      isInteractingRef.current = false;
                    }
                  }}
                  onClick={triggerFaceBlink}
                  className="relative z-10 w-[86px] h-[106px] lg:w-[98px] lg:h-[120px] rounded-3xl bg-[radial-gradient(circle_at_50%_54%,rgba(255,255,255,0.98)_42%,rgba(255,255,255,0)_72%)] flex items-center justify-center cursor-pointer select-none transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14102B] focus-visible:ring-offset-4"
                >
                  <svg
                    viewBox="0 0 120 148"
                    className="w-full h-full overflow-visible"
                    fill="none"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Soft floating ground shadow */}
                    <ellipse
                      cx="59"
                      cy="139"
                      rx="29"
                      ry="5.2"
                      fill="#14102B"
                      fillOpacity="0.14"
                    />

                    {/* Main floating character group */}
                    <g>
                      {/* Antenna collar + tapered stem + ball tip */}
                      <path
                        d="M 48.5 34 C 50 28.5 67 28.5 68.5 34 C 63 36.5 54 36.5 48.5 34 Z"
                        fill="#F4F2FA"
                        stroke="#14102B"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 55.2 31.5 L 57.5 11.5 L 60.5 11.5 L 62.8 31.5 C 60.5 32.8 57.5 32.8 55.2 31.5 Z"
                        fill="#473D75"
                        stroke="#14102B"
                        strokeWidth="2.3"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="59"
                        cy="9.5"
                        r="4.2"
                        fill={
                          activeSourceObj
                            ? TONE_STYLES[activeSourceObj.tone].hex
                            : highlightedQuadrant
                              ? TONE_STYLES[QUADRANT_TONES[highlightedQuadrant]].hex
                              : '#6C3FF5'
                        }
                        stroke="#14102B"
                        strokeWidth="2.3"
                        style={{ transition: 'fill 200ms ease' }}
                      />

                      {/* ETM Indigo-Slate dome robot head */}
                      <path
                        d="M 25 84 L 25 66 C 25 44 40 31 59.5 31 C 79.5 31 94.5 44.5 94.5 66.5 L 94.5 85 C 94.5 101 80 112 59.5 112 C 39 112 25 100.5 25 84 Z"
                        fill="#473D75"
                        stroke="#14102B"
                        strokeWidth="2.6"
                        strokeLinejoin="round"
                      />

                      {/* Subtle top-left dome sheen */}
                      <path
                        d="M 33 58 C 35 45 45 38 56 37"
                        stroke="#FFFFFF"
                        strokeOpacity="0.2"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />

                      {/* Expressive glancing & blinking oval eyes + C-curve nose */}
                      <g
                        style={{
                          transform: `translate(${(pupilOffset.x * 0.65).toFixed(2)}px, ${(pupilOffset.y * 0.55).toFixed(2)}px)`,
                          transition: effectivePaused
                            ? 'none'
                            : 'transform 0.22s cubic-bezier(0.2, 0, 0, 1)',
                        }}
                      >
                        {/* Left oval eye */}
                        <ellipse
                          cx="39.5"
                          cy="65.5"
                          rx="7.2"
                          ry={isBlinking ? 1.2 : 12.8}
                          fill="#14102B"
                          stroke="#14102B"
                          strokeWidth="2.2"
                          style={{ transition: 'ry 0.08s ease-in-out' }}
                        />
                        {!isBlinking && (
                          <ellipse
                            cx="37.4"
                            cy="60.5"
                            rx="1.8"
                            ry="3.2"
                            fill="#FFFFFF"
                            fillOpacity="0.28"
                          />
                        )}

                        {/* Right oval eye */}
                        <ellipse
                          cx="67.5"
                          cy="65.5"
                          rx="8.0"
                          ry={isBlinking ? 1.2 : 13.4}
                          fill="#14102B"
                          stroke="#14102B"
                          strokeWidth="2.2"
                          style={{ transition: 'ry 0.08s ease-in-out' }}
                        />
                        {!isBlinking && (
                          <ellipse
                            cx="65.2"
                            cy="60.2"
                            rx="2.0"
                            ry="3.4"
                            fill="#FFFFFF"
                            fillOpacity="0.28"
                          />
                        )}

                        {/* Cute C-curve nose */}
                        <path
                          d="M 55.5 70.5 C 49.5 70.2 48.5 78.2 55.2 78.6"
                          stroke="#14102B"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </g>

                      {/* Happy subtle chin shadow inside mouth curve */}
                      <path
                        d="M 35 89 C 43 96 60 96 67 89"
                        fill="#322959"
                        stroke="#14102B"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />

                      {/* Soft cool lavender-white cloud beard */}
                      <path
                        d="M 24.5 77
                           C 17 82 15.5 94 22.5 100.5
                           C 22 108 27.5 114.5 34.5 114.5
                           C 38.5 121.5 47 123 51.5 122
                           C 54.5 126.5 57.5 129.5 59.5 132
                           C 62 128 65.5 125 70.5 122
                           C 76.5 123 84 119.5 86.5 113.5
                           C 94.5 113.5 100.5 106 99 98
                           C 103 92.5 102.5 82.5 96.5 75.5
                           C 96 81.5 93 86.5 87.5 90
                           C 82 87 74.5 89 70.5 95
                           C 64 99 47.5 99.5 40 94.5
                           C 34 95 27.5 89.5 24.5 77 Z"
                        fill="#F4F2FA"
                        stroke="#14102B"
                        strokeWidth="2.6"
                        strokeLinejoin="round"
                      />

                      {/* Subtle cool-lavender beard depth curves */}
                      <path
                        d="M 35 113.5 C 38 109.5 43.5 108 48 110 M 70 110 C 75.5 108 81 110 84.5 113"
                        stroke="#D8D1EC"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />

                      {/* Soft lavender-white mustache curving cleanly over the smile */}
                      <path
                        d="M 26 92.5
                           C 28.5 86 35 81.5 42.5 82.5
                           C 48 80 56 80 61.5 82.5
                           C 68 82.5 74 86.5 76.5 92
                           C 72.5 94 67.5 93.2 63.5 89.5
                           C 57 93 47 93.2 40.5 89.5
                           C 36 93 30.5 94 26 92.5 Z"
                        fill="#FAF9FD"
                        stroke="#14102B"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                    </g>
                  </svg>
                </button>

                {/* Mobile/tablet bottom vertical dashed bridge */}
                <span
                  aria-hidden="true"
                  className="lg:hidden block w-px h-7 border-l-2 border-dashed border-[#CBD5E1] mt-2"
                />
              </div>

              {/* RIGHT: Unified ETM Easy to Manage System Card (5 cols desktop, airy open layout matching coad-v1) */}
              <div
                ref={rightCardRef}
                onMouseEnter={() => {
                  isInteractingRef.current = true;
                  setPupilOffset({ x: 6.2, y: 0 });
                }}
                onMouseLeave={() => {
                  setHoveredQuadrantId(null);
                  if (!pinnedSourceId) {
                    isInteractingRef.current = false;
                    setPupilOffset({ x: 0, y: 0 });
                  }
                }}
                className="lg:col-span-5 relative z-10"
              >
                <div className="relative rounded-[24px] lg:rounded-[28px] bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)]">
                  {/* Desktop left-edge connector anchor */}
                  <span
                    aria-hidden="true"
                    className={`hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border border-white z-20 pointer-events-none transition-colors ${
                      activeSourceObj
                        ? TONE_STYLES[activeSourceObj.tone].dotActive
                        : highlightedQuadrant
                          ? TONE_STYLES[QUADRANT_TONES[highlightedQuadrant]].dotActive
                          : 'bg-[#CBD5E1]'
                    }`}
                  />

                  <div className="mb-7 sm:mb-8 pb-5 border-b border-slate-100">
                    <h3 className="font-display font-bold text-[24px] sm:text-[28px] lg:text-[30px] leading-[1.18] text-[#14102B] tracking-[-0.025em]">
                      {copy.unifiedTitle}
                    </h3>
                  </div>

                  {/* 4 Clean Open Quadrants directly on white canvas (no boxed-in sub-cards) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7">
                    {copy.quadrants.map((quad) => {
                      const isQuadActive = highlightedQuadrant === quad.id;
                      const linkedSource = copy.flowSources.find((s) => s.quadrant === quad.id);
                      const quadTone = TONE_STYLES[QUADRANT_TONES[quad.id]];

                      return (
                        <button
                          key={quad.id}
                          type="button"
                          aria-pressed={isQuadActive}
                          onMouseEnter={() => setHoveredQuadrantId(quad.id)}
                          onMouseLeave={() => setHoveredQuadrantId(null)}
                          onFocus={() => setHoveredQuadrantId(quad.id)}
                          onBlur={() => setHoveredQuadrantId(null)}
                          onClick={() => {
                            if (!linkedSource) return;
                            setPinnedSourceId((prev) =>
                              prev === linkedSource.id ? null : linkedSource.id
                            );
                          }}
                          className={`flex flex-col justify-start text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14102B] focus-visible:ring-offset-1 ${
                            isQuadActive
                              ? quadTone.quadActive
                              : 'border-transparent hover:bg-slate-50/80'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 mb-2">
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                isQuadActive ? quadTone.chipActive : quadTone.quadChipRest
                              }`}
                            >
                              <ModuleIcon id={quad.id} className="w-4 h-4" />
                            </span>
                            <span className="text-[14.5px] sm:text-[15px] font-bold text-[#14102B] tracking-[-0.015em] leading-snug">
                              {quad.title}
                            </span>
                          </div>
                          <p className="text-[13px] leading-[1.55] text-[#525866] pl-[38px]">
                            {quad.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
