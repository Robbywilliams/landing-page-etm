'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanding } from './LandingContext';

export default function CoadMiniDashboard() {
  const { lang } = useLanding();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(0.6);

  useEffect(() => {
    if (!containerRef.current) return;
    const update = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth;
        if (width > 0) {
          setScale(width / 1024);
        }
      }
    };

    update();
    const observer = new ResizeObserver(() => update());
    observer.observe(containerRef.current);
    window.addEventListener('resize', update);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden bg-[#F8FAFC]">
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          width: 1024,
          height: 720,
        }}
        className="bg-[#F8FAFC] select-none text-slate-800 font-sans flex flex-col antialiased shadow-xs"
      >
        {/* ═══ 1. TOPBAR (100% Match COAD) ═══ */}
        <div className="h-[46px] bg-white border-b border-slate-200/90 px-5 flex items-center justify-between shrink-0 z-10">
          {/* Logo COAD */}
          <div className="flex items-center">
            <Image
              src="/brand/coad-logo-black.png"
              alt="COAD Logo"
              width={96}
              height={22}
              className="h-[21px] w-auto object-contain"
              priority
              unoptimized
            />
          </div>

          {/* Topbar Right: Search, Bell, Avatar */}
          <div className="flex items-center gap-3">
            {/* Search Input Box */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-400 w-48 shadow-2xs">
              <svg className="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-xs text-slate-400">{lang === 'en' ? 'Search' : 'Cari'}</span>
            </div>

            {/* Notification Bell with Badge 83 */}
            <div className="relative p-1 text-slate-600">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute -top-1 -right-1 min-w-[17px] h-4 px-1 rounded-full bg-[#E11D48] text-white text-[9px] font-bold flex items-center justify-center shadow-xs">
                83
              </span>
            </div>

            {/* Avatar Circle AG */}
            <div className="w-7 h-7 rounded-full bg-[#0F172A] text-white flex items-center justify-center text-[11px] font-bold shadow-2xs">
              AG
            </div>
          </div>
        </div>

        {/* ═══ 2. BODY: SIDEBAR + MAIN CONTENT ═══ */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* ── Left Sidebar (Authentic COAD Nav) ── */}
          <div className="w-[218px] shrink-0 bg-[#F8FAFC] border-r border-slate-200/90 py-3 px-3 flex flex-col justify-between text-left">
            <div className="space-y-1">
              {/* Active Item: Dashboard */}
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold shadow-xs">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
                <span>Dashboard</span>
              </div>

              {/* Check-in Presensi */}
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-600 text-xs font-medium">
                <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
                </svg>
                <span>{lang === 'en' ? 'Check-in Attendance' : 'Check-in Presensi'}</span>
              </div>

              {/* Group: MEMBERSHIP */}
              <div className="pt-2 pb-1 px-3 flex items-center justify-between text-[9px] font-bold text-slate-400 tracking-wider">
                <span>MEMBERSHIP</span>
                <svg className="w-2.5 h-2.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                </svg>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-1 rounded-lg text-slate-600 text-xs font-medium">
                <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Z" />
                </svg>
                <span>{lang === 'en' ? 'Member Data' : 'Data Member'}</span>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-1 rounded-lg text-slate-600 text-xs font-medium">
                <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                </svg>
                <span>{lang === 'en' ? 'Membership Plans' : 'Paket Membership'}</span>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-1 rounded-lg text-slate-600 text-xs font-medium">
                <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                </svg>
                <span>{lang === 'en' ? 'Membership History' : 'Riwayat Membership'}</span>
              </div>

              {/* Group: PERSONAL TRAINER */}
              <div className="pt-2 pb-1 px-3 flex items-center justify-between text-[9px] font-bold text-slate-400 tracking-wider">
                <span>PERSONAL TRAINER</span>
                <svg className="w-2.5 h-2.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                </svg>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-1 rounded-lg text-slate-600 text-xs font-medium">
                <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                </svg>
                <span>{lang === 'en' ? 'Coach Data' : 'Data Coach'}</span>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-1 rounded-lg text-slate-600 text-xs font-medium">
                <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25L7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9" />
                </svg>
                <span>Add-on</span>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-1 rounded-lg text-slate-600 text-xs font-medium">
                <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
                </svg>
                <span>{lang === 'en' ? 'Add-on History' : 'Riwayat Add-on'}</span>
              </div>

              {/* Group: KASIR */}
              <div className="pt-2 pb-1 px-3 flex items-center justify-between text-[9px] font-bold text-slate-400 tracking-wider">
                <span>{lang === 'en' ? 'CASHIER' : 'KASIR'}</span>
                <svg className="w-2.5 h-2.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                </svg>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-1 rounded-lg text-slate-600 text-xs font-medium">
                <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>
                <span>{lang === 'en' ? 'POS Cashier' : 'Kasir POS'}</span>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-1 rounded-lg text-slate-600 text-xs font-medium">
                <svg className="w-4 h-4 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m9 14.25 6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185ZM9.75 9h.008v.008H9.75V9Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 4.5h.008v.008h-.008V13.5Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
                <span>{lang === 'en' ? 'Cashier History' : 'Riwayat Kasir'}</span>
              </div>
            </div>
          </div>

          {/* ── Main Content Area ── */}
          <div className="flex-1 p-5 overflow-hidden flex flex-col gap-3.5 text-left">
            
            {/* Header: Title & Date */}
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Dashboard
              </h1>
              <div className="px-3 py-1 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 font-medium shadow-2xs">
                {lang === 'en' ? 'Tuesday, 24 November 2026' : 'Selasa, 24 November 2026'}
              </div>
            </div>

            {/* Row 1: Pemasukan & Check in hari ini */}
            <div className="grid grid-cols-2 gap-3.5">
              {/* Card 1: Pemasukan (Blue Gradient Wave) */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0099FF] to-[#0077EE] p-4 text-white shadow-2xs min-h-[88px] flex flex-col justify-between">
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 380 90" fill="none" preserveAspectRatio="none">
                  <path d="M0 60 C120 40, 240 85, 380 45 L380 90 L0 90 Z" fill="#ffffff" fillOpacity="0.14" />
                  <path d="M0 75 C140 55, 260 80, 380 65 L380 90 L0 90 Z" fill="#ffffff" fillOpacity="0.10" />
                </svg>
                <div className="relative z-10">
                  <p className="text-xs font-medium text-white/90">{lang === 'en' ? 'Revenue' : 'Pemasukan'}</p>
                  <p className="text-2xl font-black text-white mt-1 tracking-tight">Rp 0</p>
                </div>
                <p className="relative z-10 text-[10px] text-white/80">{lang === 'en' ? 'No transactions yet' : 'Belum ada transaksi'}</p>
              </div>

              {/* Card 2: Check in hari ini (Green Gradient Wave) */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#10B981] to-[#059669] p-4 text-white shadow-2xs min-h-[88px] flex flex-col justify-between">
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 380 90" fill="none" preserveAspectRatio="none">
                  <path d="M0 60 C120 40, 240 85, 380 45 L380 90 L0 90 Z" fill="#ffffff" fillOpacity="0.14" />
                  <path d="M0 75 C140 55, 260 80, 380 65 L380 90 L0 90 Z" fill="#ffffff" fillOpacity="0.10" />
                </svg>
                <div className="relative z-10">
                  <p className="text-xs font-medium text-white/90">{lang === 'en' ? 'Check-in Today' : 'Check in hari ini'}</p>
                  <p className="text-2xl font-black text-white mt-1 tracking-tight">0</p>
                </div>
                <p className="relative z-10 text-[10px] text-white/80">{lang === 'en' ? 'members checked-in' : 'orang sudah check-in'}</p>
              </div>
            </div>

            {/* Row 2: Member Aktif, Member Baru, Follow Up Member Expired */}
            <div className="grid grid-cols-12 gap-3.5">
              {/* Member Aktif */}
              <div className="col-span-3 p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between min-h-[105px]">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">{lang === 'en' ? 'Active Members' : 'Member Aktif'}</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">225</p>
                </div>
                <p className="text-[10px] text-slate-400">{lang === 'en' ? 'of 315 total members' : 'dari 315 total member'}</p>
              </div>

              {/* Member Baru Bulan Ini */}
              <div className="col-span-3 p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between min-h-[105px]">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">{lang === 'en' ? 'New Members This Month' : 'Member Baru Bulan Ini'}</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">315</p>
                </div>
                <p className="text-[10px] text-slate-400">{lang === 'en' ? 'registered November 2026' : 'terdaftar November 2026'}</p>
              </div>

              {/* Follow Up Member Expired (Red Card) */}
              <div className="col-span-6 relative overflow-hidden rounded-2xl bg-[#C4141C] p-3.5 text-white shadow-2xs flex flex-col justify-between min-h-[105px]">
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 380 105" fill="none" preserveAspectRatio="none">
                  <path d="M90 105 C180 80, 260 100, 380 65 L380 105 Z" fill="#991B1B" fillOpacity="0.45" />
                  <path d="M0 105 C110 95, 200 80, 380 90 L380 105 Z" fill="#7F1D1D" fillOpacity="0.30" />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <h3 className="text-xs font-bold tracking-tight">{lang === 'en' ? 'Follow Up Expired Members' : 'Follow Up Member Expired'}</h3>
                  <span className="text-[10px] font-medium text-white/80 flex items-center gap-1">
                    {lang === 'en' ? 'View all' : 'Lihat semua'} &rarr;
                  </span>
                </div>

                <div className="relative z-10 flex flex-col gap-1.5 mt-1.5">
                  <div className="w-full flex items-center justify-between px-3 py-1 rounded-full border border-white/30 bg-transparent text-white text-[11px] font-medium">
                    <span>Budi Santoso</span>
                    <svg className="w-3 h-3 fill-current opacity-80" viewBox="0 0 20 20">
                      <path d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 0 1-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                    </svg>
                  </div>
                  <div className="w-full flex items-center justify-between px-3 py-1 rounded-full border border-white/30 bg-transparent text-white text-[11px] font-medium">
                    <span>Rian Pratama</span>
                    <svg className="w-3 h-3 fill-current opacity-80" viewBox="0 0 20 20">
                      <path d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 0 1-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 3: Penjualan Membership, Penjualan Add-on, Penjualan Kasir */}
            <div className="grid grid-cols-3 gap-3.5">
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-medium text-slate-500">{lang === 'en' ? 'Membership Sales' : 'Penjualan Membership'}</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">Rp 0</p>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                  <span>{lang === 'en' ? '0 packages sold' : '0 paket terjual'}</span>
                  <span className="font-semibold text-slate-900 underline cursor-pointer">{lang === 'en' ? 'View details' : 'Lihat detail'}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-medium text-slate-500">{lang === 'en' ? 'Add-on Sales' : 'Penjualan Add-on'}</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">Rp 0</p>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                  <span>{lang === 'en' ? '0 transactions' : '0 transaksi'}</span>
                  <span className="font-semibold text-slate-900 underline cursor-pointer">{lang === 'en' ? 'View details' : 'Lihat detail'}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-medium text-slate-500">{lang === 'en' ? 'Cashier Sales' : 'Penjualan Kasir'}</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">Rp 0</p>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                  <span>{lang === 'en' ? '0 transactions' : '0 transaksi'}</span>
                  <span className="font-semibold text-slate-900 underline cursor-pointer">{lang === 'en' ? 'View details' : 'Lihat detail'}</span>
                </div>
              </div>
            </div>

            {/* Row 4: Tren Pemasukan & Presensi Member Charts */}
            <div className="grid grid-cols-2 gap-3.5">
              
              {/* Chart 1: Tren Pemasukan */}
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="text-xs font-bold text-slate-900 tracking-tight">{lang === 'en' ? 'Revenue Trend' : 'Tren Pemasukan'}</h3>
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-white text-[10px] text-slate-600 font-medium">
                    <span>{lang === 'en' ? 'Last 7 Days' : '7 Hari Terakhir'}</span>
                    <svg className="w-2.5 h-2.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* Legends */}
                <div className="flex items-center justify-center gap-3 text-[10px] text-slate-600 my-1">
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-[2px] border-2 border-[#4099ff] bg-transparent" />
                    <span>Membership</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-[2px] border-2 border-[#18bb85] bg-transparent" />
                    <span>Add-on</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-[2px] border-2 border-[#64748b] bg-transparent" />
                    <span>{lang === 'en' ? 'POS (Cashier)' : 'POS (Kasir)'}</span>
                  </div>
                </div>

                {/* SVG Line & Area Chart */}
                <div className="w-full mt-1">
                  <svg viewBox="0 0 350 110" className="w-full h-auto block" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="miniBlue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4099ff" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#4099ff" stopOpacity="0.0" />
                      </linearGradient>
                      <linearGradient id="miniGreen" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#18bb85" stopOpacity="0.20" />
                        <stop offset="100%" stopColor="#18bb85" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Grid Lines */}
                    {[10, 30, 50, 70, 90].map((y) => (
                      <line key={y} x1="45" y1={y} x2="340" y2={y} stroke="#f1f5f9" strokeWidth="1" />
                    ))}
                    
                    {/* Y Labels */}
                    <text x="40" y="14" textAnchor="end" fill="#94a3b8" fontSize="8">Rp 8 jt</text>
                    <text x="40" y="34" textAnchor="end" fill="#94a3b8" fontSize="8">Rp 6 jt</text>
                    <text x="40" y="54" textAnchor="end" fill="#94a3b8" fontSize="8">Rp 4 jt</text>
                    <text x="40" y="74" textAnchor="end" fill="#94a3b8" fontSize="8">Rp 2 jt</text>
                    <text x="40" y="93" textAnchor="end" fill="#94a3b8" fontSize="8">Rp 0</text>

                    {/* Area under curves */}
                    <path
                      d="M 55 90 L 55 75 C 80 65, 110 50, 150 42 C 190 55, 230 40, 270 32 L 325 28 L 325 90 Z"
                      fill="url(#miniBlue)"
                    />
                    <path
                      d="M 55 90 L 55 82 C 80 78, 110 70, 150 68 C 190 74, 230 62, 270 58 L 325 56 L 325 90 Z"
                      fill="url(#miniGreen)"
                    />

                    {/* Blue Line (Membership) */}
                    <path
                      d="M 55 75 C 80 65, 110 50, 150 42 C 190 55, 230 40, 270 32 L 325 28"
                      fill="none"
                      stroke="#4099ff"
                      strokeWidth="2"
                    />

                    {/* Green Line (Add-on) */}
                    <path
                      d="M 55 82 C 80 78, 110 70, 150 68 C 190 74, 230 62, 270 58 L 325 56"
                      fill="none"
                      stroke="#18bb85"
                      strokeWidth="2"
                    />

                    {/* Dots */}
                    {[
                      { x: 55, y: 75 }, { x: 100, y: 62 }, { x: 150, y: 42 },
                      { x: 195, y: 52 }, { x: 240, y: 38 }, { x: 285, y: 31 }, { x: 325, y: 28 }
                    ].map((pt, i) => (
                      <circle key={i} cx={pt.x} cy={pt.y} r="2.5" fill="#ffffff" stroke="#4099ff" strokeWidth="1.5" />
                    ))}

                    {/* X-axis Dates */}
                    {['18 Nov', '19 Nov', '20 Nov', '21 Nov', '22 Nov', '23 Nov', '24 Nov'].map((d, i) => (
                      <text key={d} x={55 + i * 45} y="104" textAnchor="middle" fill="#94a3b8" fontSize="8">
                        {d}
                      </text>
                    ))}
                  </svg>
                </div>
              </div>

              {/* Chart 2: Presensi Member */}
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="text-xs font-bold text-slate-900 tracking-tight">{lang === 'en' ? 'Member Attendance' : 'Presensi Member'}</h3>
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-white text-[10px] text-slate-600 font-medium">
                    <span>{lang === 'en' ? 'Last 7 Days' : '7 Hari Terakhir'}</span>
                    <svg className="w-2.5 h-2.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* Legends */}
                <div className="flex items-center justify-center gap-3 text-[10px] text-slate-600 my-1">
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-[#18bb85]" />
                    <span>Check-in</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-[#4099ff]" />
                    <span>{lang === 'en' ? 'Not Checked-in' : 'Uncheck-in'}</span>
                  </div>
                </div>

                {/* SVG Bar Chart */}
                <div className="w-full mt-1">
                  <svg viewBox="0 0 350 110" className="w-full h-auto block" preserveAspectRatio="none">
                    {/* Grid Lines */}
                    {[10, 30, 50, 70, 90].map((y) => (
                      <line key={y} x1="30" y1={y} x2="340" y2={y} stroke="#f1f5f9" strokeWidth="1" />
                    ))}

                    {/* Y Labels */}
                    <text x="25" y="14" textAnchor="end" fill="#94a3b8" fontSize="8">80</text>
                    <text x="25" y="34" textAnchor="end" fill="#94a3b8" fontSize="8">60</text>
                    <text x="25" y="54" textAnchor="end" fill="#94a3b8" fontSize="8">40</text>
                    <text x="25" y="74" textAnchor="end" fill="#94a3b8" fontSize="8">20</text>
                    <text x="25" y="93" textAnchor="end" fill="#94a3b8" fontSize="8">0</text>

                    {/* Bars (7 Days, Dual Bars) */}
                    {[
                      { green: 42, blue: 14 },
                      { green: 56, blue: 18 },
                      { green: 65, blue: 22 },
                      { green: 50, blue: 12 },
                      { green: 72, blue: 25 },
                      { green: 78, blue: 20 },
                      { green: 68, blue: 16 },
                    ].map((bar, i) => {
                      const xStart = 45 + i * 42;
                      return (
                        <g key={i}>
                          {/* Green Bar (Check-in) */}
                          <rect
                            x={xStart}
                            y={90 - bar.green}
                            width="9"
                            height={bar.green}
                            rx="2.5"
                            fill="#18bb85"
                          />
                          {/* Blue Bar (Uncheck-in) */}
                          <rect
                            x={xStart + 11}
                            y={90 - bar.blue}
                            width="9"
                            height={bar.blue}
                            rx="2.5"
                            fill="#4099ff"
                          />
                        </g>
                      );
                    })}

                    {/* X-axis Dates */}
                    {['18 Nov', '19 Nov', '20 Nov', '21 Nov', '22 Nov', '23 Nov', '24 Nov'].map((d, i) => (
                      <text key={d} x={55 + i * 42} y="104" textAnchor="middle" fill="#94a3b8" fontSize="8">
                        {d}
                      </text>
                    ))}
                  </svg>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
