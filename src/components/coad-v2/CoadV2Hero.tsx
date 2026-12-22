'use client';

import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { useLanding, type Lang } from '../LandingContext';
import { coadV2WhatsappUrl } from './whatsapp';

const COPY = {
  id: {
    headline: 'Satu konsol gym untuk meja depan, kasir, dan pemilik.',
    subheadline:
      'COAD V2 adalah versi terbaru sistem manajemen gym dari ETM. Member, check-in, personal trainer, kasir, stok, dan laporan ada di satu tempat, dan pengingat perpanjangan terkirim dari nomor WhatsApp gym Anda.',
    primaryCta: 'Konsultasi COAD V2',
    secondaryCta: 'Lihat tampilannya',
    menuTitle: 'Peta menu COAD V2',
    menuNote: 'Susunan menu sesuai aplikasi.',
    addOn: 'Add-on',
  },
  en: {
    headline: 'One gym console for the front desk, the cashier, and the owner.',
    subheadline:
      'COAD V2 is the newest version of the ETM gym management system. Members, check-ins, personal trainers, the cashier, stock, and reports live in one place, and renewal reminders go out from your gym’s WhatsApp number.',
    primaryCta: 'Consult about COAD V2',
    secondaryCta: 'See the app',
    menuTitle: 'COAD V2 menu map',
    menuNote: 'Menu layout as it appears in the app.',
    addOn: 'Add-on',
  },
} as const;

// Menu structure from the COAD V2 feature draft (Draf Fitur dan Alur, section 3).
const MENU: Record<Lang, { group: string; items: { label: string; addOn?: boolean }[] }[]> = {
  id: [
    { group: 'Beranda', items: [{ label: 'Ringkasan' }] },
    { group: 'Check-in', items: [{ label: 'Check-in Presensi' }] },
    { group: 'Membership', items: [{ label: 'Data Member' }, { label: 'Paket Membership' }, { label: 'Riwayat Membership' }] },
    { group: 'Personal Trainer', items: [{ label: 'Data Coach' }, { label: 'Add-on' }, { label: 'Riwayat Add-on' }] },
    { group: 'Kasir', items: [{ label: 'Kasir POS' }, { label: 'Riwayat Kasir' }] },
    {
      group: 'Produk dan Stok',
      items: [{ label: 'Produk dan Stok' }, { label: 'Cek Stok (Opname)' }, { label: 'Kategori Produk' }, { label: 'Satuan' }],
    },
    { group: 'Laporan', items: [{ label: 'Laporan Transaksi' }, { label: 'Laporan Presensi' }] },
    {
      group: 'Sistem',
      items: [{ label: 'Pengaturan' }, { label: 'WhatsApp' }, { label: 'Perangkat Gate', addOn: true }, { label: 'Riwayat Aktivitas' }],
    },
  ],
  en: [
    { group: 'Home', items: [{ label: 'Overview' }] },
    { group: 'Check-in', items: [{ label: 'Attendance Check-in' }] },
    { group: 'Membership', items: [{ label: 'Members' }, { label: 'Membership Packages' }, { label: 'Membership History' }] },
    { group: 'Personal Trainer', items: [{ label: 'Coaches' }, { label: 'Add-ons' }, { label: 'Add-on History' }] },
    { group: 'Cashier', items: [{ label: 'POS Cashier' }, { label: 'Cashier History' }] },
    {
      group: 'Products & Stock',
      items: [{ label: 'Products & Stock' }, { label: 'Stock Take' }, { label: 'Product Categories' }, { label: 'Units' }],
    },
    { group: 'Reports', items: [{ label: 'Transaction Report' }, { label: 'Attendance Report' }] },
    {
      group: 'System',
      items: [{ label: 'Settings' }, { label: 'WhatsApp' }, { label: 'Gate Devices', addOn: true }, { label: 'Activity Log' }],
    },
  ],
};

export default function CoadV2Hero() {
  const { lang } = useLanding();
  const copy = COPY[lang];

  return (
    <section data-nav-theme="light" className="relative w-full bg-white text-[#18181B] border-b border-[#ECECEF]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-[1fr_0.95fr] gap-12 lg:gap-16 items-start">
        <div className="lg:pt-6">
          <div className="flex items-center gap-2.5">
            <Image src="/brand/coad-logo-black.png" alt="COAD" width={751} height={129} priority className="h-[22px] w-auto" />
            <span className="rounded-[6px] bg-[#C2410C] px-1.5 py-0.5 font-mono text-[12.5px] font-medium text-white">V2</span>
          </div>
          <h1 className="mt-7 font-inter font-medium text-[32px] sm:text-[42px] lg:text-[50px] leading-[1.06] tracking-[-0.035em] text-balance">
            {copy.headline}
          </h1>
          <p className="mt-5 max-w-[540px] text-[15px] sm:text-[16.5px] leading-[1.6] tracking-[-0.01em] text-[#3F3F46]">
            {copy.subheadline}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-2.5 font-inter">
            <a
              href={coadV2WhatsappUrl(lang, siteConfig.contact.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-[8px] bg-[#C2410C] hover:bg-[#9A3412] text-white px-4 h-[42px] text-[14px] font-medium transition-colors duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
            >
              {copy.primaryCta}
            </a>
            <a
              href="#tampilan"
              className="inline-flex items-center justify-center rounded-[8px] border border-[#D4D4D8] bg-white hover:bg-[#FAFAFA] hover:border-[#A1A1AA] text-[#18181B] px-4 h-[42px] text-[14px] font-medium transition-colors duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2"
            >
              {copy.secondaryCta}
            </a>
          </div>
        </div>

        {/* Outer tray + inner white sheet: the identity motif from COAD V2's design.md */}
        <div className="rounded-[18px] border border-[#ECECEF] bg-[#F7F7F8] p-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 px-3 pt-2 pb-2.5">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#52525B]">{copy.menuTitle}</p>
            <p className="text-[11.5px] text-[#52525B]">{copy.menuNote}</p>
          </div>
          <div className="rounded-[12px] border border-[#E4E4E7] bg-white px-4 sm:px-5 py-2">
            {MENU[lang].map((section) => (
              <div
                key={section.group}
                className="grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr] gap-3 border-b border-dashed border-[#E4E4E7] last:border-b-0 py-2.5"
              >
                <p className="text-[13px] font-semibold text-[#18181B]">{section.group}</p>
                <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-[#3F3F46]">
                  {section.items.map((item) => (
                    <li key={item.label} className="inline-flex items-center gap-1.5">
                      {item.label}
                      {item.addOn && (
                        <span className="rounded-[4px] bg-[#FFF7ED] px-1 text-[10.5px] font-semibold text-[#C2410C]">{copy.addOn}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
