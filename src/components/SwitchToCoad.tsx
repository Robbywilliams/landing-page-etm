'use client';

import React, { useRef, useCallback } from 'react';
import CoadMiniDashboard from './CoadMiniDashboard';
import { useLanding } from './LandingContext';

function useInteractiveZoom() {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const el = contentRef.current;
    if (!el) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const r = (e.clientX - rect.left) / rect.width;
    const s = (e.clientY - rect.top) / rect.height;

    // Magnification offset that matches Memverr interactive physics
    const n = 0.25 * rect.width;
    const l = 0.25 * rect.height;
    const x = (0.5 - r) * n;
    const y = (0.5 - s) * l;

    el.style.transition = 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0px) scale(1.15)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = contentRef.current;
    if (!el) return;
    el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
  }, []);

  return { contentRef, handleMouseMove, handleMouseLeave };
}

const comparisonPointsId = [
  {
    before: 'Manual input data di Excel atau buku tulis',
    after: 'Semua data member tersimpan otomatis di cloud',
  },
  {
    before: 'Sering lupa siapa sudah bayar, siapa belum',
    after: 'Auto-renewal membership, tidak perlu manual',
  },
  {
    before: 'Reminder pembayaran manual via chat satu-satu',
    after: 'Notifikasi pembayaran & reminder otomatis via WhatsApp',
  },
  {
    before: 'Tidak ada QR code untuk check-in',
    after: 'Member check-in pakai QR code, tercatat real-time',
  },
  {
    before: 'Laporan keuangan harus dihitung manual',
    after: 'Dashboard analytics & laporan keuangan lengkap',
  },
  {
    before: 'Susah tracking kehadiran member',
    after: 'Mobile-friendly, kelola operasional gym dari mana saja',
  },
];

const comparisonPointsEn = [
  {
    before: 'Manual data entry in spreadsheets or paper notebooks',
    after: 'All member records stored securely in the cloud',
  },
  {
    before: 'Losing track of overdue memberships and unpaid dues',
    after: 'Automated renewal tracking with zero guesswork',
  },
  {
    before: 'Typing renewal reminders one by one in WhatsApp',
    after: 'Automated WhatsApp expiration alerts & payment receipts',
  },
  {
    before: 'No QR code or turnstile check-in access control',
    after: 'Fast QR & RFID check-in logged in real time',
  },
  {
    before: 'Reconciling financial revenue and commissions by hand',
    after: 'Real-time financial analytics & comprehensive dashboards',
  },
  {
    before: 'Struggling to track trainer schedules & attendance',
    after: 'Mobile-friendly management of gym operations from anywhere',
  },
];

export default function SwitchToCoad() {
  const { lang } = useLanding();
  const leftZoom = useInteractiveZoom();
  const rightZoom = useInteractiveZoom();
  const comparisonPoints = lang === 'en' ? comparisonPointsEn : comparisonPointsId;

  return (
    <section id="fitur" data-nav-theme="dark" className="w-full bg-[#111111] text-[#f2f2ee] py-20 sm:py-28 lg:py-36 px-3 sm:px-6 lg:px-8 transition-colors overflow-hidden font-sans">
      <div className="max-w-[1360px] mx-auto">
        {/* Header Section (Memverr Editorial Style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12 px-2">
          <h2 className="font-display text-[24px] sm:text-[30px] lg:text-[34px] font-semibold text-[#f2f2ee] leading-[1.2] tracking-[-0.025em]">
            {lang === 'en' ? 'Switch to COAD' : 'Beralih ke COAD'}
          </h2>
          <p className="text-xs sm:text-sm lg:text-[15px] text-[#a5a5a0] max-w-sm md:text-right font-sans leading-relaxed">
            {lang === 'en'
              ? 'From exhausting manual spreadsheets to a system that runs on autopilot.'
              : 'Dari catatan manual yang melelahkan ke sistem yang berjalan sendiri.'}
          </p>
        </div>

        {/* Big Dual-Stage Container (Orange vs Neon Lime) */}
        <div className="rounded-[28px] sm:rounded-[36px] overflow-hidden border-[3px] border-black shadow-[0_30px_100px_rgba(0,0,0,0.85)] grid grid-cols-1 lg:grid-cols-2 bg-[#141414]">
          
          {/* ══════════════════════════════════════════════════════════════════
              LEFT COLUMN: SEBELUM (Excel Chaos & Comparison)
              ══════════════════════════════════════════════════════════════════ */}
          <div className="flex flex-col bg-[#141414] lg:border-r-[3px] lg:border-black">
            {/* Stage */}
            <div
              className="stage-reject bg-[#FF5C00] pt-14 sm:pt-20 pl-4 sm:pl-8 pr-4 sm:pr-8 lg:pr-0 pb-0 flex flex-col justify-end relative overflow-hidden min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] border-b-[3px] border-black select-none"
              style={{ cursor: "url('/brand/cursor-reject.png') 50 50, pointer" }}
              onMouseMove={leftZoom.handleMouseMove}
              onMouseEnter={leftZoom.handleMouseMove}
              onMouseLeave={leftZoom.handleMouseLeave}
            >
              
              {/* Gapless Cascading Stack Tabs (Bulan 1, Bulan 2, Bulan 3) */}
              <div ref={leftZoom.contentRef} className="relative w-full origin-center">
                {/* Layer 1 (Backmost): Bulan 1 */}
                <div className="absolute -top-14 sm:-top-16 left-20 sm:left-28 right-0 z-0">
                  <div className="flex items-end">
                    <div className="px-4 py-1.5 rounded-t-xl bg-[#DCDCDC] border-t-[2.5px] border-x-[2.5px] border-black text-black text-xs font-bold -mb-[2.5px] z-10 shrink-0">
                      Bulan 1
                    </div>
                    <div className="flex-1 h-[2.5px] bg-black" />
                  </div>
                  <div className="w-full h-10 bg-[#DCDCDC] border-l-[2.5px] border-black" />
                </div>

                {/* Layer 2 (Middle): Bulan 2 */}
                <div className="absolute -top-7 sm:-top-8 left-10 sm:left-14 right-0 z-10">
                  <div className="flex items-end">
                    <div className="px-4 py-1.5 rounded-t-xl bg-[#E8E8E8] border-t-[2.5px] border-x-[2.5px] border-black text-black text-xs font-bold -mb-[2.5px] z-10 shrink-0">
                      Bulan 2
                    </div>
                    <div className="flex-1 h-[2.5px] bg-black" />
                  </div>
                  <div className="w-full h-8 bg-[#E8E8E8] border-l-[2.5px] border-black" />
                </div>

                {/* Layer 3 (Frontmost): Bulan 3 directly connected to Window */}
                <div className="relative z-20 flex flex-col">
                  <div className="flex items-end">
                    <div className="px-5 py-2 rounded-t-xl bg-[#E2E2E2] border-t-[2.5px] border-x-[2.5px] border-black text-black text-xs sm:text-[13px] font-bold -mb-[2.5px] z-10 shadow-xs shrink-0">
                      Bulan 3
                    </div>
                    <div className="flex-1 h-[2.5px] bg-black" />
                  </div>

                  {/* Front App Window (Excel Error Window) */}
                  <div className="border-l-[2.5px] border-black bg-[#E2E2E2] p-3 sm:p-5 pb-0 flex flex-col h-[360px] sm:h-[420px] lg:h-[460px] shadow-2xl select-none overflow-hidden relative z-20">
                    {/* Window Header Title */}
                    <div className="pt-1 pb-3 pl-1">
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[34px] tracking-tight text-black">
                        ERROR...
                      </h3>
                    </div>

                    {/* Spreadsheet Body */}
                    <div className="bg-white rounded-tl-xl border-t-2 border-l-2 border-slate-400 p-2 sm:p-3 overflow-hidden flex-1 font-mono text-[9px] sm:text-[10px] leading-tight text-slate-800">
                      {/* Excel Column Letters (A B C D E F G H I) */}
                      <div className="flex border-b border-slate-300 bg-[#F2F2F2] text-slate-500 font-bold py-1 text-center">
                        <span className="w-8 shrink-0 border-r border-slate-300"></span>
                        <span className="w-8 shrink-0 border-r border-slate-300">A</span>
                        <span className="w-32 sm:w-36 shrink-0 border-r border-slate-300">B</span>
                        <span className="w-24 sm:w-28 shrink-0 border-r border-slate-300">C</span>
                        <span className="w-16 sm:w-20 shrink-0 border-r border-slate-300">D</span>
                        <span className="w-20 sm:w-24 shrink-0 border-r border-slate-300">E</span>
                        <span className="w-20 sm:w-24 shrink-0 border-r border-slate-300">F</span>
                        <span className="w-20 sm:w-24 shrink-0 border-r border-slate-300">G</span>
                        <span className="w-20 sm:w-24 shrink-0 border-r border-slate-300">H</span>
                        <span className="w-36 shrink-0">I</span>
                      </div>

                      {/* Row 1: Title */}
                      <div className="flex border-b border-slate-200 bg-[#E8E8E8] font-bold py-1">
                        <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">1</span>
                        <span className="pl-2 font-sans font-bold text-slate-900 text-[10px] sm:text-[11px]">
                          DATA MEMBER GYM - UPDATE TERAKHIR
                        </span>
                      </div>

                      {/* Row 2: Warning text */}
                      <div className="flex border-b border-slate-200 bg-white py-0.5">
                        <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">2</span>
                        <span className="pl-2 text-red-600 italic font-sans text-[8px] sm:text-[9px]">
                          (jangan dihapus row rumus ya, tinggal tambah aja di bawah - admin)
                        </span>
                      </div>

                      {/* Row 4: Column Headers */}
                      <div className="flex border-b border-slate-400 bg-[#1F2937] text-white font-bold py-1 text-[9px] sm:text-[10px]">
                        <span className="w-8 shrink-0 text-center bg-slate-700 border-r border-slate-600">4</span>
                        <span className="w-8 shrink-0 text-center border-r border-slate-600">No</span>
                        <span className="w-32 sm:w-36 shrink-0 pl-1 border-r border-slate-600">Nama Member</span>
                        <span className="w-24 sm:w-28 shrink-0 pl-1 border-r border-slate-600">No HP</span>
                        <span className="w-16 sm:w-20 shrink-0 pl-1 border-r border-slate-600">Paket</span>
                        <span className="w-20 sm:w-24 shrink-0 pl-1 border-r border-slate-600">Mulai</span>
                        <span className="w-20 sm:w-24 shrink-0 pl-1 border-r border-slate-600">Expired</span>
                        <span className="w-20 sm:w-24 shrink-0 pl-1 border-r border-slate-600">Status Bayar</span>
                        <span className="w-20 sm:w-24 shrink-0 pl-1 border-r border-slate-600">Harga</span>
                        <span className="w-36 shrink-0 pl-1">Catatan</span>
                      </div>

                      {/* Data Rows (Realistic Messy Data) */}
                      <div className="divide-y divide-slate-200 overflow-hidden text-[9px] sm:text-[10px]">
                        {/* Row 5 */}
                        <div className="flex py-1 bg-white items-center">
                          <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">5</span>
                          <span className="w-8 shrink-0 text-center text-slate-600">1</span>
                          <span className="w-32 sm:w-36 shrink-0 pl-1 font-semibold text-slate-900 truncate">Budi Santoso</span>
                          <span className="w-24 sm:w-28 shrink-0 pl-1 text-slate-600 font-mono">081234567890</span>
                          <span className="w-16 sm:w-20 shrink-0 pl-1 text-slate-600">Bulanan</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">01/03/2026</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">01/04/2026</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 font-bold text-emerald-700 bg-emerald-50">LUNAS</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-700 font-mono">150.000</span>
                          <span className="w-36 shrink-0 pl-1 text-slate-400 italic truncate"></span>
                        </div>

                        {/* Row 6 */}
                        <div className="flex py-1 bg-[#FFFBEB] items-center">
                          <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">6</span>
                          <span className="w-8 shrink-0 text-center text-slate-600">2</span>
                          <span className="w-32 sm:w-36 shrink-0 pl-1 font-semibold text-slate-900 truncate">siti rahma</span>
                          <span className="w-24 sm:w-28 shrink-0 pl-1 text-slate-600 font-mono">0812-3456-7891</span>
                          <span className="w-16 sm:w-20 shrink-0 pl-1 text-slate-600">Bulanan</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">2026-03-02</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">2026-04-02</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-amber-700 font-bold">blm bayar</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-700 font-mono">150.000</span>
                          <span className="w-36 shrink-0 pl-1 text-amber-800 italic truncate">titip salam buat wa...</span>
                        </div>

                        {/* Row 7 */}
                        <div className="flex py-1 bg-[#FFFBEB] items-center">
                          <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">7</span>
                          <span className="w-8 shrink-0 text-center text-slate-600">3</span>
                          <span className="w-32 sm:w-36 shrink-0 pl-1 font-semibold text-slate-900 truncate">Ahmad Fadli</span>
                          <span className="w-24 sm:w-28 shrink-0 pl-1 text-slate-600 font-mono">081298765432</span>
                          <span className="w-16 sm:w-20 shrink-0 pl-1 text-slate-600">3 Bulan</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">3/5/2026</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">3/8/2026</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-amber-700 font-bold">blm bayar</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-700 font-mono">400.000</span>
                          <span className="w-36 shrink-0 pl-1 text-amber-800 italic truncate">udah ditagih 2x</span>
                        </div>

                        {/* Row 8 */}
                        <div className="flex py-1 bg-white items-center">
                          <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">8</span>
                          <span className="w-8 shrink-0 text-center text-slate-600">4</span>
                          <span className="w-32 sm:w-36 shrink-0 pl-1 font-semibold text-slate-900 truncate">DEWI LESTARI</span>
                          <span className="w-24 sm:w-28 shrink-0 pl-1 text-slate-600 font-mono">081345678901</span>
                          <span className="w-16 sm:w-20 shrink-0 pl-1 text-slate-600">Bulanan</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">10 Maret</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">10 April</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 font-bold text-emerald-700">lunas</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-700 font-mono">150.000</span>
                          <span className="w-36 shrink-0 pl-1 text-slate-400 italic truncate"></span>
                        </div>

                        {/* Row 9 */}
                        <div className="flex py-1 bg-[#FEF2F2] items-center">
                          <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">9</span>
                          <span className="w-8 shrink-0 text-center text-slate-600">5</span>
                          <span className="w-32 sm:w-36 shrink-0 pl-1 font-semibold text-slate-900 truncate">Rian Hidayat</span>
                          <span className="w-24 sm:w-28 shrink-0 pl-1 text-slate-400">-</span>
                          <span className="w-16 sm:w-20 shrink-0 pl-1 text-slate-600">Bulanan</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">12/03/26</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">12/04/26</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 font-bold text-red-600">PENDING</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-700 font-mono">150.000</span>
                          <span className="w-36 shrink-0 pl-1 text-red-700 font-bold italic truncate">transfer blm masuk</span>
                        </div>

                        {/* Row 10 */}
                        <div className="flex py-1 bg-white items-center">
                          <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">10</span>
                          <span className="w-8 shrink-0 text-center text-slate-600">6</span>
                          <span className="w-32 sm:w-36 shrink-0 pl-1 font-semibold text-slate-900 truncate">Putri Wulandari</span>
                          <span className="w-24 sm:w-28 shrink-0 pl-1 text-slate-600 font-mono">0813-9988-7766</span>
                          <span className="w-16 sm:w-20 shrink-0 pl-1 text-slate-600">Tahunan</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">01/01/2026</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">01/01/2027</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 font-bold text-emerald-700">lunas</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-700 font-mono">1.500.000</span>
                          <span className="w-36 shrink-0 pl-1 text-slate-500 italic truncate">bayar cash lsg</span>
                        </div>

                        {/* Row 11 */}
                        <div className="flex py-1 bg-[#FFFBEB] items-center">
                          <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">11</span>
                          <span className="w-8 shrink-0 text-center text-slate-600">7</span>
                          <span className="w-32 sm:w-36 shrink-0 pl-1 font-semibold text-slate-900 truncate">Eko Prasetyo</span>
                          <span className="w-24 sm:w-28 shrink-0 pl-1 text-slate-600 font-mono">082112345678</span>
                          <span className="w-16 sm:w-20 shrink-0 pl-1 text-slate-600">Bulanan</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">15/03/2026</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">15/04/2026</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-amber-700 font-bold">Belum Bayar</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-700 font-mono">150.000</span>
                          <span className="w-36 shrink-0 pl-1 text-slate-400 italic truncate"></span>
                        </div>

                        {/* Row 12 (Duplicate Error) */}
                        <div className="flex py-1 bg-[#FEF2F2] items-center">
                          <span className="w-8 shrink-0 text-center text-slate-400 bg-slate-100 border-r border-slate-300 font-mono">12</span>
                          <span className="w-8 shrink-0 text-center text-slate-600">8</span>
                          <span className="w-32 sm:w-36 shrink-0 pl-1 font-bold text-red-600 truncate">Ahmad Faqih</span>
                          <span className="w-24 sm:w-28 shrink-0 pl-1 text-slate-600 font-mono">081298765432</span>
                          <span className="w-16 sm:w-20 shrink-0 pl-1 text-slate-600">3 Bulan</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">3/5/2026</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-600 font-mono">3/8/2026</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-amber-700 font-bold">blm bayar</span>
                          <span className="w-20 sm:w-24 shrink-0 pl-1 text-slate-700 font-mono">400.000</span>
                          <span className="w-36 shrink-0 pl-1 text-red-700 font-bold italic truncate">DUPLIKAT? cek lg</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Column Header: Sebelum */}
            <div className="px-6 sm:px-10 lg:px-12 pt-8 sm:pt-10 pb-6 text-center">
              <p className="font-display text-xs sm:text-sm uppercase tracking-wider text-[#a5a5a0] opacity-70">
                {lang === 'en' ? 'Before' : 'Sebelum'}
              </p>
              <h3 className="mt-2 text-[20px] sm:text-[24px] lg:text-[26px] font-display font-semibold tracking-[-0.02em] text-[#f2f2ee] leading-tight">
                {lang === 'en' ? 'Manual in Spreadsheets & Paper' : 'Manual di Excel / Buku'}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#8c8c88]">
                {lang === 'en' ? 'Exhausting legacy workflows' : 'Sistem lama yang melelahkan'}
              </p>
            </div>

            {/* Comparison Rows: Sebelum */}
            <div className="pb-8">
              {comparisonPoints.map((item, idx) => (
                <div
                  key={idx}
                  className="px-6 sm:px-10 lg:px-12 py-4 border-t border-[#262626] flex items-center min-h-[64px]"
                >
                  <div className="mx-auto w-full max-w-[28rem] flex items-start sm:items-center gap-3">
                    <span className="flex items-center justify-center rounded-full shrink-0 w-4 h-4 bg-[#FF5C00] mt-0.5 sm:mt-0 shadow-xs">
                      <svg className="w-2.5 h-2.5 text-black stroke-[3.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </span>
                    <span className="text-xs sm:text-sm text-[#d4d4d0] leading-relaxed">
                      {item.before}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════════
              RIGHT COLUMN: SESUDAH (Otomatis dengan COAD ETM)
              ══════════════════════════════════════════════════════════════════ */}
          <div className="flex flex-col bg-[#141414] border-t-[3px] lg:border-t-0 border-black">
            {/* Stage */}
            <div
              className="stage-approve bg-[#6C3FF5] pt-14 sm:pt-20 pl-4 sm:pl-8 lg:pl-0 pr-4 sm:pr-8 lg:pr-8 pb-0 flex flex-col justify-end relative overflow-hidden min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] border-b-[3px] border-black select-none"
              style={{ cursor: "url('/brand/cursor-approve.png') 50 50, pointer" }}
              onMouseMove={rightZoom.handleMouseMove}
              onMouseEnter={rightZoom.handleMouseMove}
              onMouseLeave={rightZoom.handleMouseLeave}
            >
              
              {/* Gapless Cascading Stack Tabs (Bulan 5.278.899 s/d 5.278.902) */}
              <div ref={rightZoom.contentRef} className="relative w-full origin-center">
                {/* Layer 1 (Backmost): Bulan 5.278.899 */}
                <div className="absolute -top-18 sm:-top-21 left-0 right-36 sm:right-48 z-0">
                  <div className="flex justify-end">
                    <div className="px-4 py-1.5 rounded-t-xl bg-[#DCDCDC] border-t-[2.5px] border-x-[2.5px] border-black text-black text-xs font-bold">
                      Bulan 5.278.899
                    </div>
                  </div>
                  <div className="w-full h-8 bg-[#DCDCDC] border-t-[2.5px] border-r-[2.5px] border-black rounded-tr-2xl mt-[-2.5px]" />
                </div>

                {/* Layer 2: Bulan 5.278.900 */}
                <div className="absolute -top-12 sm:-top-14 left-0 right-24 sm:right-32 z-5">
                  <div className="flex justify-end">
                    <div className="px-4 py-1.5 rounded-t-xl bg-[#E6E6E6] border-t-[2.5px] border-x-[2.5px] border-black text-black text-xs font-bold">
                      Bulan 5.278.900
                    </div>
                  </div>
                  <div className="w-full h-8 bg-[#E6E6E6] border-t-[2.5px] border-r-[2.5px] border-black rounded-tr-2xl mt-[-2.5px]" />
                </div>

                {/* Layer 3: Bulan 5.278.901 */}
                <div className="absolute -top-6 sm:-top-7 left-0 right-12 sm:right-16 z-10">
                  <div className="flex justify-end">
                    <div className="px-4 py-1.5 rounded-t-xl bg-[#F0F0F0] border-t-[2.5px] border-x-[2.5px] border-black text-black text-xs font-bold">
                      Bulan 5.278.901
                    </div>
                  </div>
                  <div className="w-full h-8 bg-[#F0F0F0] border-t-[2.5px] border-r-[2.5px] border-black rounded-tr-2xl mt-[-2.5px]" />
                </div>

                {/* Layer 4 (Frontmost): Bulan 5.278.902 directly connected to Window */}
                <div className="relative z-20 flex flex-col">
                  <div className="flex justify-end pr-2 sm:pr-4">
                    <div className="px-5 py-2 rounded-t-xl bg-white border-t-[2.5px] border-x-[2.5px] border-black text-black text-xs sm:text-[13px] font-bold mb-[-2.5px] relative z-30 shadow-xs">
                      Bulan 5.278.902
                    </div>
                  </div>

                  {/* Main Front App Window (100% Vector Ultra-HD COAD Dashboard) */}
                  <div className="rounded-tr-[24px] sm:rounded-tr-[28px] border-t-[2.5px] border-r-[2.5px] border-black bg-[#F8FAFC] flex flex-col h-[360px] sm:h-[420px] lg:h-[460px] shadow-2xl select-none overflow-hidden relative z-20">
                    <CoadMiniDashboard />
                  </div>
                </div>
              </div>

            </div>

            {/* Column Header: Sesudah */}
            <div className="px-6 sm:px-10 lg:px-12 pt-8 sm:pt-10 pb-6 text-center">
              <p className="font-display text-xs sm:text-sm uppercase tracking-wider text-[#a5a5a0] opacity-70">
                {lang === 'en' ? 'After' : 'Sesudah'}
              </p>
              <h3 className="mt-2 text-[20px] sm:text-[24px] lg:text-[26px] font-display font-semibold tracking-[-0.02em] text-[#f2f2ee] leading-tight">
                {lang === 'en' ? 'Automated with COAD' : 'Otomatis dengan COAD'}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#8c8c88]">
                {lang === 'en' ? 'Modern Easy to Manage system by ETM' : 'Sistem modern Easy to Manage dari ETM'}
              </p>
            </div>

            {/* Comparison Rows: Sesudah */}
            <div className="pb-8">
              {comparisonPoints.map((item, idx) => (
                <div
                  key={idx}
                  className="px-6 sm:px-10 lg:px-12 py-4 border-t border-[#262626] flex items-center min-h-[64px]"
                >
                  <div className="mx-auto w-full max-w-[28rem] flex items-start sm:items-center gap-3">
                    <span className="flex items-center justify-center rounded-full shrink-0 w-4 h-4 bg-[#6C3FF5] mt-0.5 sm:mt-0 shadow-xs">
                      <svg className="w-2.5 h-2.5 text-white stroke-[3.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </span>
                    <span className="text-xs sm:text-sm text-[#d4d4d0] leading-relaxed">
                      {item.after}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
