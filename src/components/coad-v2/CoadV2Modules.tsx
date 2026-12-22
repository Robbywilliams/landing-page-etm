'use client';

import { useState } from 'react';
import { useLanding, type Lang } from '../LandingContext';
import { AppFrame, type ScreenKey } from './CoadV2Frame';
import { useCoadV2 } from './CoadV2Context';
import { onTabListKeyDown } from './tabListKeys';

interface ModuleItem {
  id: string;
  name: string;
  body: string;
  includes: string[];
  screen?: ScreenKey;
  addOn?: boolean;
}

const COPY: Record<
  Lang,
  {
    title: string;
    intro: string;
    addOn: string;
    includesLabel: string;
    openPreview: string;
    faceLink: string;
    listLabel: string;
    thumbTitle: string;
    waLabel: string;
    waMessage: string;
    gateLabel: string;
    gateStatus: string;
    gateSource: string;
    modules: ModuleItem[];
  }
> = {
  id: {
    title: 'Modul COAD V2',
    intro: 'Tujuh modul yang saling terhubung. Pilih modul untuk melihat cakupan alur dan membuka layarnya di pratinjau.',
    addOn: 'Add-on',
    includesLabel: 'Cakupan utama',
    openPreview: 'Buka layar di pratinjau',
    faceLink: 'Simulasikan alur Face ID dan Gate',
    listLabel: 'Daftar modul COAD V2',
    thumbTitle: 'Cuplikan layar',
    waLabel: 'Template bawaan pengingat perpanjangan',
    waMessage:
      'Halo Reza Mahendra, masa aktif paket Regular Bulanan Anda di COAD Demo akan berakhir 2 hari lagi (24/12/2026). Yuk perpanjang sekarang agar latihan tetap lancar!',
    gateLabel: 'Pop-up di layar meja depan',
    gateStatus: 'Diterima',
    gateSource: 'Sumber: Wajah · Gate Masuk',
    modules: [
      {
        id: 'membership',
        name: 'Member dan Membership',
        body: 'Pendaftaran member, paket membership, perpanjangan, kartu QR, dan riwayat pembayaran. Paket bisa reguler, couple, pelajar, visit harian, promo berkuota, bonus hari, atau kunci harga.',
        includes: ['Data Member', 'Paket Membership', 'Riwayat Membership', 'Kartu QR & Kunci Harga'],
        screen: 'membership',
      },
      {
        id: 'checkin',
        name: 'Check-in',
        body: 'Presensi lewat scan QR, kode member, nama, atau nomor HP. Jeda check-in mencegah presensi ganda, dan check-in baru langsung muncul di layar lain tanpa perlu muat ulang.',
        includes: ['Scan QR & Pencarian Cepat', 'Jeda Check-in 2 Jam', 'Sinkron Layar Real-time'],
        screen: 'checkin',
      },
      {
        id: 'pt',
        name: 'Personal Trainer dan Kelas',
        body: 'Data coach, paket add-on berisi kuota sesi, jadwal sesi, dan komisi coach. PT in-house dan PT freelance punya skema komisi masing-masing.',
        includes: ['Data Coach', 'Paket Add-on & Kuota Sesi', 'Jadwal & Komisi In-house / Freelance'],
        screen: 'pt',
      },
      {
        id: 'kasir',
        name: 'Kasir POS dan Stok',
        body: 'Penjualan produk dengan struk thermal 72 mm. Stok berkurang otomatis, bisa disesuaikan, dan dicocokkan dengan stok fisik lewat opname.',
        includes: ['Kasir POS', 'Struk Thermal 72 mm', 'Produk & Stok', 'Cek Stok (Opname)'],
        screen: 'kasir',
      },
      {
        id: 'laporan',
        name: 'Laporan',
        body: 'Laporan transaksi dan presensi per periode, siap diekspor ke Excel.',
        includes: ['Laporan Transaksi', 'Laporan Presensi', 'Komisi Coach', 'Ekspor Excel'],
        screen: 'laporan',
      },
      {
        id: 'whatsapp',
        name: 'WhatsApp',
        body: 'Kwitansi, kartu QR, struk, dan pengingat perpanjangan terkirim dari nomor WhatsApp gym Anda.',
        includes: ['Nomor WA Gym Sendiri', 'Kwitansi & Kartu QR Otomatis', 'Pengingat Perpanjangan (Bawaan H-2)'],
        screen: 'sistem',
      },
      {
        id: 'face-gate',
        name: 'Face ID dan Gate',
        body: 'Check-in dengan wajah atau kartu QR, dan palang pintu terbuka otomatis bila aturan check-in terpenuhi.',
        includes: ['Terminal Face ID / QR', 'Validasi Aturan Otomatis', 'Pop-up Meja Depan', 'Fallback Manual'],
        addOn: true,
      },
    ],
  },
  en: {
    title: 'COAD V2 modules',
    intro: 'Seven connected modules. Select a module to inspect its scope and jump straight to its live preview screen.',
    addOn: 'Add-on',
    includesLabel: 'Key scope',
    openPreview: 'Open screen in preview',
    faceLink: 'Try the Face ID and Gate simulator',
    listLabel: 'COAD V2 module list',
    thumbTitle: 'Screen excerpt',
    waLabel: 'Built-in renewal reminder template (in Indonesian)',
    waMessage:
      'Halo Reza Mahendra, masa aktif paket Regular Bulanan Anda di COAD Demo akan berakhir 2 hari lagi (24/12/2026). Yuk perpanjang sekarang agar latihan tetap lancar!',
    gateLabel: 'Front desk screen pop-up',
    gateStatus: 'Allowed',
    gateSource: 'Source: Face · Entry Gate',
    modules: [
      {
        id: 'membership',
        name: 'Members and Membership',
        body: 'Member registration, membership packages, renewals, QR cards, and payment history. Packages can be regular, couple, student, daily visit, limited-quota promo, bonus days, or price lock.',
        includes: ['Members', 'Membership Packages', 'Membership History', 'QR Cards & Price Lock'],
        screen: 'membership',
      },
      {
        id: 'checkin',
        name: 'Check-in',
        body: 'Attendance by QR scan, member code, name, or phone number. A check-in cooldown prevents double entries, and new check-ins show up on other screens right away without a reload.',
        includes: ['QR & Fast Lookup', '2-Hour Cooldown', 'Real-time Multi-screen Sync'],
        screen: 'checkin',
      },
      {
        id: 'pt',
        name: 'Personal Trainers and Classes',
        body: 'Coach records, add-on packages with session quotas, session schedules, and coach commissions. In-house and freelance PTs each have their own commission scheme.',
        includes: ['Coaches', 'Add-on Packages & Quotas', 'In-house / Freelance Commissions'],
        screen: 'pt',
      },
      {
        id: 'kasir',
        name: 'POS Cashier and Stock',
        body: 'Product sales with 72 mm thermal receipts. Stock goes down automatically, can be adjusted, and is matched against physical counts through stock taking.',
        includes: ['POS Cashier', '72 mm Thermal Receipts', 'Products & Stock', 'Stock Take'],
        screen: 'kasir',
      },
      {
        id: 'laporan',
        name: 'Reports',
        body: 'Transaction and attendance reports by period, ready to export to Excel.',
        includes: ['Transaction Report', 'Attendance Report', 'Coach Commissions', 'Excel Export'],
        screen: 'laporan',
      },
      {
        id: 'whatsapp',
        name: 'WhatsApp',
        body: 'Receipts, QR cards, sales slips, and renewal reminders go out from your gym’s WhatsApp number.',
        includes: ['Gym’s Own WA Number', 'Automatic Receipts & QR Cards', 'Renewal Reminders (2 Days by Default)'],
        screen: 'sistem',
      },
      {
        id: 'face-gate',
        name: 'Face ID and Gate',
        body: 'Check-in by face or QR card, with the turnstile opening automatically when the check-in rules are met.',
        includes: ['Face ID / QR Terminal', 'Automatic Rule Check', 'Front Desk Pop-up', 'Manual Fallback'],
        addOn: true,
      },
    ],
  },
};

export default function CoadV2Modules() {
  const { lang } = useLanding();
  const { openScreenInPreview } = useCoadV2();
  const copy = COPY[lang];
  const [selectedId, setSelectedId] = useState<string>('membership');

  const activeIndex = Math.max(
    0,
    copy.modules.findIndex((m) => m.id === selectedId)
  );
  const active = copy.modules[activeIndex];
  const thumbScreen = active.id === 'whatsapp' ? undefined : active.screen;

  return (
    <section id="modul" data-nav-theme="light" className="v2-surface v2-surface--modules w-full scroll-mt-16 border-t py-20 text-[#18181B] sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div data-v2-reveal className="mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] sm:text-[34px]">{copy.title}</h2>
          <p className="max-w-[440px] text-[14px] leading-relaxed text-[#52525B] sm:text-[15px] md:text-right">{copy.intro}</p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
          {/* Master selector list */}
          <div
            role="tablist"
            aria-label={copy.listLabel}
            aria-orientation="vertical"
            onKeyDown={onTabListKeyDown}
            data-v2-module-list
            className="flex flex-col border-t border-[#E7E5DF]"
          >
            {copy.modules.map((mod, idx) => {
              const isSelected = mod.id === active.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  id={`coad-v2-mod-tab-${mod.id}`}
                  aria-selected={isSelected}
                  aria-controls="coad-v2-mod-panel"
                  tabIndex={isSelected ? 0 : -1}
                  data-v2-module-row
                  onClick={() => setSelectedId(mod.id)}
                  className={`group flex min-h-[54px] w-full items-center justify-between gap-3 border-b border-[#E7E5DF] px-3.5 py-4 text-left lg:py-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C2410C] ${
                    isSelected ? 'bg-[#FFEDD5]/70' : 'hover:bg-white/70'
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-[12px] font-medium ${
                        isSelected ? 'text-[#C2410C]' : 'text-[#52525B] group-hover:text-[#18181B]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-[15.5px] font-medium sm:text-[17px] ${
                        isSelected ? 'text-[#18181B]' : 'text-[#3F3F46] group-hover:text-[#18181B]'
                      }`}
                    >
                      {mod.name}
                    </span>
                  </span>
                  <span className="flex items-center gap-2">
                    {mod.addOn && (
                      <span className="rounded-[5px] bg-[#FFF7ED] px-1.5 py-0.5 text-[11px] font-semibold text-[#C2410C]">
                        {copy.addOn}
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-colors ${isSelected ? 'bg-[#C2410C]' : 'bg-transparent'}`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail panel inside COAD V2 outer tray motif */}
          <div
            id="coad-v2-mod-panel"
            role="tabpanel"
            aria-labelledby={`coad-v2-mod-tab-${active.id}`}
            data-v2-reveal
            className="rounded-[20px] border border-[#E7E5DF] bg-[#F3F2EC] p-2 lg:sticky lg:top-24"
          >
            <div
              className={`relative mb-2 overflow-hidden rounded-[14px] border border-[#E4E4E7] bg-white sm:aspect-[760/360] ${
                thumbScreen ? 'aspect-[760/360]' : 'aspect-[3/2]'
              }`}
            >
              {/* The frame stays mounted while other modules are shown, so coming back to a screen is instant. */}
              <div className={thumbScreen ? '' : 'invisible'}>
                <AppFrame
                  screen={thumbScreen ?? 'membership'}
                  width={760}
                  height={900}
                  cropHeight={360}
                  interactive={false}
                  title={`${copy.thumbTitle}: ${active.name}`}
                />
              </div>
              {active.id === 'whatsapp' && (
                <div className="absolute inset-0 flex flex-col justify-center gap-2.5 bg-[#FAFAF9] px-5 sm:px-10">
                  <p className="text-[12px] font-semibold text-[#52525B]">{copy.waLabel}</p>
                  <p lang="id" className="rounded-[12px] rounded-tl-[3px] border border-[#D1E7D6] bg-[#F0FAF2] px-4 py-3 text-[12.5px] leading-[1.6] text-[#18181B] sm:text-[14px]">
                    {copy.waMessage}
                  </p>
                </div>
              )}
              {active.id === 'face-gate' && (
                <div className="absolute inset-0 flex flex-col justify-center gap-2.5 bg-[#111111] px-5 sm:px-10">
                  <p className="text-[12px] font-semibold text-[#A1A1AA]">{copy.gateLabel}</p>
                  <div className="rounded-[12px] border border-[#34D399]/35 bg-[#052E16]/35 p-4">
                    <span className="inline-flex rounded-[6px] border border-[#34D399]/40 bg-[#052E16] px-2 py-0.5 text-[11.5px] font-semibold text-[#6EE7B7]">
                      {copy.gateStatus}
                    </span>
                    <p className="mt-2.5 text-[15px] font-semibold text-white sm:text-[17px]">Budi Santoso · M-0001</p>
                    <p className="mt-1 font-mono text-[12.5px] text-[#D4D4D8]">{copy.gateSource}</p>
                  </div>
                </div>
              )}
            </div>
            <div key={`${lang}-${active.id}`} className="animate-fadeIn rounded-[14px] border border-[#E4E4E7] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <h3 className="font-display text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#18181B] sm:text-[24px]">
                  {active.name}
                </h3>
                {active.screen ? (
                  <button
                    type="button"
                    onClick={() => openScreenInPreview(active.screen!)}
                    className="inline-flex h-11 items-center justify-center rounded-[8px] bg-[#18181B] px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-[#C2410C] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
                  >
                    {copy.openPreview}
                  </button>
                ) : (
                  <a
                    href="#face-id"
                    className="inline-flex h-11 items-center justify-center rounded-[8px] bg-[#C2410C] px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-[#9A3412] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
                  >
                    {copy.faceLink}
                  </a>
                )}
              </div>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#3F3F46] sm:text-[16px]">{active.body}</p>

              <div className="mt-5 border-t border-dashed border-[#E4E4E7] pt-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#52525B]">{copy.includesLabel}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {active.includes.map((inc) => (
                    <li
                      key={inc}
                      className="rounded-[7px] border border-[#E4E4E7] bg-[#FAFAF9] px-3 py-1.5 text-[13px] font-medium text-[#18181B]"
                    >
                      {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
