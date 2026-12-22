'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanding, type Lang } from '../LandingContext';

/*
 * Sources, so every claim here can be traced:
 * - V2 numbers: demo-coadv2/docs/QA_LOAD_TEST_REPORT.md (k6 load test, 9-10 Dec 2026, 2 GB VPS,
 *   1,000 members, 10,000 attendance rows, p95 33.76-40.01 ms, 0 server errors in 82,678 requests).
 * - V2 rebuild, real-time, rate limits: demo-coadv2 README.md and PRD.md.
 * - V1 features: the V1 codebase (management-gym README feature table and app/ code).
 *   V1 has no gate or Face ID integration, and its WhatsApp is wa.me links staff click by hand.
 * - V2 automatic WhatsApp and gate: demo-coadv2 backend modules `whatsapp` (sender, outbox) and `gate`.
 */

type Stat = { value: string; label: string };

const V2_STATS: Record<Lang, { kicker: string; stats: Stat[]; source: string }> = {
  id: {
    kicker: 'Hasil uji beban teknis COAD V2',
    stats: [
      { value: '< 41 ms', label: 'waktu respons untuk 95% permintaan, diuji dengan 100 pengguna bersamaan' },
      { value: '0', label: 'error server dari 82.678 permintaan uji beban' },
      { value: '1.000', label: 'member dan 10.000 catatan presensi dipakai sebagai data uji' },
      { value: '2 GB', label: 'RAM server sudah cukup untuk menjalankan COAD V2' },
    ],
    source: 'Hasil uji beban COAD V2 oleh tim ETM, Desember 2026.',
  },
  en: {
    kicker: 'COAD V2 technical load-test results',
    stats: [
      { value: '< 41 ms', label: 'response time for 95% of requests, tested with 100 simultaneous users' },
      { value: '0', label: 'server errors across 82,678 load-test requests' },
      { value: '1,000', label: 'members and 10,000 attendance records used as test data' },
      { value: '2 GB', label: 'of server RAM is enough to run COAD V2' },
    ],
    source: 'COAD V2 load test by the ETM team, December 2026.',
  },
};

function V2StatGrid({ lang, tone }: { lang: Lang; tone: 'light' | 'tray' | 'dark' }) {
  const data = V2_STATS[lang];

  if (tone === 'dark') {
    return (
      <div className="overflow-hidden rounded-[20px] border border-[#27272A] bg-[#18181B] p-5 text-[#F4F4F5] sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#27272A] pb-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#D4D4D8]">{data.kicker}</p>
          <p className="text-[12.5px] text-[#A1A1AA]">{data.source}</p>
        </div>
        <dl
          data-v2-stat-grid
          className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#27272A]"
        >
          {data.stats.map((stat, idx) => (
            <div
              key={stat.value}
              data-v2-stat-cell
              className={`flex flex-col gap-2.5 ${idx > 0 ? 'lg:pl-6' : ''} ${idx < data.stats.length - 1 ? 'lg:pr-6' : ''}`}
            >
              <dt className="order-2 text-[13.5px] leading-snug text-[#D4D4D8]">{stat.label}</dt>
              <dd
                data-v2-stat-value={stat.value}
                className="order-1 font-display text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#FB923C] sm:text-[38px]"
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  const cell = tone === 'tray' ? 'bg-white' : 'bg-[#FAFAF9]';
  return (
    <div>
      <dl
        data-v2-stat-grid
        className="grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-[#E7E5DF] bg-[#E7E5DF] lg:grid-cols-4"
      >
        {data.stats.map((stat) => (
          <div key={stat.value} data-v2-stat-cell className={`${cell} flex flex-col gap-2 p-5 sm:p-6`}>
            <dt className="order-2 text-[13px] leading-snug text-[#57534E] sm:text-[13.5px]">{stat.label}</dt>
            <dd
              data-v2-stat-value={stat.value}
              className="order-1 font-display text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#C2410C] sm:text-[34px]"
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-[12.5px] text-[#78716C]">{data.source}</p>
    </div>
  );
}

type Row = { feature: string; v1: string | true; v2: string | true; diff?: boolean };

const COMPARE: Record<Lang, { feature: string; yes: string; rows: Row[] }> = {
  id: {
    feature: 'Fitur',
    yes: 'Ada',
    rows: [
      { feature: 'Member, paket membership, dan perpanjangan', v1: true, v2: true },
      { feature: 'Check-in QR dan manual, dengan jeda 2 jam', v1: true, v2: true },
      { feature: 'Personal trainer, kelas, dan komisi coach', v1: true, v2: true },
      { feature: 'Kasir POS, stok, dan laporan', v1: true, v2: true },
      {
        feature: 'Pesan WhatsApp ke member',
        v1: 'Manual, lewat tombol dengan pesan terisi',
        v2: 'Otomatis dari nomor WhatsApp gym',
        diff: true,
      },
      { feature: 'Turnstile gate dan Face ID', v1: 'Tidak tersedia', v2: 'Tersedia sebagai add-on', diff: true },
      {
        feature: 'Mesin sistem',
        v1: 'Generasi pertama',
        v2: 'Dibangun ulang, lolos uji 100 pengguna bersamaan',
        diff: true,
      },
    ],
  },
  en: {
    feature: 'Feature',
    yes: 'Included',
    rows: [
      { feature: 'Members, membership packages, and renewals', v1: true, v2: true },
      { feature: 'QR and manual check-in, with a 2-hour cooldown', v1: true, v2: true },
      { feature: 'Personal trainers, classes, and coach commissions', v1: true, v2: true },
      { feature: 'POS cashier, stock, and reports', v1: true, v2: true },
      {
        feature: 'WhatsApp messages to members',
        v1: 'Manual, through a button with the text filled in',
        v2: 'Automatic, from the gym’s WhatsApp number',
        diff: true,
      },
      { feature: 'Turnstile gate and Face ID', v1: 'Not available', v2: 'Available as an add-on', diff: true },
      {
        feature: 'System engine',
        v1: 'First generation',
        v2: 'Rebuilt, passed testing at 100 simultaneous users',
        diff: true,
      },
    ],
  },
};

function Cell({ value, strong, yes }: { value: string | true; strong?: boolean; yes: string }) {
  if (value === true) {
    return (
      <svg className={`h-4 w-4 ${strong ? 'text-[#C2410C]' : 'text-[#16181D]'}`} viewBox="0 0 16 16" fill="none" role="img" aria-label={yes}>
        <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return <span className={strong ? 'font-semibold text-[#9A3412]' : 'text-[#57534E]'}>{value}</span>;
}

export function CoadVersionTable({ onlyDiff = false }: { onlyDiff?: boolean }) {
  const { lang } = useLanding();
  const copy = COMPARE[lang];
  const rows = onlyDiff ? copy.rows.filter((r) => r.diff) : copy.rows;

  return (
    <div data-v2-compare-table className="overflow-x-auto rounded-[16px] border border-[#E7E5DF] bg-white">
      <table className="w-full min-w-[520px] border-collapse text-left text-[13.5px] sm:text-[14.5px]">
        <thead>
          <tr className="border-b border-[#E7E5DF] bg-[#FAFAF9] text-[12.5px] sm:text-[13px]">
            <th scope="col" className="px-4 py-3 font-semibold text-[#57534E] sm:px-6">{copy.feature}</th>
            <th scope="col" className="w-[28%] px-3 py-3 font-semibold text-[#16181D] sm:px-6">COAD V1</th>
            <th scope="col" className="w-[30%] bg-[#FFF7F3] px-3 py-3 font-semibold text-[#C2410C] sm:px-6">COAD V2</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.feature}
              data-v2-compare-row
              className="border-b border-[#F0EFEA] last:border-b-0 align-top transition-colors duration-150 hover:bg-[#FAFAF9]/80"
            >
              <th scope="row" className="px-4 py-3.5 font-medium text-[#18181B] sm:px-6">{row.feature}</th>
              <td className="px-3 py-3.5 leading-snug sm:px-6"><Cell value={row.v1} yes={copy.yes} /></td>
              <td className="bg-[#FFF7F3] px-3 py-3.5 leading-snug sm:px-6"><Cell value={row.v2} strong yes={copy.yes} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Home: sits under the two system cards and says plainly why V2 comes first. */
const HOME_COPY = {
  id: {
    title: 'Kenapa COAD V2 lebih unggul',
    intro: 'Fungsi inti keduanya sama. COAD V2 menambahkan WhatsApp otomatis, gate, dan mesin yang lebih cepat.',
    link: 'Lihat keunggulan COAD V2',
  },
  en: {
    title: 'Why COAD V2 comes out ahead',
    intro: 'The core functions are the same. COAD V2 adds automatic WhatsApp, gates, and a faster engine.',
    link: 'See what COAD V2 does better',
  },
};

export function CoadV2Edge() {
  const { lang } = useLanding();
  const copy = HOME_COPY[lang];
  return (
    <div className="mt-12 sm:mt-16">
      <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#18181B] sm:text-[26px]">
            {copy.title}
          </h3>
          <p className="mt-2 max-w-[560px] text-[14px] leading-relaxed text-[#525866] sm:text-[15px]">{copy.intro}</p>
        </div>
        <Link
          href="/coad-v2#keunggulan"
          className="shrink-0 self-start rounded-[4px] text-[14px] font-semibold text-[#C2410C] underline decoration-[#C2410C]/30 underline-offset-4 transition-colors hover:decoration-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2 md:self-end"
        >
          {copy.link}
        </Link>
      </div>
      <CoadVersionTable />
    </div>
  );
}

/* COAD V2 page: the full case for V2 over V1. */
const V2_COPY = {
  id: {
    title: 'Kenapa COAD V2 lebih unggul dari V1',
    intro:
      'Member, check-in, personal trainer, kasir, stok, dan laporan ada di kedua versi. Bedanya ada di tiga hal yang paling terasa di meja depan: WhatsApp yang terkirim sendiri, gate yang terbuka otomatis, dan sistem yang lebih cepat.',
    compareTitle: 'Perbandingan COAD V1 dan V2',
    filterAll: 'Semua fitur (7)',
    filterDiff: 'Pembeda V2 (3)',
    waExampleLabel: 'Contoh alur pesan otomatis',
    waTriggers: ['Kwitansi & Kartu QR', 'Struk Kasir', 'Pengingat Perpanjangan'],
    waPreview: 'Halo [Nama Member], masa aktif paket [Nama Paket] Anda di [Nama Gym] akan berakhir 2 hari lagi ([Tanggal]). Yuk perpanjang sekarang agar latihan tetap lancar!',
    gateExampleLabel: 'Alur akses add-on',
    gateSteps: ['Scan Wajah / QR', 'Cek aktif & jeda 2 jam', 'Gate terbuka'],
    gateCta: 'Coba simulasi alur gate',
    flagship: [
      {
        id: 'wa',
        title: 'WhatsApp otomatis dari nomor gym',
        body: 'Kwitansi, kartu QR, struk, dan pengingat perpanjangan terkirim sendiri. Di V1, petugas masih menekan tombol kirim satu per satu.',
      },
      {
        id: 'gate',
        title: 'Add-on turnstile gate dan Face ID',
        body: 'Member masuk dengan wajah atau kartu QR, dan palang pintu terbuka bila aturan check-in terpenuhi. V1 belum punya integrasi gate.',
      },
    ],
    foundation: [
      {
        title: 'Mesin baru yang lebih ringan',
        body: 'Ditulis ulang dari nol dan dirancang berjalan di server 1 vCPU dengan 2 GB RAM, jadi tetap cepat tanpa server mahal.',
      },
      {
        title: 'Real-time dan aman sejak awal',
        body: 'Check-in langsung muncul di layar lain, percobaan login dibatasi 5 kali per menit, dan setiap perubahan data tercatat di Riwayat Aktivitas.',
      },
    ],
  },
  en: {
    title: 'Why COAD V2 is a step up from V1',
    intro:
      'Members, check-in, personal trainers, the cashier, stock, and reports are in both versions. The difference is in three things the front desk feels most: WhatsApp that sends itself, a gate that opens automatically, and a faster system.',
    compareTitle: 'COAD V1 and V2 compared',
    filterAll: 'All features (7)',
    filterDiff: 'New in V2 (3)',
    waExampleLabel: 'Automatic message flow example',
    waTriggers: ['Receipts & QR Cards', 'POS Slips', 'Renewal Reminders'],
    waPreview: 'Hello [Member Name], your [Package Name] package at [Gym Name] ends in 2 days ([Date]). Renew now so your training keeps going!',
    gateExampleLabel: 'Optional add-on flow',
    gateSteps: ['Face or QR scan', 'Check active & 2h cooldown', 'Gate opens'],
    gateCta: 'Try the gate simulator',
    flagship: [
      {
        id: 'wa',
        title: 'Automatic WhatsApp from the gym’s number',
        body: 'Receipts, QR cards, sales slips, and renewal reminders go out on their own. In V1, staff still press send one message at a time.',
      },
      {
        id: 'gate',
        title: 'Turnstile gate and Face ID add-on',
        body: 'Members enter with their face or a QR card, and the turnstile opens when the check-in rules are met. V1 has no gate integration.',
      },
    ],
    foundation: [
      {
        title: 'A new, lighter engine',
        body: 'Rewritten from scratch and designed to run on a 1 vCPU server with 2 GB of RAM, so it stays fast without an expensive server.',
      },
      {
        title: 'Real time and secure from the start',
        body: 'Check-ins appear on other screens right away, login attempts are limited to 5 per minute, and every data change is recorded in the Activity Log.',
      },
    ],
  },
};

export function CoadV2Advantages() {
  const { lang } = useLanding();
  const copy = V2_COPY[lang];
  const [onlyDiff, setOnlyDiff] = useState(false);

  return (
    <section id="keunggulan" data-nav-theme="light" className="v2-surface v2-surface--strengths w-full scroll-mt-16 py-20 text-[#18181B] sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div data-v2-reveal>
          <h2 className="max-w-[720px] font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-balance sm:text-[38px]">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-[#52525B] sm:text-[16px]">{copy.intro}</p>
        </div>

        {/* Tier 1: Flagship V2 differentiators with concrete operational previews */}
        <div data-v2-adv-flagship className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* WhatsApp automatic card */}
          <div data-v2-adv-panel className="flex flex-col justify-between rounded-[18px] border border-[#E7E5DF] bg-white p-6 sm:p-7">
            <div>
              <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#18181B] sm:text-[22px]">
                {copy.flagship[0].title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#3F3F46]">{copy.flagship[0].body}</p>
            </div>
            <div className="mt-6 rounded-[12px] border border-[#E7E5DF] bg-[#FAF9F6] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11.5px] font-semibold text-[#52525B]">{copy.waExampleLabel}</span>
                <div className="flex flex-wrap gap-1.5">
                  {copy.waTriggers.map((t) => (
                    <span key={t} className="rounded-[5px] bg-[#F4F4F5] px-2 py-0.5 text-[11px] font-medium text-[#3F3F46]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-3 rounded-[10px] border border-[#F3D9CC] bg-[#FFF7F3] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#18181B]">
                {copy.waPreview}
              </p>
            </div>
          </div>

          {/* Turnstile gate & Face ID card */}
          <div data-v2-adv-panel className="flex flex-col justify-between rounded-[18px] border border-[#E7E5DF] bg-white p-6 sm:p-7">
            <div>
              <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#18181B] sm:text-[22px]">
                {copy.flagship[1].title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#3F3F46]">{copy.flagship[1].body}</p>
            </div>
            <div className="mt-6 rounded-[12px] border border-[#E7E5DF] bg-[#FAF9F6] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11.5px] font-semibold text-[#52525B]">{copy.gateExampleLabel}</span>
                <a
                  href="#face-id"
                  className="rounded-sm text-[12.5px] font-semibold text-[#C2410C] underline decoration-[#C2410C]/40 underline-offset-4 transition-colors hover:decoration-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
                >
                  {copy.gateCta}
                </a>
              </div>
              <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {copy.gateSteps.map((step, i) => (
                  <li
                    key={step}
                    className="rounded-[9px] border border-[#E7E5DF] bg-white px-3 py-2.5 text-[12.5px] font-medium text-[#18181B]"
                  >
                    <span className="mr-1.5 font-mono text-[11.5px] text-[#C2410C]">0{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Tier 2: Technical foundation points */}
        <div data-v2-adv-grid className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {copy.foundation.map((point) => (
            <div key={point.title}>
              <span aria-hidden="true" data-v2-adv-line className="mb-5 block h-px w-full origin-left bg-[#E7E5DF]" />
              <div data-v2-adv-content>
                <h3 className="font-display text-[18px] font-semibold tracking-[-0.015em] sm:text-[19px]">{point.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#57534E]">{point.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dark high-contrast QA load-test benchmark strip */}
        <div className="mt-12">
          <V2StatGrid lang={lang} tone="dark" />
        </div>

        {/* Filterable V1 vs V2 comparison */}
        <div data-v2-reveal className="mt-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">{copy.compareTitle}</h3>
          <div className="inline-flex self-start rounded-[10px] border border-[#E4E4E7] bg-[#F7F7F8] p-1">
            <button
              type="button"
              aria-pressed={!onlyDiff}
              onClick={() => setOnlyDiff(false)}
              className={`h-11 rounded-[7px] px-3 sm:h-9 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] ${
                !onlyDiff ? 'bg-white text-[#18181B] shadow-sm' : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {copy.filterAll}
            </button>
            <button
              type="button"
              aria-pressed={onlyDiff}
              onClick={() => setOnlyDiff(true)}
              className={`h-11 rounded-[7px] px-3 sm:h-9 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] ${
                onlyDiff ? 'bg-[#C2410C] text-white shadow-sm' : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {copy.filterDiff}
            </button>
          </div>
        </div>
        <div className="mt-5">
          <CoadVersionTable onlyDiff={onlyDiff} />
        </div>
      </div>
    </section>
  );
}

/* COAD V1 page: what V1 does well, plus a pointer to the newer version. */
const V1_COPY = {
  id: {
    title: 'Keunggulan COAD V1',
    intro: 'Dasbor generasi pertama COAD untuk gym satu lokasi. Ini yang paling terasa di operasional harian.',
    points: [
      {
        title: 'Check-in cepat dan tegas',
        body: 'Scan QR atau cari nama, kode, dan nomor HP. Pop-up menampilkan foto dan sisa masa aktif, member yang habis masa aktifnya ditolak, dan jeda 2 jam mencegah presensi ganda.',
      },
      {
        title: 'Paket dan pembayaran lengkap',
        body: 'Paket reguler, couple, pelajar, harian, promo, dan kunci harga. Pembayaran tunai, QRIS, atau transfer dengan bukti, dan sisa masa aktif dihitung otomatis saat perpanjang.',
      },
      {
        title: 'Personal trainer dan kelas',
        body: 'Kalender jadwal yang mencegah jadwal bentrok, komisi coach in-house dan freelance, serta checklist kehadiran tiap sesi.',
      },
      {
        title: 'Kasir dan data yang terjaga',
        body: 'Kasir POS dengan scan barcode dan struk thermal 72 mm, stok opname dan margin produk, Audit Log, serta backup database otomatis setiap hari.',
      },
    ],
    upgradeTitle: 'Butuh WhatsApp otomatis dan gate?',
    upgradeBody:
      'COAD V2 mengirim WhatsApp otomatis dari nomor gym, punya add-on turnstile gate dan Face ID, dan berjalan di mesin baru yang lolos uji 100 pengguna bersamaan.',
    upgradeLink: 'Lihat keunggulan COAD V2',
  },
  en: {
    title: 'What COAD V1 does well',
    intro: 'The first-generation COAD dashboard for single-location gyms. These are the strengths you feel day to day.',
    points: [
      {
        title: 'Fast, firm check-in',
        body: 'Scan a QR code or search by name, code, or phone number. A pop-up shows the photo and remaining days, expired members are refused, and a 2-hour cooldown prevents double entries.',
      },
      {
        title: 'Complete packages and payments',
        body: 'Regular, couple, student, daily, promo, and price-lock packages. Cash, QRIS, or transfer payments with proof, and remaining days are calculated automatically on renewal.',
      },
      {
        title: 'Personal trainers and classes',
        body: 'A schedule calendar that prevents double bookings, in-house and freelance coach commissions, and an attendance checklist for every session.',
      },
      {
        title: 'Cashier and protected data',
        body: 'A POS cashier with barcode scanning and 72 mm thermal receipts, stock taking and product margins, an Audit Log, and automatic daily database backups.',
      },
    ],
    upgradeTitle: 'Need automatic WhatsApp and gates?',
    upgradeBody:
      'COAD V2 sends WhatsApp messages automatically from the gym’s number, has a turnstile gate and Face ID add-on, and runs on a new engine that passed testing at 100 simultaneous users.',
    upgradeLink: 'See what COAD V2 does better',
  },
};

export function CoadV1Advantages() {
  const { lang } = useLanding();
  const copy = V1_COPY[lang];
  return (
    <section id="keunggulan" data-nav-theme="light" className="w-full scroll-mt-16 bg-white py-20 text-[#16181D] sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-balance sm:text-[38px]">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-[#525866] sm:text-[16px]">{copy.intro}</p>
          </div>
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {copy.points.map((point) => (
              <div key={point.title} className="border-t border-[#E5E7EB] pt-5">
                <h3 className="font-display text-[18px] font-semibold tracking-[-0.015em]">{point.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#525866]">{point.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 rounded-[16px] border border-[#F3D9CC] bg-[#FFF7F3] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0 rounded-[6px] bg-[#C2410C] px-1.5 py-0.5 font-mono text-[11.5px] font-medium text-white">V2</span>
            <div>
              <p className="font-display text-[17px] font-semibold tracking-[-0.015em] text-[#18181B]">{copy.upgradeTitle}</p>
              <p className="mt-1 max-w-[640px] text-[14px] leading-relaxed text-[#57534E]">{copy.upgradeBody}</p>
            </div>
          </div>
          <Link
            href="/coad-v2#keunggulan"
            className="inline-flex h-10 shrink-0 items-center justify-center self-start rounded-[8px] bg-[#C2410C] px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-[#9A3412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2 sm:self-center"
          >
            {copy.upgradeLink}
          </Link>
        </div>
      </div>
    </section>
  );
}
