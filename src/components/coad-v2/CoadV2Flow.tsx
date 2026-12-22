'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useLanding, type Lang } from '../LandingContext';

interface FlowEvent {
  id: 'checkin' | 'renewal' | 'sale' | 'session';
  name: string;
  detail: string;
  outcomes: { title: string; body: string }[];
}

// Outcomes follow the COAD V2 backend: realtime broadcasts, the WhatsApp outbox, stock alerts, and session reminders.
const COPY: Record<
  Lang,
  { title: string; intro: string; eventsLabel: string; outcomesLabel: string; events: FlowEvent[] }
> = {
  id: {
    title: 'Satu kejadian, semua bagian ikut tercatat',
    intro: 'Pilih kejadian di gym Anda, lalu lihat apa saja yang dikerjakan COAD V2 setelahnya.',
    eventsLabel: 'Kejadian di gym',
    outcomesLabel: 'Yang terjadi di COAD V2',
    events: [
      {
        id: 'checkin',
        name: 'Member check-in',
        detail: 'Scan QR, nama, kode, atau nomor HP',
        outcomes: [
          { title: 'Log presensi bertambah', body: 'Muncul di semua layar tanpa muat ulang.' },
          { title: 'Grafik Beranda ikut naik', body: 'Pemilik melihat jam ramai hari ini.' },
          { title: 'Laporan Presensi terisi', body: 'Tidak ada rekap absensi manual.' },
        ],
      },
      {
        id: 'renewal',
        name: 'Paket diperpanjang',
        detail: 'Tunai, QRIS, atau transfer',
        outcomes: [
          { title: 'Masa aktif diperbarui', body: 'Tanggal berakhir yang baru dihitung otomatis.' },
          { title: 'Kwitansi masuk ke WhatsApp', body: 'Terkirim sendiri dari nomor gym Anda.' },
          { title: 'Pemasukan tercatat', body: 'Masuk ke Laporan Transaksi per metode bayar.' },
        ],
      },
      {
        id: 'sale',
        name: 'Produk terjual di kasir',
        detail: 'Minuman, suplemen, dan perlengkapan',
        outcomes: [
          { title: 'Stok langsung berkurang', body: 'Petugas diberi tahu saat stok menipis.' },
          { title: 'Struk siap', body: 'Cetak 72 mm, atau kirim ke WhatsApp pembeli.' },
          { title: 'Masuk ke Riwayat Kasir', body: 'Lengkap dengan metode bayar dan kembalian.' },
        ],
      },
      {
        id: 'session',
        name: 'Sesi PT dijadwalkan',
        detail: 'Personal trainer atau kelas',
        outcomes: [
          { title: 'Member diingatkan', body: 'WhatsApp terkirim dalam 3 jam sebelum sesi.' },
          { title: 'Coach ikut diingatkan', body: 'Lewat nomor WhatsApp gym yang sama.' },
          { title: 'Sisa sesi terpotong', body: 'Berkurang setelah sesi ditandai selesai.' },
        ],
      },
    ],
  },
  en: {
    title: 'One event, and every part keeps up',
    intro: 'Pick something that happens at your gym and see what COAD V2 does next.',
    eventsLabel: 'At your gym',
    outcomesLabel: 'Inside COAD V2',
    events: [
      {
        id: 'checkin',
        name: 'A member checks in',
        detail: 'By QR, name, code, or phone number',
        outcomes: [
          { title: 'The attendance log grows', body: 'It shows on every screen without a reload.' },
          { title: 'The Home chart goes up', body: 'Owners see today’s busy hours.' },
          { title: 'The Attendance Report fills in', body: 'No manual attendance recap.' },
        ],
      },
      {
        id: 'renewal',
        name: 'A package is renewed',
        detail: 'Cash, QRIS, or transfer',
        outcomes: [
          { title: 'The active period is updated', body: 'The new end date is worked out automatically.' },
          { title: 'The receipt reaches WhatsApp', body: 'Sent on its own from your gym’s number.' },
          { title: 'Revenue is recorded', body: 'It enters the Transaction Report by payment method.' },
        ],
      },
      {
        id: 'sale',
        name: 'A product is sold',
        detail: 'Drinks, supplements, and gear',
        outcomes: [
          { title: 'Stock goes down right away', body: 'Staff are told when stock runs low.' },
          { title: 'The receipt is ready', body: 'Print it at 72 mm or send it to the buyer’s WhatsApp.' },
          { title: 'It joins Cashier History', body: 'With the payment method and change.' },
        ],
      },
      {
        id: 'session',
        name: 'A PT session is booked',
        detail: 'Personal training or a class',
        outcomes: [
          { title: 'The member is reminded', body: 'WhatsApp goes out within 3 hours of the session.' },
          { title: 'The coach is reminded too', body: 'From the same gym WhatsApp number.' },
          { title: 'Remaining sessions drop', body: 'Once the session is marked as finished.' },
        ],
      },
    ],
  },
};

const EVENT_ICONS: Record<FlowEvent['id'], string> = {
  checkin:
    'M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5ZM13.5 13.5h2.25v2.25H13.5V13.5Zm4.5 0h2.25v2.25H18V13.5Zm-2.25 2.25H18V18h-2.25v-2.25ZM13.5 18h2.25v2.25H13.5V18Zm4.5 0h2.25v2.25H18V18Z',
  renewal:
    'M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z',
  sale: 'M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z',
  session:
    'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5',
};

const OUTCOMES = 3;
const HOLD_S = 2.4;
const HOLD_CHOSEN_S = 6;
const RELEASE_S = 1.2;
const LINE_ON = '#D98E6E';
const LINE_OFF = '#D6D3CB';

export default function CoadV2Flow() {
  const { lang, isAnimationsPaused } = useLanding();
  const copy = COPY[lang];

  const [active, setActive] = useState(0);
  // Event shown in each outcome row. A row keeps its text until the light reaches it, so it never goes blank.
  const [shown, setShown] = useState<{ now: number; before: number | null }[]>(() => Array(OUTCOMES).fill({ now: 0, before: null }));
  const [paths, setPaths] = useState<{ size: [number, number]; ins: string[]; outs: string[] } | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const eventRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const outcomeRefs = useRef<(HTMLLIElement | null)[]>([]);
  const inCometRef = useRef<SVGPathElement>(null);
  const outCometRefs = useRef<(SVGPathElement | null)[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  // Autoplay waits on the current event while the visitor points at the diagram or has keyboard focus in it.
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const nextRef = useRef<number | null>(null);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    const hub = hubRef.current;
    if (!stage || !hub) return;
    const s = stage.getBoundingClientRect();
    const wide = window.matchMedia('(min-width: 1024px)').matches;
    const box = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - s.left, r: r.right - s.left, t: r.top - s.top, b: r.bottom - s.top, x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 };
    };
    const curve = (x1: number, y1: number, x2: number, y2: number) => {
      if (wide) {
        const mx = (x1 + x2) / 2;
        return `M ${x1} ${y1} C ${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
      }
      const my = (y1 + y2) / 2;
      return `M ${x1} ${y1} C ${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
    };
    const h = box(hub);
    const ins = eventRefs.current.map((el) => {
      if (!el) return '';
      const e = box(el);
      return wide ? curve(e.r, e.y, h.l, h.y) : curve(e.x, e.b, h.x, h.t);
    });
    // Outcomes are stacked on phones, so there the three lines share one trunk down their left edge.
    const outs = outcomeRefs.current.map((el) => {
      if (!el) return '';
      const o = box(el);
      if (wide) return curve(h.r, h.y, o.l, o.y);
      const x = o.l + 23;
      return `M ${h.x} ${h.b} C ${h.x} ${h.b + 26} ${x} ${h.b + 14} ${x} ${h.b + 40} L ${x} ${o.t}`;
    });
    setPaths({ size: [s.width, s.height], ins, outs });
  }, []);

  useEffect(() => {
    measure();
    const stage = stageRef.current;
    if (!stage) return;
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [measure, lang]);

  const play = useCallback((index: number, hold = HOLD_S) => {
    timelineRef.current?.kill();
    nextRef.current = null;
    setActive(index);
    const outs = outCometRefs.current.filter((p): p is SVGPathElement => p !== null);
    const comet = (p: SVGPathElement | null, duration: number) =>
      gsap
        .timeline()
        .fromTo(
          p,
          { attr: { 'stroke-dashoffset': 22 }, opacity: 1 },
          { attr: { 'stroke-dashoffset': -100 }, duration, ease: 'power1.inOut' }
        )
        .set(p, { opacity: 0 });
    const tl = gsap.timeline({
      // The next event's line is only in the DOM after this render.
      delay: 0.08,
      onComplete: () => {
        const next = (index + 1) % COPY.id.events.length;
        if (hoverRef.current || focusRef.current) nextRef.current = next;
        else play(next);
      },
    });
    gsap.set([inCometRef.current, ringRef.current, ...outs], { opacity: 0 });
    tl.add(comet(inCometRef.current, 0.42), 0)
      .set(ringRef.current, { scale: 1 }, 0.3)
      .to(ringRef.current, { scale: 1.45, duration: 0.7, ease: 'power2.out' }, 0.3)
      .to(ringRef.current, { opacity: 0.45, duration: 0.18, ease: 'none' }, 0.3)
      .to(ringRef.current, { opacity: 0, duration: 0.52, ease: 'none' }, 0.48);
    outs.forEach((p, i) => {
      const at = 0.36 + i * 0.09;
      tl.add(comet(p, 0.5), at).call(() => setShown((rows) => rows.map((e, row) => (row === i && e.now !== index ? { now: index, before: e.now } : e))), undefined, at + 0.32);
    });
    tl.to({}, { duration: hold });
    timelineRef.current = tl;
  }, []);

  // Plays through the events for as long as the diagram is on screen.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || isAnimationsPaused) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) timelineRef.current?.pause();
          else if (timelineRef.current) timelineRef.current.resume();
          else play(0);
        },
        { threshold: 0.3 }
      );
      io.observe(stage);
      return () => {
        io.disconnect();
        timelineRef.current?.kill();
        timelineRef.current = null;
        gsap.set([inCometRef.current, ...outCometRefs.current, ringRef.current].filter(Boolean), { opacity: 0 });
      };
    });
    return () => mm.revert();
  }, [play, isAnimationsPaused]);

  const release = () => {
    if (hoverRef.current || focusRef.current || nextRef.current === null) return;
    const next = nextRef.current;
    // A short wait, so the diagram does not jump the moment the pointer leaves.
    timelineRef.current = gsap.timeline({
      onComplete: () => {
        if (!hoverRef.current && !focusRef.current) play(next);
      },
    });
    timelineRef.current.to({}, { duration: RELEASE_S });
  };
  const choose = (index: number) => {
    if (timelineRef.current) {
      if (index !== active) play(index, HOLD_CHOSEN_S);
      return;
    }
    // No timeline means the visitor turned motion off: switch without animating.
    setActive(index);
    setShown(Array(OUTCOMES).fill({ now: index, before: null }));
  };

  return (
    <section data-nav-theme="light" className="v2-surface v2-surface--flow w-full border-t py-20 text-[#18181B] sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div data-v2-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[560px] font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-balance sm:text-[34px]">
            {copy.title}
          </h2>
          <p className="max-w-[420px] text-[14px] leading-relaxed text-[#52525B] sm:text-[15px] md:text-right">{copy.intro}</p>
        </div>

        <div
          ref={stageRef}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') hoverRef.current = true;
          }}
          onPointerLeave={() => {
            hoverRef.current = false;
            release();
          }}
          onFocus={(e) => {
            focusRef.current = e.target.matches(':focus-visible');
          }}
          onBlur={(e) => {
            if (e.currentTarget.contains(e.relatedTarget)) return;
            focusRef.current = false;
            release();
          }}
          className="relative mt-10 grid grid-cols-1 gap-y-14 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_104px_minmax(0,1fr)] lg:items-center lg:gap-x-[clamp(56px,8vw,120px)] lg:gap-y-0"
        >
          {paths && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              viewBox={`0 0 ${paths.size[0]} ${paths.size[1]}`}
              fill="none"
            >
              {paths.ins.map((d, i) => (
                <path key={`in-${i}`} d={d} stroke={i === active ? LINE_ON : LINE_OFF} strokeWidth={1.5} />
              ))}
              {paths.outs.map((d, i) => (
                <path key={`out-${i}`} d={d} stroke={LINE_ON} strokeWidth={1.5} />
              ))}
              <path ref={inCometRef} d={paths.ins[active]} pathLength={100} stroke="#EA580C" strokeWidth={3.5} strokeLinecap="round" strokeDasharray="20 200" strokeDashoffset={22} opacity={0} />
              {paths.outs.map((d, i) => (
                <path
                  key={`comet-${i}`}
                  ref={(el) => {
                    outCometRefs.current[i] = el;
                  }}
                  d={d}
                  pathLength={100}
                  stroke="#EA580C"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  strokeDasharray="20 200"
                  strokeDashoffset={22}
                  opacity={0}
                />
              ))}
            </svg>
          )}

          <div role="group" aria-label={copy.eventsLabel} className="relative grid grid-cols-2 gap-2.5 lg:grid-cols-1 lg:gap-3">
            {copy.events.map((item, i) => {
              const selected = i === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  ref={(el) => {
                    eventRefs.current[i] = el;
                  }}
                  onClick={() => choose(i)}
                  className={`flex min-h-[72px] flex-col items-start gap-2.5 rounded-[14px] border p-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2 sm:flex-row sm:items-center sm:gap-3.5 sm:px-4 ${
                    selected
                      ? 'border-[#C2410C] bg-white shadow-[0_14px_30px_-20px_rgba(194,65,12,0.55)]'
                      : 'border-[#E7E5DF] bg-white hover:border-[#D6D3CB]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${
                      selected ? 'bg-[#C2410C] text-white' : 'bg-[#F3F2EC] text-[#57534E]'
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-[18px] w-[18px]">
                      <path d={EVENT_ICONS[item.id]} />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14.5px] font-semibold leading-snug sm:text-[15.5px]">{item.name}</span>
                    <span className="mt-0.5 hidden text-[13px] leading-snug text-[#57534E] sm:block">{item.detail}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative flex justify-center">
            <div ref={hubRef} className="relative flex h-[84px] w-[104px] items-center justify-center rounded-[20px] bg-[#18181B] shadow-[0_18px_40px_-18px_rgba(24,24,27,0.55)]">
              <span ref={ringRef} aria-hidden="true" className="absolute inset-0 rounded-[20px] border-2 border-[#EA580C] opacity-0" />
              <Image src="/brand/coad-logo-white.png" alt="COAD V2" width={751} height={129} className="h-auto w-[66px]" />
            </div>
          </div>

          <div className="relative">
            <h3 className="sr-only">{copy.outcomesLabel}</h3>
            <ul className="flex flex-col gap-2.5 lg:gap-3">
              {shown.map((row, i) => (
                <li
                  key={`${i}`}
                  ref={(el) => {
                    outcomeRefs.current[i] = el;
                  }}
                  className="flex min-h-[84px] items-center gap-3.5 rounded-[14px] border border-[#F0C9B5] bg-white px-4 py-3.5 shadow-[0_14px_30px_-24px_rgba(194,65,12,0.5)]"
                >
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C2410C] text-white">
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                      <path d="m5 10.5 3.2 3.2L15 7" />
                    </svg>
                  </span>
                  {/* All events share one clipped cell: the row keeps its height, and the new text pushes the old one out. */}
                  <span className="grid min-w-0 flex-1 items-center overflow-hidden">
                    {copy.events.map((item, e) => (
                      <span
                        key={item.id}
                        aria-hidden={e !== row.now}
                        className={`[grid-area:1/1] ${
                          e === row.now ? (row.before === null ? '' : 'v2-flow-in') : e === row.before ? 'v2-flow-out' : 'invisible'
                        }`}
                      >
                        <span className="block text-[15px] font-semibold leading-snug">{item.outcomes[i].title}</span>
                        <span className="mt-0.5 block text-[13.5px] leading-snug text-[#52525B]">{item.outcomes[i].body}</span>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
