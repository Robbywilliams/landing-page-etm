'use client';

import React, { useMemo, useState } from 'react';

export type V2DateRange = 'today' | '7days' | '30days';
export type V2Channel = 'all' | 'membership' | 'addon' | 'pos';
export type V2Method = 'all' | 'cash' | 'qris' | 'transfer';

export interface FollowUpTarget {
  code: string;
  name: string;
  expiredDate: string;
  phone: string;
}

interface CoadV2BerandaViewProps {
  lang: 'id' | 'en';
  checkinCount: number;
  onNavigate: (
    tab:
      | 'checkin'
      | 'pos'
      | 'members'
      | 'membership-transactions'
      | 'addon-transactions'
      | 'pos-transactions'
  ) => void;
  onOpenFollowUp: (member: FollowUpTarget) => void;
}

const formatIdr = (amount: number) =>
  `Rp ${Math.round(amount).toLocaleString('id-ID')}`;

const formatAxisRp = (amount: number) => {
  if (amount === 0) return 'Rp 0';
  if (amount >= 1000000) {
    const jt = amount / 1000000;
    return `Rp ${Number.isInteger(jt) ? jt : jt.toFixed(1)}jt`;
  }
  if (amount >= 1000) {
    return `Rp ${Math.round(amount / 1000)}rb`;
  }
  return `Rp ${amount}`;
};

export default function CoadV2BerandaView({
  lang,
  checkinCount,
  onNavigate,
  onOpenFollowUp,
}: CoadV2BerandaViewProps) {
  const [v2Range, setV2Range] = useState<V2DateRange>('today');
  const [v2Channel, setV2Channel] = useState<V2Channel>('all');
  const [v2Method, setV2Method] = useState<V2Method>('all');
  const [contactTab, setContactTab] = useState<'renewal' | 'sessions'>('renewal');
  const [hoveredRevIdx, setHoveredRevIdx] = useState<number | null>(null);
  const [hoveredAttIdx, setHoveredAttIdx] = useState<number | null>(null);

  const stats = useMemo(() => {
    const rangeMul = v2Range === 'today' ? 1 : v2Range === '7days' ? 6.4 : 24.5;
    const methodMul =
      v2Method === 'all' ? 1 : v2Method === 'qris' ? 0.52 : v2Method === 'transfer' ? 0.31 : 0.17;

    const rawMem = Math.round(1500000 * rangeMul * methodMul);
    const rawAddon = Math.round(750000 * rangeMul * methodMul);
    const rawPos = Math.round(200000 * rangeMul * methodMul);

    const mem = v2Channel === 'all' || v2Channel === 'membership' ? rawMem : 0;
    const addon = v2Channel === 'all' || v2Channel === 'addon' ? rawAddon : 0;
    const pos = v2Channel === 'all' || v2Channel === 'pos' ? rawPos : 0;
    const total = mem + addon + pos;

    const memTx = mem > 0 ? Math.max(1, Math.round(4 * rangeMul * methodMul)) : 0;
    const addonTx = addon > 0 ? Math.max(1, Math.round(2 * rangeMul * methodMul)) : 0;
    const posTx = pos > 0 ? Math.max(1, Math.round(3 * rangeMul * methodMul)) : 0;
    const totalTx = memTx + addonTx + posTx;

    const memPct = total > 0 ? Math.round((mem / total) * 100) : 0;
    const addonPct = total > 0 ? Math.round((addon / total) * 100) : 0;
    const posPct = total > 0 ? Math.max(0, 100 - memPct - addonPct) : 0;

    const weights = [0.07, 0.19, 0.14, 0.12, 0.35, 0.13];
    const hours = ['06', '09', '12', '15', '18', '21'];
    const revenuePoints = hours.map((hour, idx) => ({
      hour,
      value: Math.round(total * weights[idx]),
    }));

    const peakVal = Math.max(400000, ...revenuePoints.map((p) => p.value));
    const stepBase = peakVal > 4000000 ? 1000000 : peakVal > 1000000 ? 500000 : 250000;
    const yStep = Math.ceil(peakVal / 4 / stepBase) * stepBase;
    const yMax = yStep * 4;

    const extraCheckins = Math.max(0, checkinCount - 2);
    const attMul = v2Range === 'today' ? 1 : v2Range === '7days' ? 6 : 23;
    const attendanceSlots = [
      { label: '06-09', count: 4 * attMul },
      { label: '09-12', count: 3 * attMul },
      { label: '12-15', count: 2 * attMul },
      { label: '15-18', count: 5 * attMul },
      { label: '18-21', count: 8 * attMul + extraCheckins },
      { label: '21-24', count: 2 * attMul },
    ];
    const totalVisits = attendanceSlots.reduce((acc, s) => acc + s.count, 0);
    const maxSlot = Math.max(1, ...attendanceSlots.map((s) => s.count));
    const maleVisits = Math.round(totalVisits * 0.63);
    const femaleVisits = totalVisits - maleVisits;

    const rangeLabel =
      lang === 'en'
        ? v2Range === 'today'
          ? 'Today'
          : v2Range === '7days'
            ? 'Last 7 days'
            : 'Last 30 days'
        : v2Range === 'today'
          ? 'Hari ini'
          : v2Range === '7days'
            ? '7 hari terakhir'
            : '30 hari terakhir';

    return {
      mem,
      addon,
      pos,
      total,
      memTx,
      addonTx,
      posTx,
      totalTx,
      memPct,
      addonPct,
      posPct,
      revenuePoints,
      yStep,
      yMax,
      attendanceSlots,
      totalVisits,
      maxSlot,
      maleVisits,
      femaleVisits,
      rangeLabel,
    };
  }, [v2Range, v2Channel, v2Method, checkinCount, lang]);

  const renewalList = [
    {
      day: '23',
      month: 'Nov',
      ago: lang === 'en' ? 'Expired 32 days ago' : 'Berakhir 32 hari lalu',
      name: 'Putri Kartika',
      pkg: 'Regular Bulanan',
      code: 'M-0283',
      expiredDate: '23/11/2026',
      phone: '081901000283',
    },
    {
      day: '08',
      month: 'Des',
      ago: lang === 'en' ? 'Expired 17 days ago' : 'Berakhir 17 hari lalu',
      name: 'Hendra Gunawan',
      pkg: 'Regular Bulanan',
      code: 'M-0282',
      expiredDate: '08/12/2026',
      phone: '081901000282',
    },
    {
      day: '19',
      month: 'Des',
      ago: lang === 'en' ? 'Expired 6 days ago' : 'Berakhir 6 hari lalu',
      name: 'Nabila Azzahra',
      pkg: 'Regular Bulanan',
      code: 'M-0279',
      expiredDate: '19/12/2026',
      phone: '081901000279',
    },
    {
      day: '21',
      month: 'Des',
      ago: lang === 'en' ? 'Expired 4 days ago' : 'Berakhir 4 hari lalu',
      name: 'Reza Mahendra',
      pkg: 'Regular Bulanan',
      code: 'M-0274',
      expiredDate: '21/12/2026',
      phone: '081901000274',
    },
    {
      day: '24',
      month: 'Des',
      ago: lang === 'en' ? 'Expired 1 day ago' : 'Berakhir 1 hari lalu',
      name: 'Dewi Lestari',
      pkg: 'Mahasiswa / Pelajar',
      code: 'M-0271',
      expiredDate: '24/12/2026',
      phone: '081901000271',
    },
  ];

  const sessionList = [
    {
      time: '17:00',
      sub: 'WIB',
      meta: lang === 'en' ? 'Today · Coach Bima' : 'Hari ini · Coach Bima',
      name: 'Dimas Setiawan',
      pkg: 'PT 10 Sesi (Sisa 4)',
      code: 'M-0100',
      expiredDate: 'Hari ini 17:00 WIB',
      phone: '081234567891',
    },
    {
      time: '19:00',
      sub: 'WIB',
      meta: lang === 'en' ? 'Today · Coach Raka' : 'Hari ini · Coach Raka',
      name: 'Maya Putri',
      pkg: 'PT 5 Sesi (Sisa 2)',
      code: 'M-0006',
      expiredDate: 'Hari ini 19:00 WIB',
      phone: '081234567890',
    },
  ];

  // Build SVG smooth line & area path for PEMASUKAN HARI INI
  const chartCoords = useMemo(() => {
    const xStart = 58;
    const xEnd = 492;
    const yTop = 18;
    const yBottom = 166;
    const count = stats.revenuePoints.length;
    const xStep = (xEnd - xStart) / (count - 1);

    const pts = stats.revenuePoints.map((pt, i) => {
      const x = xStart + i * xStep;
      const ratio = stats.yMax > 0 ? pt.value / stats.yMax : 0;
      const y = yBottom - ratio * (yBottom - yTop);
      return { x, y, ...pt };
    });

    let lineD = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const curr = pts[i];
      const next = pts[i + 1];
      const midX = (curr.x + next.x) / 2;
      lineD += ` C ${midX} ${curr.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
    }
    const areaD = `${lineD} L ${pts[pts.length - 1].x} ${yBottom} L ${pts[0].x} ${yBottom} Z`;

    return { pts, lineD, areaD, yTop, yBottom };
  }, [stats.revenuePoints, stats.yMax]);

  const filterSelectCls =
    'appearance-none bg-transparent pl-7 pr-7 py-1.5 text-[12px] font-medium text-[#27272A] cursor-pointer focus:outline-none';

  return (
    <div className="space-y-4">
      {/* ═══ TOP FILTER & QUICK ACTIONS BAR ═══ */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Date Range Filter Pill */}
          <div className="relative inline-flex items-center rounded-full border border-[#E7E5DF] bg-white hover:border-[#D6D3CB] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <svg
              className="w-3.5 h-3.5 text-[#71717A] absolute left-2.5 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
            </svg>
            <select
              id="coad-v2-date-range"
              name="dateRange"
              aria-label={lang === 'en' ? 'Date range' : 'Rentang tanggal'}
              value={v2Range}
              onChange={(e) => setV2Range(e.target.value as V2DateRange)}
              className={filterSelectCls}
            >
              <option value="today">{lang === 'en' ? 'Today' : 'Hari ini'}</option>
              <option value="7days">{lang === 'en' ? 'Last 7 days' : '7 hari terakhir'}</option>
              <option value="30days">{lang === 'en' ? 'Last 30 days' : '30 hari terakhir'}</option>
            </select>
            <svg
              className="w-3.5 h-3.5 text-[#71717A] absolute right-2.5 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>

          {/* Channel Filter Pill */}
          <div className="relative inline-flex items-center rounded-full border border-[#E7E5DF] bg-white hover:border-[#D6D3CB] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <svg
              className="w-3.5 h-3.5 text-[#71717A] absolute left-2.5 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
            </svg>
            <select
              id="coad-v2-channel"
              name="channel"
              aria-label={lang === 'en' ? 'Channel filter' : 'Filter kanal'}
              value={v2Channel}
              onChange={(e) => setV2Channel(e.target.value as V2Channel)}
              className={filterSelectCls}
            >
              <option value="all">{lang === 'en' ? 'All channels' : 'Semua kanal'}</option>
              <option value="membership">Membership</option>
              <option value="addon">Add-on & PT</option>
              <option value="pos">{lang === 'en' ? 'POS Cashier' : 'Kasir POS'}</option>
            </select>
            <svg
              className="w-3.5 h-3.5 text-[#71717A] absolute right-2.5 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>

          {/* Payment Method Filter Pill */}
          <div className="relative inline-flex items-center rounded-full border border-[#E7E5DF] bg-white hover:border-[#D6D3CB] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <svg
              className="w-3.5 h-3.5 text-[#71717A] absolute left-2.5 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
            </svg>
            <select
              id="coad-v2-method"
              name="paymentMethod"
              aria-label={lang === 'en' ? 'Payment method' : 'Filter metode bayar'}
              value={v2Method}
              onChange={(e) => setV2Method(e.target.value as V2Method)}
              className={filterSelectCls}
            >
              <option value="all">{lang === 'en' ? 'All methods' : 'Semua metode'}</option>
              <option value="qris">QRIS</option>
              <option value="transfer">Transfer</option>
              <option value="cash">{lang === 'en' ? 'Cash' : 'Tunai'}</option>
            </select>
            <svg
              className="w-3.5 h-3.5 text-[#71717A] absolute right-2.5 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </div>

        {/* Right Quick Action Pills */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('checkin')}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5DF] bg-white hover:bg-[#F5F3EE] px-3.5 py-1.5 text-[12px] font-semibold text-[#18181B] transition-colors cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            <svg className="w-3.5 h-3.5 text-[#EA580C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 13.5h2.25v2.25H13.5V13.5Zm4.5 0h2.25v2.25H18V13.5Zm-2.25 2.25H18V18h-2.25v-2.25ZM13.5 18h2.25v2.25H13.5V18Zm4.5 0h2.25v2.25H18V18Z" />
            </svg>
            <span>Check-in</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('pos')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#18181B] hover:bg-black px-4 py-1.5 text-[12px] font-semibold text-white transition-colors cursor-pointer shadow-xs"
          >
            <span>{lang === 'en' ? 'Open POS Cashier' : 'Buka Kasir POS'}</span>
          </button>
        </div>
      </div>

      {/* ═══ ROW 1: PEMASUKAN HARI INI (7 COLS) + PRESENSI HARI INI (5 COLS) ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Tray: PEMASUKAN HARI INI */}
        <div className="lg:col-span-7 rounded-2xl bg-[#F4F2ED] border border-[#EAE7DF] p-2.5 flex flex-col">
          <div className="flex items-center gap-1.5 px-2 pt-0.5 pb-2 text-[10px] font-bold tracking-[0.06em] text-[#52525B] uppercase">
            <svg className="w-3.5 h-3.5 text-[#71717A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
            </svg>
            <span>
              {lang === 'en'
                ? `REVENUE · ${stats.rangeLabel.toUpperCase()}`
                : `PEMASUKAN ${stats.rangeLabel.toUpperCase()}`}
            </span>
          </div>

          <div className="flex-1 rounded-xl bg-white border border-[#ECEAE4] p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <div>
              <p className="text-[26px] sm:text-[28px] font-extrabold text-[#18181B] tracking-tight leading-none tabular-nums">
                {formatIdr(stats.total)}
              </p>
              <p className="text-[11.5px] text-[#71717A] mt-1.5 font-medium">
                {stats.rangeLabel} | {stats.totalTx}{' '}
                {lang === 'en' ? 'paid transactions' : 'transaksi lunas'}
              </p>
            </div>

            {/* Time-series Line & Area Chart */}
            <div className="relative mt-4 w-full">
              <svg
                viewBox="0 0 515 202"
                className="w-full h-auto block select-none"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient id="coadV2RevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#EA580C" stopOpacity="0.16" />
                    <stop offset="90%" stopColor="#EA580C" stopOpacity="0.01" />
                    <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[0, 1, 2, 3, 4].map((stepIdx) => {
                  const val = stepIdx * stats.yStep;
                  const y =
                    chartCoords.yBottom -
                    (stepIdx / 4) * (chartCoords.yBottom - chartCoords.yTop);
                  return (
                    <g key={stepIdx}>
                      <line
                        x1="54"
                        y1={y}
                        x2="498"
                        y2={y}
                        stroke="#F0EFEA"
                        strokeWidth="1"
                      />
                      <text
                        x="48"
                        y={y + 3.5}
                        textAnchor="end"
                        fill="#A1A1AA"
                        fontSize="10"
                        fontFamily="system-ui, sans-serif"
                      >
                        {formatAxisRp(val)}
                      </text>
                    </g>
                  );
                })}

                <path d={chartCoords.areaD} fill="url(#coadV2RevGrad)" />
                <path
                  d={chartCoords.lineD}
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {chartCoords.pts.map((pt, idx) => (
                  <g key={pt.hour}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredRevIdx === idx ? 5 : 3.2}
                      fill={hoveredRevIdx === idx ? '#EA580C' : '#FFFFFF'}
                      stroke="#EA580C"
                      strokeWidth="2"
                      className="transition-all"
                    />
                    <text
                      x={pt.x}
                      y="183"
                      textAnchor="middle"
                      fill="#71717A"
                      fontSize="10"
                      fontFamily="system-ui, sans-serif"
                    >
                      {pt.hour}
                    </text>
                    <rect
                      x={pt.x - 36}
                      y="10"
                      width="72"
                      height="168"
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredRevIdx(idx)}
                      onMouseLeave={() => setHoveredRevIdx(null)}
                    />
                  </g>
                ))}

                <text
                  x="275"
                  y="198"
                  textAnchor="middle"
                  fill="#A1A1AA"
                  fontSize="10"
                  fontFamily="system-ui, sans-serif"
                >
                  {lang === 'en' ? 'Hour (WIB)' : 'Jam (WIB)'}
                </text>
              </svg>

              {hoveredRevIdx !== null && (
                <div
                  className="absolute top-1 pointer-events-none z-20 rounded-lg bg-[#18181B] text-white px-2.5 py-1.5 text-[11px] shadow-lg border border-white/10"
                  style={{
                    left: `${Math.min(Math.max(hoveredRevIdx * 16 + 10, 8), 68)}%`,
                  }}
                >
                  <p className="text-[10px] text-zinc-400 font-medium">
                    {chartCoords.pts[hoveredRevIdx].hour}:00 WIB
                  </p>
                  <p className="font-bold text-orange-300 tabular-nums">
                    {formatIdr(chartCoords.pts[hoveredRevIdx].value)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Tray: PRESENSI HARI INI */}
        <div className="lg:col-span-5 rounded-2xl bg-[#F4F2ED] border border-[#EAE7DF] p-2.5 flex flex-col">
          <div className="flex items-center gap-1.5 px-2 pt-0.5 pb-2 text-[10px] font-bold tracking-[0.06em] text-[#52525B] uppercase">
            <svg className="w-3.5 h-3.5 text-[#71717A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
            </svg>
            <span>
              {lang === 'en'
                ? `ATTENDANCE · ${stats.rangeLabel.toUpperCase()}`
                : `PRESENSI ${stats.rangeLabel.toUpperCase()}`}
            </span>
          </div>

          <div className="flex-1 rounded-xl bg-white border border-[#ECEAE4] p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[26px] sm:text-[28px] font-extrabold text-[#18181B] tracking-tight leading-none tabular-nums">
                  {stats.totalVisits}
                </span>
                <span className="text-[13px] font-medium text-[#71717A]">
                  {lang === 'en' ? 'visits' : 'kunjungan'}
                </span>
              </div>
              <p className="text-[11.5px] text-[#71717A] mt-1.5 font-medium">
                {lang === 'en'
                  ? `Peak hours 18-21 WIB (${stats.rangeLabel.toLowerCase()})`
                  : `Puncak ramai 18-21 WIB (${stats.rangeLabel.toLowerCase()})`}
              </p>
            </div>

            {/* Signature COAD V2 Vertical Peach Track + Striped Orange Fill Pill Bars */}
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2 items-end pt-5">
              {stats.attendanceSlots.map((slot, idx) => {
                const heightPct = Math.max(12, Math.round((slot.count / stats.maxSlot) * 100));
                const isHovered = hoveredAttIdx === idx;
                return (
                  <div
                    key={slot.label}
                    className="flex flex-col items-center gap-1.5 cursor-pointer"
                    onMouseEnter={() => setHoveredAttIdx(idx)}
                    onMouseLeave={() => setHoveredAttIdx(null)}
                  >
                    <span
                      className={`text-[11px] font-semibold tabular-nums transition-colors ${
                        isHovered ? 'text-[#EA580C]' : 'text-[#27272A]'
                      }`}
                    >
                      {slot.count}
                    </span>
                    <div className="w-6 sm:w-7 h-[126px] rounded-full bg-[#FFF0DF] overflow-hidden flex items-end p-[2px]">
                      <div
                        className="w-full rounded-full transition-all duration-300"
                        style={{
                          height: `${heightPct}%`,
                          backgroundImage:
                            'repeating-linear-gradient(-45deg, #EA580C 0px, #EA580C 3.5px, #FB923C 3.5px, #FB923C 7px)',
                        }}
                      />
                    </div>
                    <span className="text-[9px] font-medium text-[#71717A] tabular-nums whitespace-nowrap">
                      {slot.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ ROW 2: AKTIVITAS OPERASIONAL (3-COLUMN CONTAINER) ═══ */}
      <div className="rounded-2xl bg-[#F4F2ED] border border-[#EAE7DF] p-2.5">
        <div className="flex items-center gap-1.5 px-2 pt-0.5 pb-2 text-[10px] font-bold tracking-[0.06em] text-[#52525B] uppercase">
          <svg className="w-3.5 h-3.5 text-[#71717A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
          </svg>
          <span>{lang === 'en' ? 'OPERATIONAL ACTIVITY' : 'AKTIVITAS OPERASIONAL'}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Column 1: Sumber Pemasukan */}
          <div className="lg:col-span-4 rounded-xl bg-white border border-[#ECEAE4] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[13.5px] font-bold text-[#18181B]">
                  {lang === 'en' ? 'Revenue Sources' : 'Sumber Pemasukan'}
                </h3>
                <span className="text-[11px] font-medium text-[#71717A]">{stats.rangeLabel}</span>
              </div>

              <div className="space-y-2.5">
                {/* Peach: Membership */}
                <button
                  type="button"
                  onClick={() => onNavigate('membership-transactions')}
                  className="w-full text-left rounded-xl bg-[#FED7AA]/75 hover:bg-[#FED7AA] border border-[#FB923C]/55 p-3 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#18181B]">
                      <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                      Membership
                    </span>
                    <span className="text-[12.5px] font-extrabold text-[#18181B] tabular-nums">
                      {formatIdr(stats.mem)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/75 overflow-hidden my-2">
                    <div
                      className="h-full rounded-full bg-[#EA580C] transition-all duration-300"
                      style={{ width: `${stats.memPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10.5px] text-[#431407]/80">
                    <span>
                      {stats.memPct}% · {stats.memTx}{' '}
                      {lang === 'en' ? 'tx' : 'transaksi'}
                    </span>
                    <span className="font-semibold text-[#18181B]">
                      {lang === 'en' ? 'Details →' : 'Rincian →'}
                    </span>
                  </div>
                </button>

                {/* Mint: Add-on & PT */}
                <button
                  type="button"
                  onClick={() => onNavigate('addon-transactions')}
                  className="w-full text-left rounded-xl bg-[#BBF7D0]/65 hover:bg-[#BBF7D0]/90 border border-[#4ADE80]/60 p-3 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#18181B]">
                      <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                      Add-on & PT
                    </span>
                    <span className="text-[12.5px] font-extrabold text-[#18181B] tabular-nums">
                      {formatIdr(stats.addon)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/75 overflow-hidden my-2">
                    <div
                      className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
                      style={{ width: `${stats.addonPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10.5px] text-[#052E16]/80">
                    <span>
                      {stats.addonPct}% · {stats.addonTx}{' '}
                      {lang === 'en' ? 'tx' : 'transaksi'}
                    </span>
                    <span className="font-semibold text-[#18181B]">
                      {lang === 'en' ? 'Details →' : 'Rincian →'}
                    </span>
                  </div>
                </button>

                {/* Sky: Kasir */}
                <button
                  type="button"
                  onClick={() => onNavigate('pos-transactions')}
                  className="w-full text-left rounded-xl bg-[#BAE6FD]/65 hover:bg-[#BAE6FD]/90 border border-[#38BDF8]/60 p-3 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#18181B]">
                      <span className="w-2 h-2 rounded-full bg-[#0284C7]" />
                      {lang === 'en' ? 'Cashier' : 'Kasir'}
                    </span>
                    <span className="text-[12.5px] font-extrabold text-[#18181B] tabular-nums">
                      {formatIdr(stats.pos)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/75 overflow-hidden my-2">
                    <div
                      className="h-full rounded-full bg-[#0284C7] transition-all duration-300"
                      style={{ width: `${stats.posPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10.5px] text-[#082F49]/80">
                    <span>
                      {stats.posPct}% · {stats.posTx}{' '}
                      {lang === 'en' ? 'tx' : 'transaksi'}
                    </span>
                    <span className="font-semibold text-[#18181B]">
                      {lang === 'en' ? 'Details →' : 'Rincian →'}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#F0EFEA] text-[12px]">
              <span className="text-[#52525B] font-medium">
                Total ({stats.rangeLabel.toLowerCase()})
              </span>
              <span className="font-extrabold text-[#18181B] tabular-nums">
                {formatIdr(stats.total)}
              </span>
            </div>
          </div>

          {/* Column 2: Ringkasan Member */}
          <div className="lg:col-span-3 rounded-xl bg-white border border-[#ECEAE4] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <div>
              <h3 className="text-[13.5px] font-bold text-[#18181B] mb-3">
                {lang === 'en' ? 'Member Summary' : 'Ringkasan Member'}
              </h3>

              <div className="space-y-2.5">
                <div className="rounded-xl border border-[#ECEAE4] bg-[#FAF9F6] p-3.5">
                  <p className="text-[11px] font-medium text-[#71717A]">
                    {lang === 'en' ? 'Active Members' : 'Member Aktif'}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-[22px] font-extrabold text-[#18181B] leading-none tabular-nums">
                      227
                    </span>
                    <span className="text-[11.5px] font-medium text-[#71717A]">
                      {lang === 'en' ? 'of 315' : 'dari 315'}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#ECEAE4] bg-[#FAF9F6] p-3.5">
                  <p className="text-[11px] font-medium text-[#71717A]">
                    {lang === 'en' ? 'New Members This Month' : 'Member Baru Bulan Ini'}
                  </p>
                  <p className="text-[22px] font-extrabold text-[#18181B] leading-none mt-1 tabular-nums">
                    42
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#27272A] mb-1.5">
                <span>{lang === 'en' ? 'Male 63%' : 'Pria 63%'}</span>
                <span>{lang === 'en' ? 'Female 37%' : 'Wanita 37%'}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#F1EEE8] overflow-hidden flex">
                <div className="h-full bg-[#18181B]" style={{ width: '63%' }} />
                <div className="h-full bg-[#EA580C]" style={{ width: '37%' }} />
              </div>
              <p className="text-[10.5px] text-[#71717A] mt-2">
                {lang === 'en'
                  ? `Visits (${stats.rangeLabel.toLowerCase()}): ${stats.maleVisits} male, ${stats.femaleVisits} female`
                  : `Kunjungan (${stats.rangeLabel.toLowerCase()}): ${stats.maleVisits} pria, ${stats.femaleVisits} wanita`}
              </p>
            </div>
          </div>

          {/* Column 3: Perlu Dihubungi */}
          <div className="lg:col-span-5 rounded-xl bg-white border border-[#ECEAE4] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-[13.5px] font-bold text-[#18181B]">
                  {lang === 'en' ? 'Need Follow-up' : 'Perlu Dihubungi'}
                </h3>

                {/* Segmented Toggle Pill */}
                <div className="inline-flex items-center rounded-full bg-[#F1EEE8] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setContactTab('renewal')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-semibold transition-all cursor-pointer ${
                      contactTab === 'renewal'
                        ? 'bg-white text-[#18181B] shadow-2xs'
                        : 'text-[#71717A] hover:text-[#18181B]'
                    }`}
                  >
                    <span>{lang === 'en' ? 'Renewals' : 'Perpanjangan'}</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-[#F1EEE8] text-[#52525B] text-[10px]">
                      5
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setContactTab('sessions')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-semibold transition-all cursor-pointer ${
                      contactTab === 'sessions'
                        ? 'bg-white text-[#18181B] shadow-2xs'
                        : 'text-[#71717A] hover:text-[#18181B]'
                    }`}
                  >
                    <span>{lang === 'en' ? 'Sessions' : 'Jadwal Sesi'}</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-[#E7E5DF] text-[#52525B] text-[10px]">
                      2
                    </span>
                  </button>
                </div>
              </div>

              {/* Scrollable Contact Rows */}
              <div className="space-y-2 max-h-[252px] overflow-y-auto pr-0.5">
                {contactTab === 'renewal'
                  ? renewalList.map((item) => (
                      <div
                        key={item.code}
                        className="flex items-center justify-between gap-2.5 rounded-xl border border-[#ECEAE4] bg-white hover:border-[#D6D3CB] px-3 py-2.5 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] border border-[#FECACA]/70 flex flex-col items-center justify-center shrink-0 leading-none">
                            <span className="text-[12.5px] font-extrabold text-[#DC2626] tabular-nums">
                              {item.day}
                            </span>
                            <span className="text-[9.5px] font-semibold text-[#EF4444] mt-0.5">
                              {item.month}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-medium text-[#71717A] truncate">
                              {item.ago}
                            </p>
                            <p className="text-[12.5px] font-bold text-[#18181B] truncate">
                              {item.name}
                            </p>
                            <p className="text-[10.5px] text-[#71717A] truncate">
                              {item.pkg}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            onOpenFollowUp({
                              code: item.code,
                              name: item.name,
                              expiredDate: item.expiredDate,
                              phone: item.phone,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] hover:bg-[#15803D] px-3 py-1.5 text-[11px] font-bold text-white transition-colors shrink-0 cursor-pointer shadow-2xs"
                        >
                          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.25.69-1.44 1.32-1.98 1.37-.5.05-1.13.07-1.83-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.8-4.18-4.95-4.38-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.57-.36.77-.36h.55c.18 0 .42-.07.65.5.25.59.84 2.03.91 2.18.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.21 1.58 1.96 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.69-.18 1.38Z" />
                          </svg>
                          <span>WA</span>
                        </button>
                      </div>
                    ))
                  : sessionList.map((item) => (
                      <div
                        key={item.code}
                        className="flex items-center justify-between gap-2.5 rounded-xl border border-[#ECEAE4] bg-white hover:border-[#D6D3CB] px-3 py-2.5 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] flex flex-col items-center justify-center shrink-0 leading-none">
                            <span className="text-[11px] font-extrabold text-[#C2410C] tabular-nums">
                              {item.time}
                            </span>
                            <span className="text-[8.5px] font-semibold text-[#EA580C] mt-0.5">
                              {item.sub}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-medium text-[#71717A] truncate">
                              {item.meta}
                            </p>
                            <p className="text-[12.5px] font-bold text-[#18181B] truncate">
                              {item.name}
                            </p>
                            <p className="text-[10.5px] text-[#71717A] truncate">
                              {item.pkg}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            onOpenFollowUp({
                              code: item.code,
                              name: item.name,
                              expiredDate: item.expiredDate,
                              phone: item.phone,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] hover:bg-[#15803D] px-3 py-1.5 text-[11px] font-bold text-white transition-colors shrink-0 cursor-pointer shadow-2xs"
                        >
                          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.25.69-1.44 1.32-1.98 1.37-.5.05-1.13.07-1.83-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.8-4.18-4.95-4.38-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.57-.36.77-.36h.55c.18 0 .42-.07.65.5.25.59.84 2.03.91 2.18.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.21 1.58 1.96 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.69-.18 1.38Z" />
                          </svg>
                          <span>WA</span>
                        </button>
                      </div>
                    ))}
              </div>
            </div>

            <div className="flex justify-end pt-3 mt-2 border-t border-[#F0EFEA]">
              <button
                type="button"
                onClick={() => onNavigate('members')}
                className="inline-flex items-center gap-1 rounded-full border border-[#E7E5DF] bg-white hover:bg-[#F5F3EE] px-3 py-1 text-[11px] font-semibold text-[#18181B] transition-colors cursor-pointer"
              >
                <span>{lang === 'en' ? 'View full list' : 'Lihat semua daftar'}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CoadV2SistemView({ lang }: { lang: 'id' | 'en' }) {
  const items = [
    {
      title: lang === 'en' ? 'WhatsApp Automation' : 'Otomasi WhatsApp Gym',
      status: lang === 'en' ? 'Connected' : 'Terhubung',
      detail:
        lang === 'en'
          ? 'Automatic digital QR cards, payment receipts, and D-3 expiration reminders sent from the gym number.'
          : 'Kartu member QR digital, struk pembayaran, dan pengingat H-3 terkirim otomatis dari nomor gym.',
    },
    {
      title: lang === 'en' ? 'Turnstile Gate & Face ID' : 'Turnstile Gate & Face ID',
      status: lang === 'en' ? 'Ready (Add-on)' : 'Siap (Add-on)',
      detail:
        lang === 'en'
          ? 'Real-time check-in validation connected directly to barrier gate or biometric terminal.'
          : 'Validasi check-in real-time yang terhubung langsung ke turnstile gate atau terminal Face ID.',
    },
    {
      title: lang === 'en' ? 'Thermal Receipt Printer (72 mm)' : 'Printer Struk Thermal (72 mm)',
      status: lang === 'en' ? 'Active' : 'Aktif',
      detail:
        lang === 'en'
          ? 'Instant POS cashier receipts with automatic stock deduction and activity logs.'
          : 'Cetak struk kasir POS instan dengan pemotongan stok otomatis dan riwayat aktivitas.',
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-[#18181B] tracking-tight">
          {lang === 'en' ? 'System & Integrations' : 'Pengaturan & Integrasi Sistem'}
        </h1>
        <p className="text-xs text-[#71717A] mt-1">
          {lang === 'en'
            ? 'APEX FITNESS STUDIO · COAD V2 Operational Status'
            : 'APEX FITNESS STUDIO · Status Operasional COAD V2'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-white border border-[#ECEAE4] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[13px] font-bold text-[#18181B]">{item.title}</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-semibold text-[#15803D] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  {item.status}
                </span>
              </div>
              <p className="text-[12px] text-[#52525B] mt-2 leading-relaxed">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
