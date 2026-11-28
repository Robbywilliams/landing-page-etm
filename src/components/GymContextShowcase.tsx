'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanding } from './LandingContext';

interface IntegrationSource {
  id: string;
  name: string;
  count: string;
  iconBg: string;
  iconColor: string;
  ballColor: string;
  category: 'access' | 'finance' | 'trainer' | 'retention';
  iconSvg: React.ReactNode;
}

const sourcesId: IntegrationSource[] = [
  {
    id: 'turnstile',
    name: 'Gate Face ID & Scan QR',
    count: '1.420 scan presensi hari ini',
    iconBg: 'bg-blue-50 text-blue-600 border border-blue-200/60',
    iconColor: 'text-blue-600',
    ballColor: '#2563EB',
    category: 'access',
    iconSvg: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM16.5 13.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75ZM16.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 16.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75Z" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp CRM Gateway',
    count: '284 pesan perpanjangan terkirim',
    iconBg: 'bg-emerald-50 text-emerald-600 border border-emerald-200/60',
    iconColor: 'text-emerald-600',
    ballColor: '#10B981',
    category: 'retention',
    iconSvg: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
      </svg>
    ),
  },
  {
    id: 'pos',
    name: 'Kasir POS & F&B',
    count: '126 transaksi closing hari ini',
    iconBg: 'bg-amber-50 text-amber-600 border border-amber-200/60',
    iconColor: 'text-amber-600',
    ballColor: '#F59E0B',
    category: 'finance',
    iconSvg: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
      </svg>
    ),
  },
  {
    id: 'qris',
    name: 'Payment QRIS & EDC',
    count: 'Rp 42,5 jt auto-reconciliation',
    iconBg: 'bg-teal-50 text-teal-600 border border-teal-200/60',
    iconColor: 'text-teal-600',
    ballColor: '#0D9488',
    category: 'finance',
    iconSvg: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
  {
    id: 'trainer',
    name: 'Sesi Trainer & Jadwal Kelas',
    count: '38 sesi terkonfirmasi aktif',
    iconBg: 'bg-purple-50 text-purple-600 border border-purple-200/60',
    iconColor: 'text-purple-600',
    ballColor: '#8B5CF6',
    category: 'trainer',
    iconSvg: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const sourcesEn: IntegrationSource[] = [
  {
    id: 'turnstile',
    name: 'Face ID & QR Turnstile Gate',
    count: '1,420 check-in scans today',
    iconBg: 'bg-blue-50 text-blue-600 border border-blue-200/60',
    iconColor: 'text-blue-600',
    ballColor: '#2563EB',
    category: 'access',
    iconSvg: sourcesId[0].iconSvg,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp CRM Gateway',
    count: '284 automated renewal notices sent',
    iconBg: 'bg-emerald-50 text-emerald-600 border border-emerald-200/60',
    iconColor: 'text-emerald-600',
    ballColor: '#10B981',
    category: 'retention',
    iconSvg: sourcesId[1].iconSvg,
  },
  {
    id: 'pos',
    name: 'POS Cashier & Pro Shop',
    count: '126 transactions closed today',
    iconBg: 'bg-amber-50 text-amber-600 border border-amber-200/60',
    iconColor: 'text-amber-600',
    ballColor: '#F59E0B',
    category: 'finance',
    iconSvg: sourcesId[2].iconSvg,
  },
  {
    id: 'qris',
    name: 'Digital Payments & EDC',
    count: 'Rp 42.5M auto-reconciliation',
    iconBg: 'bg-teal-50 text-teal-600 border border-teal-200/60',
    iconColor: 'text-teal-600',
    ballColor: '#0D9488',
    category: 'finance',
    iconSvg: sourcesId[3].iconSvg,
  },
  {
    id: 'trainer',
    name: 'Trainer & Class Schedule',
    count: '38 verified active sessions',
    iconBg: 'bg-purple-50 text-purple-600 border border-purple-200/60',
    iconColor: 'text-purple-600',
    ballColor: '#8B5CF6',
    category: 'trainer',
    iconSvg: sourcesId[4].iconSvg,
  },
];

interface LineCoords {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export default function GymContextShowcase() {
  const { lang, isAnimationsPaused: isPaused, toggleAnimationsPaused } = useLanding();
  const sources = lang === 'en' ? sourcesEn : sourcesId;
  const [activeSource, setActiveSource] = useState<string | null>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const isInteractingRef = useRef(false);
  const isPausedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Layout element references for precision line calculations
  const canvasRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const faceRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  // Exact coordinates for the 5 incoming lines and 1 outgoing line
  const [lines, setLines] = useState<LineCoords[]>([]);
  const [rightLine, setRightLine] = useState<LineCoords | null>(null);

  // Calculate pixel-exact line coordinates that attach directly to the card borders
  const updateLineCoordinates = useCallback(() => {
    if (!canvasRef.current || !faceRef.current) return;

    const canvasRect = canvasRef.current.getBoundingClientRect();
    const faceRect = faceRef.current.getBoundingClientRect();

    const faceCenterX = faceRect.left + faceRect.width / 2 - canvasRect.left;
    const faceCenterY = faceRect.top + faceRect.height / 2 - canvasRect.top;

    // Calculate lines starting directly at each card's right border
    const calculatedLines: LineCoords[] = cardRefs.current
      .map((card) => {
        if (!card) return null;
        const cardRect = card.getBoundingClientRect();
        // Start 2px inside the card's right edge so there is 0 gap
        const startX = cardRect.right - canvasRect.left - 2;
        const startY = cardRect.top + cardRect.height / 2 - canvasRect.top;
        return {
          x1: startX,
          y1: startY,
          x2: faceCenterX,
          y2: faceCenterY,
        };
      })
      .filter((l): l is LineCoords => l !== null);

    setLines(calculatedLines);

    // Calculate line ending directly at the left border of the right card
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

  // Update line coordinates on mount, resize, and layout settlement
  useEffect(() => {
    updateLineCoordinates();

    const handleResize = () => {
      window.requestAnimationFrame(updateLineCoordinates);
    };

    window.addEventListener('resize', handleResize);
    const timer = setTimeout(updateLineCoordinates, 150);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, [updateLineCoordinates]);

  // Sync eyes to hovered card (scaled for larger face node)
  useEffect(() => {
    if (activeSource === 'turnstile') {
      isInteractingRef.current = true;
      setPupilOffset({ x: -6.0, y: -4.0 });
    } else if (activeSource === 'whatsapp') {
      isInteractingRef.current = true;
      setPupilOffset({ x: -6.5, y: -2.0 });
    } else if (activeSource === 'pos') {
      isInteractingRef.current = true;
      setPupilOffset({ x: -6.5, y: 0 });
    } else if (activeSource === 'qris') {
      isInteractingRef.current = true;
      setPupilOffset({ x: -6.5, y: 2.0 });
    } else if (activeSource === 'trainer') {
      isInteractingRef.current = true;
      setPupilOffset({ x: -6.0, y: 4.0 });
    } else if (!activeSource) {
      isInteractingRef.current = false;
      setPupilOffset({ x: 0, y: 0 });
    }
  }, [activeSource]);

  // Authentic Notion glancing & blinking sequence (scaled for larger face node)
  useEffect(() => {
    let isCancelled = false;

    const runGlanceRoutine = async () => {
      while (!isCancelled) {
        if (isInteractingRef.current || isPausedRef.current) {
          await new Promise((r) => setTimeout(r, 300));
          continue;
        }

        // 1. Look left towards incoming integration cards
        setPupilOffset({ x: -6.2, y: -0.5 });
        await new Promise((r) => setTimeout(r, 2200));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // Quick natural blink
        setIsBlinking(true);
        await new Promise((r) => setTimeout(r, 120));
        setIsBlinking(false);
        await new Promise((r) => setTimeout(r, 200));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // 2. Look right towards COAD Gym Management System
        setPupilOffset({ x: 6.2, y: 0 });
        await new Promise((r) => setTimeout(r, 2000));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // Quick natural blink
        setIsBlinking(true);
        await new Promise((r) => setTimeout(r, 120));
        setIsBlinking(false);
        await new Promise((r) => setTimeout(r, 200));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // 3. Look center/forward
        setPupilOffset({ x: 0, y: 0 });
        await new Promise((r) => setTimeout(r, 2200));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // 4. Subtle thoughtful glance (slight top-left)
        setPupilOffset({ x: -2.4, y: -2.4 });
        await new Promise((r) => setTimeout(r, 1500));
        if (isCancelled || isInteractingRef.current || isPausedRef.current) continue;

        // Blink and back to center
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

  // Interactive mouse tracking over canvas (scaled for larger face node)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeSource) return;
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

  const handleMouseLeave = () => {
    isInteractingRef.current = false;
    setPupilOffset({ x: 0, y: 0 });
  };

  return (
    <section id="integrasi-ekosistem" data-nav-theme="light" className="relative w-full bg-white pt-8 sm:pt-14 pb-24 md:pb-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ═══ 1. HEADER SECTION ═══ */}
        <div className="text-left mb-14 sm:mb-18">
          <h2 className="font-display font-semibold text-[24px] sm:text-[30px] lg:text-[34px] leading-[1.2] tracking-[-0.025em] text-slate-900 max-w-2xl">
            {lang === 'en'
              ? 'All gym operations, unified in one platform.'
              : 'Semua operasional gym, terhubung dalam satu sistem.'}
          </h2>

          {/* 3 Value Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-14 mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-slate-200/80">
            <div>
              <h3 className="font-semibold text-base sm:text-lg text-slate-900 tracking-tight">
                {lang === 'en' ? 'Centralized real-time member data' : 'Data member terpusat real-time'}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'No more unauthorized entries or double records. Turnstile check-in data automatically syncs with POS cashiers and reports.'
                  : 'Tidak ada lagi member masuk tanpa kartu aktif atau pencatatan ganda. Data check-in turnstile gate otomatis terhubung ke kasir dan laporan.'}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-base sm:text-lg text-slate-900 tracking-tight">
                {lang === 'en' ? 'Automation without repetitive tasks' : 'Otomatisasi tanpa kerja berulang'}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Send automated WhatsApp renewal invoices and PT session confirmations without front-desk staff typing one by one.'
                  : 'Kirim pesan tagihan perpanjangan dan konfirmasi sesi PT otomatis via WhatsApp tanpa perlu staf front-desk mengetik satu per satu.'}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-base sm:text-lg text-slate-900 tracking-tight">
                {lang === 'en' ? 'Accurate data-driven business decisions' : 'Keputusan bisnis lebih akurat'}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Track daily revenue, member session balances, and trainer commissions in seconds without waiting for end-of-month manual recaps.'
                  : 'Pantau omzet harian, sisa sesi member, hingga bagi hasil komisi trainer dalam hitungan detik tanpa tunggu rekap manual akhir bulan.'}
              </p>
            </div>
          </div>
        </div>

        {/* ═══ 2. NOTION INTERACTIVE CANVAS (DIRECT CARD CONNECTORS ON WHITE BACKGROUND) ═══ */}
        <div
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full py-4 sm:py-8"
        >
          {/* Master Full-Canvas SVG: Lines and Balls Attach Directly to Card Borders */}
          <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
            {/* 5 Incoming Lines from Card Right-Borders to Center Node */}
            {lines.map((line, idx) => (
              <g key={idx}>
                {/* Dotted Line */}
                <line
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  stroke="#CBD5E1"
                  strokeWidth="1.8"
                  strokeDasharray="5 5"
                />

                {/* Fast Animated Data Ball traveling directly from card to center */}
                <circle cx={line.x1} cy={line.y1} r="5.0" fill={sources[idx]?.ballColor || '#2563EB'} opacity={isPaused ? 0.3 : 0.95}>
                  {!isPaused && (
                    <>
                      <animate
                        attributeName="cx"
                        from={line.x1}
                        to={line.x2}
                        dur="1.05s"
                        repeatCount="indefinite"
                        begin={`${idx * 0.2}s`}
                      />
                      <animate
                        attributeName="cy"
                        from={line.y1}
                        to={line.y2}
                        dur="1.05s"
                        repeatCount="indefinite"
                        begin={`${idx * 0.2}s`}
                      />
                    </>
                  )}
                </circle>
              </g>
            ))}

            {/* Outgoing Line from Center Node directly to Left-Border of Right Card */}
            {rightLine && (
              <g>
                <line
                  x1={rightLine.x1}
                  y1={rightLine.y1}
                  x2={rightLine.x2}
                  y2={rightLine.y2}
                  stroke="#CBD5E1"
                  strokeWidth="1.8"
                  strokeDasharray="5 5"
                />
                <circle cx={rightLine.x1} cy={rightLine.y1} r="5.2" fill="#1E293B" opacity={isPaused ? 0.3 : 0.9}>
                  {!isPaused && (
                    <>
                      <animate
                        attributeName="cx"
                        from={rightLine.x1}
                        to={rightLine.x2}
                        dur="0.85s"
                        repeatCount="indefinite"
                        begin="0.15s"
                      />
                      <animate
                        attributeName="cy"
                        from={rightLine.y1}
                        to={rightLine.y2}
                        dur="0.85s"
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
            
            {/* ── LEFT: 5 Source Integration Cards (5 cols) ── */}
            <div className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-4 relative z-10">
              {sources.map((item, idx) => {
                const isHovered = activeSource === item.id;
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveSource(item.id)}
                    onMouseLeave={() => setActiveSource(null)}
                    className={`relative rounded-2xl bg-white border p-4 sm:p-5 transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                      isHovered
                        ? 'border-slate-400 shadow-md translate-x-1.5'
                        : 'border-black/[0.08] shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300 hover:shadow-sm'
                    }`}
                  >
                    {/* Anchor Connection Dot on card right edge */}
                    <span className="hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-slate-300 border border-white z-20 pointer-events-none" />

                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${item.iconBg}`}>
                        {item.iconSvg}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                          {item.name}
                        </div>
                        <div className="text-xs sm:text-[13px] text-slate-500 font-normal truncate mt-0.5">
                          {item.count}
                        </div>
                      </div>
                    </div>

                    {/* Verified Green Badge */}
                    <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── MIDDLE: Converging Network Hub (2 cols desktop) ── */}
            <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center relative h-full min-h-[400px]">
              {/* ═══ EXACT NOTION FACE HUB NODE (MELIRIK-LIRIK) ═══ */}
              <div
                ref={faceRef}
                title={lang === 'en' ? 'COAD Intelligent Core' : 'Sistem Cerdas COAD'}
                onMouseEnter={() => {
                  isInteractingRef.current = true;
                  setPupilOffset({ x: 0, y: 0 });
                  setIsBlinking(true);
                  setTimeout(() => setIsBlinking(false), 180);
                }}
                onMouseLeave={() => {
                  isInteractingRef.current = false;
                }}
                className="relative z-10 w-20 h-20 rounded-full bg-white border-[2.8px] border-black shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex items-center justify-center cursor-pointer select-none transition-transform hover:scale-105 active:scale-95"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-14 h-14 overflow-visible"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Left Eyebrow */}
                  <path
                    d="M 31 38 Q 39 30 47 38"
                    stroke="#000000"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                  />

                  {/* Right Eyebrow continuing into the iconic nose */}
                  <path
                    d="M 69 38 Q 61 30 53 38 L 44 68 L 55 69"
                    stroke="#000000"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Pupils with smooth looking-around animation and natural blink */}
                  <g
                    style={{
                      transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`,
                      transition: 'transform 0.22s cubic-bezier(0.2, 0, 0, 1)',
                    }}
                  >
                    <ellipse
                      cx="41"
                      cy="48"
                      rx="4.2"
                      ry={isBlinking ? 0.4 : 4.2}
                      fill="#000000"
                      style={{ transition: 'ry 0.08s ease-in-out' }}
                    />
                    <ellipse
                      cx="61"
                      cy="48"
                      rx="4.2"
                      ry={isBlinking ? 0.4 : 4.2}
                      fill="#000000"
                      style={{ transition: 'ry 0.08s ease-in-out' }}
                    />
                  </g>
                </svg>
              </div>
            </div>

            {/* ── RIGHT: Unified Card -> COAD Gym Management System (5 cols) ── */}
            <div
              ref={rightCardRef}
              onMouseEnter={() => {
                isInteractingRef.current = true;
                setPupilOffset({ x: 6.2, y: 0 });
              }}
              onMouseLeave={() => {
                isInteractingRef.current = false;
                setPupilOffset({ x: 0, y: 0 });
              }}
              className="lg:col-span-5 relative z-10"
            >
              <div className="relative rounded-[24px] lg:rounded-[28px] bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] transition-all hover:shadow-[0_25px_60px_-12px_rgba(0,0,0,0.12)]">
                {/* Anchor Connection Dot on right card left edge */}
                <span className="hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-slate-300 border border-white z-20 pointer-events-none" />

                {/* Header Title */}
                <div className="mb-6 sm:mb-8 pb-4 sm:pb-5 border-b border-slate-100">
                  <h4 className="font-sans font-bold text-2xl sm:text-3xl lg:text-[30px] leading-tight text-slate-900 tracking-tight">
                    COAD Gym Management System
                  </h4>
                </div>

                {/* 4 Quadrants (2x2 Grid) */}
                <div className="grid grid-cols-2 gap-6 sm:gap-8">
                  {/* Quadrant 1: Check-in Presensi */}
                  <div className={`p-3.5 rounded-2xl transition-colors ${activeSource === 'turnstile' ? 'bg-blue-50/70 shadow-xs' : ''}`}>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-6 h-6 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                        {/* heroicon-o-qr-code (100% identik dengan COAD Dashboard) */}
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM16.5 13.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75ZM16.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 16.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75Z" />
                        </svg>
                      </div>
                      <span className="text-sm sm:text-[15px] font-bold text-slate-900 tracking-tight">
                        {lang === 'en' ? 'Check-in & Gate Access' : 'Check-in Presensi'}
                      </span>
                    </div>
                    {/* Notion-style skeleton lines */}
                    <div className="space-y-2 pl-8.5">
                      <div className="h-2 sm:h-2.5 bg-slate-200 rounded-full w-4/5" />
                      <div className="h-2 sm:h-2.5 bg-slate-200/70 rounded-full w-3/5" />
                    </div>
                  </div>

                  {/* Quadrant 2: Kasir POS */}
                  <div className={`p-3.5 rounded-2xl transition-colors ${activeSource === 'pos' || activeSource === 'qris' ? 'bg-amber-50/70 shadow-xs' : ''}`}>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-6 h-6 rounded-md bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                        {/* heroicon-o-shopping-cart (100% identik dengan COAD Dashboard) */}
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                        </svg>
                      </div>
                      <span className="text-sm sm:text-[15px] font-bold text-slate-900 tracking-tight">
                        {lang === 'en' ? 'POS Cashier' : 'Kasir POS'}
                      </span>
                    </div>
                    {/* Notion-style skeleton lines */}
                    <div className="space-y-2 pl-8.5">
                      <div className="h-2 sm:h-2.5 bg-slate-200 rounded-full w-full" />
                      <div className="h-2 sm:h-2.5 bg-slate-200/70 rounded-full w-2/3" />
                    </div>
                  </div>

                  {/* Quadrant 3: Trainer & Sesi */}
                  <div className={`p-3.5 rounded-2xl transition-colors ${activeSource === 'trainer' ? 'bg-purple-50/70 shadow-xs' : ''}`}>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-6 h-6 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                        {/* heroicon-o-identification (100% identik dengan Data Coach di COAD Dashboard) */}
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z" />
                        </svg>
                      </div>
                      <span className="text-sm sm:text-[15px] font-bold text-slate-900 tracking-tight">
                        {lang === 'en' ? 'Trainer Sessions' : 'Data Coach'}
                      </span>
                    </div>
                    {/* Notion-style skeleton lines */}
                    <div className="space-y-2 pl-8.5">
                      <div className="h-2 sm:h-2.5 bg-slate-200 rounded-full w-3/4" />
                      <div className="h-2 sm:h-2.5 bg-slate-200/70 rounded-full w-1/2" />
                    </div>
                  </div>

                  {/* Quadrant 4: CRM & Retensi */}
                  <div className={`p-3.5 rounded-2xl transition-colors ${activeSource === 'whatsapp' ? 'bg-emerald-50/70 shadow-xs' : ''}`}>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        {/* WhatsApp CRM icon */}
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                        </svg>
                      </div>
                      <span className="text-sm sm:text-[15px] font-bold text-slate-900 tracking-tight">WhatsApp CRM</span>
                    </div>
                    {/* Notion-style skeleton lines */}
                    <div className="space-y-2 pl-8.5">
                      <div className="h-2 sm:h-2.5 bg-slate-200 rounded-full w-5/6" />
                      <div className="h-2 sm:h-2.5 bg-slate-200/70 rounded-full w-3/5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Notion-style Play/Pause Toggle on bottom right */}
          <div className="flex justify-end mt-3 sm:mt-4">
            <button
              type="button"
              onClick={toggleAnimationsPaused}
              title={isPaused ? (lang === 'en' ? 'Resume animation' : 'Lanjutkan animasi') : (lang === 'en' ? 'Pause animation' : 'Jeda animasi')}
              aria-label={isPaused ? (lang === 'en' ? 'Resume animation' : 'Lanjutkan animasi') : (lang === 'en' ? 'Pause animation' : 'Jeda animasi')}
              className="w-8 h-8 rounded-full bg-white border border-slate-200/90 shadow-xs flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
            >
              {isPaused ? (
                <svg className="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
