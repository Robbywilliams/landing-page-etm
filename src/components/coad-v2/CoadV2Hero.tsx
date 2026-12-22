'use client';

import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { useLanding } from '../LandingContext';
import { coadV2WhatsappUrl } from './whatsapp';

const COPY = {
  id: {
    headline: 'Satu konsol gym untuk meja depan, kasir, dan pemilik.',
    subheadline:
      'Versi terbaru sistem manajemen gym dari ETM. Member, check-in, personal trainer, kasir, stok, dan laporan ada di satu tempat.',
    primaryCta: 'Konsultasi COAD V2',
    secondaryCta: 'Lihat tampilannya',
    roles: [
      { name: 'Meja depan', body: 'Scan QR, cek sisa masa aktif, dan lihat pop-up presensi secara real-time.' },
      { name: 'Kasir', body: 'Jual produk, cetak struk 72 mm, dan stok otomatis berkurang.' },
      { name: 'Pemilik', body: 'Pantau pemasukan hari ini, member yang perlu dihubungi, dan laporan.' },
    ],
  },
  en: {
    headline: 'One gym console for the front desk, the cashier, and the owner.',
    subheadline:
      'The newest version of the ETM gym management system. Members, check-ins, personal trainers, the cashier, stock, and reports live in one place.',
    primaryCta: 'Consult about COAD V2',
    secondaryCta: 'See the app',
    roles: [
      { name: 'Front desk', body: 'Scan QR codes, check remaining days, and see attendance pop-ups in real time.' },
      { name: 'Cashier', body: 'Sell products, print 72 mm receipts, and let stock go down automatically.' },
      { name: 'Owner', body: 'Follow today’s revenue, members to contact, and reports.' },
    ],
  },
} as const;

export default function CoadV2Hero() {
  const { lang } = useLanding();
  const copy = COPY[lang];

  return (
    <section data-nav-theme="light" className="v2-surface v2-surface--hero w-full border-b text-[#18181B]">
      <div data-v2-hero-inner className="mx-auto max-w-[1240px] px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pt-24">
        <div data-v2-hero-item className="flex items-center gap-2.5">
          <Image src="/brand/coad-logo-black.png" alt="COAD" width={751} height={129} priority className="h-[22px] w-auto" />
          <span className="rounded-[6px] bg-[#C2410C] px-1.5 py-0.5 font-mono text-[12.5px] font-medium text-white">V2</span>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-7 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-end lg:gap-16">
          <h1
            data-v2-hero-item
            className="max-w-[760px] font-inter text-[36px] font-medium leading-[1.04] tracking-[-0.04em] text-balance sm:text-[52px] lg:text-[64px]"
          >
            {copy.headline}
          </h1>
          <div data-v2-hero-item className="lg:pb-2">
            <p className="max-w-[520px] text-[16px] leading-[1.6] tracking-[-0.01em] text-[#3F3F46] sm:text-[17px]">
              {copy.subheadline}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5 font-inter">
              <a
                href={coadV2WhatsappUrl(lang, siteConfig.contact.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[46px] items-center justify-center rounded-[8px] bg-[#C2410C] px-5 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#9A3412] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              >
                {copy.primaryCta}
              </a>
              <a
                href="#tampilan"
                className="inline-flex h-[46px] items-center justify-center rounded-[8px] border border-[#D4D4D8] bg-white px-5 text-[14px] font-medium text-[#18181B] transition-colors duration-200 hover:border-[#A1A1AA] hover:bg-[#FAFAFA] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2"
              >
                {copy.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        <dl
          data-v2-hero-item
          className="mt-14 grid grid-cols-1 gap-6 border-t border-[#C2410C]/20 pt-7 sm:mt-20 sm:grid-cols-3 sm:gap-10 lg:gap-16"
        >
          {copy.roles.map((role) => (
            <div key={role.name}>
              <dt className="text-[15px] font-semibold tracking-[-0.01em]">{role.name}</dt>
              <dd className="mt-1.5 max-w-[320px] text-[14.5px] leading-[1.6] text-[#3F3F46]">{role.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
