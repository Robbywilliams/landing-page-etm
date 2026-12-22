'use client';

import { useState } from 'react';
import { useLanding, type Lang } from '../LandingContext';
import { useCoadV2 } from './CoadV2Context';
import type { ScreenKey } from './CoadV2Frame';

type RoleFilter = 'all' | 'frontdesk' | 'owner' | 'ops';

interface HighlightRow {
  role: Exclude<RoleFilter, 'all'>;
  roleLabel: string;
  mechanism: string;
  situation: string;
  response: string;
  /** Preview screen where this behaviour can be seen. */
  screen?: ScreenKey;
  screenLabel?: string;
}

// Each situation maps to a documented COAD V2 behaviour (README, RECENT_FEATURES, feature draft section 2).
const COPY: Record<
  Lang,
  {
    title: string;
    intro: string;
    filters: { id: RoleFilter; label: string }[];
    rows: HighlightRow[];
  }
> = {
  id: {
    title: 'Dibuat untuk kejadian sehari-hari di gym',
    intro: 'Saring berdasarkan peran harian untuk melihat bagaimana COAD V2 menangani situasi nyata di lapangan.',
    filters: [
      { id: 'all', label: 'Semua (6)' },
      { id: 'frontdesk', label: 'Meja Depan' },
      { id: 'owner', label: 'Pemilik' },
      { id: 'ops', label: 'Operasional' },
    ],
    rows: [
      {
        role: 'frontdesk',
        roleLabel: 'Meja Depan',
        mechanism: 'Sinkron real-time',
        screen: 'checkin',
        screenLabel: 'Lihat Check-in',
        situation: 'Jam ramai, member datang bersamaan.',
        response: 'Check-in baru langsung muncul di layar meja depan dan dasbor pemilik tanpa perlu muat ulang.',
      },
      {
        role: 'owner',
        roleLabel: 'Pemilik',
        mechanism: 'Antrean H-7 & WA',
        screen: 'beranda',
        screenLabel: 'Lihat Beranda',
        situation: 'Masa aktif member hampir habis.',
        response:
          'Antrean Perpanjangan menampilkan member H-7 sampai yang baru habis dalam 30 hari terakhir. Tombol follow-up WhatsApp sudah berisi template pesan dan tanggal berakhirnya.',
      },
      {
        role: 'owner',
        roleLabel: 'Pemilik',
        mechanism: 'Daftar dorman',
        screen: 'membership',
        screenLabel: 'Lihat Data Member',
        situation: 'Member lama tidak datang.',
        response: 'Daftar member tidak aktif dan dorman, dengan pesan ajakan aktif kembali dan tombol beli paket.',
      },
      {
        role: 'frontdesk',
        roleLabel: 'Meja Depan',
        mechanism: 'Kunci harga otomatis',
        screen: 'membership-packages',
        screenLabel: 'Lihat Paket',
        situation: 'Member perpanjang tepat waktu.',
        response: 'Paket dengan kunci harga mempertahankan tarif lama per bulan selama perpanjangan dilakukan sebelum masa aktif habis.',
      },
      {
        role: 'ops',
        roleLabel: 'Operasional',
        mechanism: 'Pop-up login ulang',
        situation: 'Sesi login habis di tengah input.',
        response: 'Muncul pop-up login ulang tanpa menghapus isian form.',
      },
      {
        role: 'ops',
        roleLabel: 'Operasional',
        mechanism: 'Riwayat Aktivitas',
        screen: 'audit-logs',
        screenLabel: 'Lihat Riwayat Aktivitas',
        situation: 'Ada data yang berubah.',
        response: 'Semua perubahan data tercatat di Riwayat Aktivitas.',
      },
    ],
  },
  en: {
    title: 'Built for what happens at a gym every day',
    intro: 'Filter by daily role to see how COAD V2 responds to real situations on the gym floor.',
    filters: [
      { id: 'all', label: 'All (6)' },
      { id: 'frontdesk', label: 'Front Desk' },
      { id: 'owner', label: 'Owner' },
      { id: 'ops', label: 'Operations' },
    ],
    rows: [
      {
        role: 'frontdesk',
        roleLabel: 'Front Desk',
        mechanism: 'Real-time sync',
        screen: 'checkin',
        screenLabel: 'View Check-in',
        situation: 'Peak hour, members arrive at once.',
        response: 'New check-ins show up right away on the front desk screen and the owner’s dashboard without a reload.',
      },
      {
        role: 'owner',
        roleLabel: 'Owner',
        mechanism: '7-day queue & WA',
        screen: 'beranda',
        screenLabel: 'View Home',
        situation: 'A membership is about to expire.',
        response:
          'The Renewal Queue lists members from seven days before expiry to those who expired in the last 30 days. The WhatsApp follow-up button comes pre-filled with a message template and the end date.',
      },
      {
        role: 'owner',
        roleLabel: 'Owner',
        mechanism: 'Dormant list',
        screen: 'membership',
        screenLabel: 'View Members',
        situation: 'A member stops showing up.',
        response: 'A list of inactive and dormant members, with a reactivation message and a buy-package button.',
      },
      {
        role: 'frontdesk',
        roleLabel: 'Front Desk',
        mechanism: 'Automatic price lock',
        screen: 'membership-packages',
        screenLabel: 'View Packages',
        situation: 'A member renews on time.',
        response: 'Packages with a price lock keep the old monthly rate as long as the renewal happens before the membership ends.',
      },
      {
        role: 'ops',
        roleLabel: 'Operations',
        mechanism: 'Safe re-login',
        situation: 'The login session ends mid-entry.',
        response: 'A re-login pop-up appears without clearing the form.',
      },
      {
        role: 'ops',
        roleLabel: 'Operations',
        mechanism: 'Activity Log',
        screen: 'audit-logs',
        screenLabel: 'View Activity Log',
        situation: 'Some data changes.',
        response: 'Every data change is recorded in the Activity Log.',
      },
    ],
  },
};

export default function CoadV2Highlights() {
  const { lang } = useLanding();
  const { openScreenInPreview } = useCoadV2();
  const copy = COPY[lang];
  const [filter, setFilter] = useState<RoleFilter>('all');

  const visibleRows = filter === 'all' ? copy.rows : copy.rows.filter((r) => r.role === filter);

  return (
    <section
      id="sorotan"
      data-nav-theme="light"
      className="v2-surface v2-surface--highlights w-full scroll-mt-16 border-t py-20 text-[#18181B] sm:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div data-v2-reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-[580px] font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-balance sm:text-[34px]">
              {copy.title}
            </h2>
            <p className="mt-2.5 max-w-[520px] text-[14px] leading-relaxed text-[#52525B] sm:text-[15px]">{copy.intro}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {copy.filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex h-11 items-center rounded-[8px] border px-3.5 text-[13px] font-medium transition-colors sm:h-9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] ${
                    active
                      ? 'border-[#18181B] bg-[#18181B] text-white'
                      : 'border-[#E4E4E7] bg-white text-[#3F3F46] hover:border-[#A1A1AA] hover:text-[#18181B]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div data-v2-highlight-card className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2 sm:gap-5">
          {visibleRows.map((row) => (
            <article
              key={row.situation}
              data-v2-highlight-row
              className="flex flex-col overflow-hidden rounded-[16px] border border-[#E7E5DF] bg-white transition-colors duration-150 hover:border-[#D4D4D8]"
            >
              <div className="border-b border-[#E7E5DF] bg-[#FAF9F6] px-5 py-4 sm:px-6">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#52525B]">{row.roleLabel}</span>
                <h3 className="mt-1.5 text-[16px] font-semibold leading-snug text-[#18181B] sm:text-[17px]">{row.situation}</h3>
              </div>
              <div className="flex flex-1 flex-col justify-between px-5 py-4 sm:px-6 sm:py-5">
                <p className="text-[14.5px] leading-[1.6] text-[#3F3F46] sm:text-[15px]">{row.response}</p>
                <div className="mt-4 flex min-h-[44px] flex-wrap items-center justify-between gap-x-4 border-t border-dashed border-[#ECECEF] pt-2">
                  <span className="text-[13px] font-semibold text-[#52525B]">{row.mechanism}</span>
                  {row.screen && (
                    <button
                      type="button"
                      onClick={() => openScreenInPreview(row.screen!)}
                      className="inline-flex h-11 items-center rounded-[6px] text-[13px] font-semibold text-[#C2410C] underline decoration-[#C2410C]/40 underline-offset-4 transition-colors hover:decoration-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
                    >
                      {row.screenLabel}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
