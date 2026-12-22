'use client';

import Image from 'next/image';
import Link from 'next/link';
import { etmWhatsappUrl } from './whatsapp';
import { useLanding } from '../LandingContext';
import { CoadV2Thumbnail } from '../coad-v2/CoadV2AppPreview';
import { CoadV2Edge } from '../coad/CoadAdvantages';

const COPY = {
  id: {
    headline: 'Bisnis berjalan, sistemnya mudah dikelola.',
    subheadline:
      'ETM Indonesia membangun sistem manajemen terintegrasi yang membuat operasional bisnis dan organisasi lebih efisien, efektif, dan tidak rumit.',
    demoCta: 'Minta demo COAD',
    systemsCta: 'Lihat sistemnya',
    whatsappMessage: 'Halo ETM Indonesia, saya ingin melihat demo COAD untuk gym saya.',
    facts: ['Dua versi COAD siap dipakai', 'Dikembangkan langsung oleh tim ETM', 'Gate dan WhatsApp otomatis di COAD V2'],
    systemsTitle: 'Sistem dari ETM',
    systemsIntro:
      'COAD adalah sistem ETM untuk gym dan bisnis kebugaran. Dua versinya tersedia dan bisa dipakai hari ini.',
    available: 'Tersedia',
    recommended: 'Direkomendasikan',
    strengths: 'Keunggulan',
    v1: {
      title: 'Dasbor gym COAD generasi pertama.',
      points: [
        'Check-in QR atau manual, dengan pop-up foto dan sisa masa aktif',
        'Paket reguler, couple, pelajar, harian, promo, dan kunci harga',
        'PT dan kelas add-on dengan kalender jadwal dan komisi coach',
        'Kasir POS, stok opname, laporan, dan backup database harian',
      ],
      imageAlt: 'Tampilan dasbor COAD V1 berisi pemasukan, check-in hari ini, dan member aktif. Data contoh.',
      cta: 'Buka halaman COAD V1',
    },
    v2: {
      title: 'Konsol gym yang dibangun ulang untuk meja depan, kasir, dan pemilik.',
      points: [
        'WhatsApp otomatis dari nomor gym: kwitansi, kartu QR, dan pengingat',
        'Add-on turnstile gate dan Face ID untuk akses masuk',
        'Mesin baru yang lebih cepat, lolos uji 100 pengguna bersamaan',
        'Member, PT, kasir, stok, dan laporan seperti V1, dengan alur yang dirapikan',
      ],
      thumbLink: 'Coba tampilan COAD V2',
      thumbAlt: 'Tampilan Beranda COAD V2 berisi pemasukan hari ini, presensi, dan member yang perlu dihubungi. Data contoh.',
      cta: 'Buka halaman COAD V2',
    },
  },
  en: {
    headline: 'Your business runs. The system stays easy to manage.',
    subheadline:
      'ETM Indonesia builds integrated management systems that make business and organizational operations more efficient, effective, and uncomplicated.',
    demoCta: 'Request a COAD demo',
    systemsCta: 'See the systems',
    whatsappMessage: 'Hello ETM Indonesia, I would like to see a COAD demo for my gym.',
    facts: ['Two COAD versions ready to use', 'Built directly by the ETM team', 'Gates and automatic WhatsApp in COAD V2'],
    systemsTitle: 'Systems by ETM',
    systemsIntro:
      'COAD is the ETM system for gyms and fitness businesses. Both of its versions are available to use today.',
    available: 'Available',
    recommended: 'Recommended',
    strengths: 'Strengths',
    v1: {
      title: 'The first-generation COAD gym dashboard.',
      points: [
        'QR or manual check-in, with a pop-up showing photo and remaining days',
        'Regular, couple, student, daily, promo, and price-lock packages',
        'PT and class add-ons with a schedule calendar and coach commissions',
        'POS cashier, stock taking, reports, and daily database backups',
      ],
      imageAlt: 'COAD V1 dashboard showing revenue, today’s check-ins, and active members. Sample data.',
      cta: 'Open the COAD V1 page',
    },
    v2: {
      title: 'A rebuilt gym console for the front desk, the cashier, and the owner.',
      points: [
        'Automatic WhatsApp from the gym’s number: receipts, QR cards, and reminders',
        'Turnstile gate and Face ID add-on for entry',
        'A faster new engine that passed testing at 100 simultaneous users',
        'Members, PTs, cashier, stock, and reports like V1, with refined workflows',
      ],
      thumbLink: 'Try the COAD V2 screens',
      thumbAlt: 'COAD V2 home screen showing today’s revenue, attendance, and members to contact. Sample data.',
      cta: 'Open the COAD V2 page',
    },
  },
} as const;

function CheckIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16181D] focus-visible:ring-offset-2';

export default function EtmHero() {
  const { lang } = useLanding();
  const copy = COPY[lang];
  const whatsappUrl = etmWhatsappUrl(copy.whatsappMessage);

  return (
    <section
      data-nav-theme="light"
      className="hero-typography relative w-full overflow-x-clip bg-white text-[#16181D] pt-14 sm:pt-[88px]"
    >
      {/* Same periwinkle bloom + pinstripe backdrop as the COAD V1 hero, so the brand reads as one family. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden select-none">
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.75,
            maskImage: 'radial-gradient(260% 135% at 50% 0%, transparent 28%, #000 60%)',
            WebkitMaskImage: 'radial-gradient(260% 135% at 50% 0%, transparent 28%, #000 60%)',
          }}
        >
          <div
            className="absolute inset-0"
            style={{ backgroundImage: 'radial-gradient(95% 85% at 50% 60%, #e6ecff 0%, #bccbff 48%, #86a0ee 100%)' }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: 'repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.78) 0 1px, transparent 1px 8px)',
            }}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent via-white/80 to-white" />
      </div>

      <div className="relative max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-inter font-medium text-[#16181D] text-[32px] sm:text-[42px] md:text-[48px] lg:text-[54px] leading-[1.06] tracking-[-0.035em] text-balance">
          {copy.headline}
        </h1>
        <p className="mt-5 max-w-[560px] mx-auto font-inter text-[15px] sm:text-[16.5px] leading-[1.55] tracking-[-0.015em] text-[#525866] text-balance">
          {copy.subheadline}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 font-inter tracking-[-0.01em]">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center rounded-[10px] border border-[#16181D] bg-[#16181D] hover:bg-black text-white px-5 h-[44px] text-[14px] font-semibold transition-colors duration-200 active:scale-[0.98] ${focusRing}`}
          >
            {copy.demoCta}
          </a>
          <a
            href="#sistem"
            className={`inline-flex items-center justify-center rounded-[10px] border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] hover:border-[#D1D5DB] text-[#16181D] px-5 h-[44px] text-[14px] font-medium transition-colors duration-200 active:scale-[0.98] ${focusRing}`}
          >
            {copy.systemsCta}
          </a>
        </div>
        <ul className="mx-auto mt-7 flex w-fit flex-col items-start gap-x-6 gap-y-2 text-left font-inter text-[13.5px] text-[#3F4350] sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
          {copy.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 shrink-0 text-[#16181D]" />
              {fact}
            </li>
          ))}
        </ul>
      </div>

      <div id="sistem" className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28 scroll-mt-20">
        <div className="mb-7 sm:mb-9 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <h2 className="font-display font-semibold text-[28px] sm:text-[38px] leading-[1.12] tracking-[-0.03em] text-[#16181D]">
            {copy.systemsTitle}
          </h2>
          <p className="max-w-[440px] text-[14px] sm:text-[15px] leading-relaxed text-[#525866] md:text-right">
            {copy.systemsIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* COAD V1 */}
          <article className="flex flex-col rounded-[20px] border border-[#E5E7EB] bg-white p-5 sm:p-7 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Image src="/brand/coad-logo-black.png" alt="COAD" width={751} height={129} className="h-[18px] w-auto" />
                <span className="rounded-[6px] bg-[#16181D] px-1.5 py-0.5 font-mono text-[11.5px] font-medium text-white">V1</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#15803D]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                {copy.available}
              </span>
            </div>
            <h3 className="mt-5 font-display font-semibold text-[20px] sm:text-[22px] leading-[1.25] tracking-[-0.02em] text-[#16181D] text-balance">
              {copy.v1.title}
            </h3>
            <div className="mt-5 overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-[#F9FAFB]">
              <Image
                src="/brand/coad-v1-dashboard.jpg"
                alt={copy.v1.imageAlt}
                width={960}
                height={540}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="block w-full h-auto"
              />
            </div>
            <p className="mt-6 text-[12.5px] font-semibold text-[#6B7280]">{copy.strengths}</p>
            <ul className="mt-3 space-y-2.5 text-[14px] sm:text-[14.5px] text-[#3F4350]">
              {copy.v1.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-[3px] h-4 w-4 shrink-0 text-[#16181D]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/coad-v1"
              className={`mt-7 self-start inline-flex items-center justify-center rounded-[8px] border border-[#16181D] bg-white hover:bg-[#16181D] hover:text-white text-[#16181D] px-4 h-[40px] text-[13.5px] font-medium transition-colors duration-200 ${focusRing}`}
            >
              {copy.v1.cta}
            </Link>
          </article>

          {/* COAD V2: accent and tray colors come from COAD V2's own design.md */}
          <article className="flex flex-col rounded-[20px] border border-[#C2410C]/40 bg-[#F7F7F8] p-5 sm:p-7 shadow-[0_18px_40px_-28px_rgba(194,65,12,0.45)]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Image src="/brand/coad-logo-black.png" alt="COAD" width={751} height={129} className="h-[18px] w-auto" />
                <span className="rounded-[6px] bg-[#C2410C] px-1.5 py-0.5 font-mono text-[11.5px] font-medium text-white">V2</span>
              </div>
              <span className="inline-flex items-center rounded-full bg-[#C2410C] px-2.5 py-1 text-[12px] font-semibold text-white">
                {copy.recommended}
              </span>
            </div>
            <h3 className="mt-5 font-display font-semibold text-[20px] sm:text-[22px] leading-[1.25] tracking-[-0.02em] text-[#18181B] text-balance">
              {copy.v2.title}
            </h3>
            <div className="group relative mt-5 overflow-hidden rounded-[12px] border border-[#E4E4E7] bg-white transition-shadow hover:shadow-[0_12px_28px_-16px_rgba(24,24,27,0.3)]">
              <CoadV2Thumbnail alt={copy.v2.thumbAlt} />
              <Link
                href="/coad-v2#tampilan"
                aria-label={copy.v2.thumbLink}
                className="absolute inset-0 rounded-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C2410C]"
              />
            </div>
            <p className="mt-6 text-[12.5px] font-semibold text-[#9A3412]">{copy.strengths}</p>
            <ul className="mt-3 space-y-2.5 text-[14px] sm:text-[14.5px] text-[#3F3F46]">
              {copy.v2.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-[3px] h-4 w-4 shrink-0 text-[#C2410C]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/coad-v2"
              className={`mt-7 self-start inline-flex items-center justify-center rounded-[8px] border border-[#C2410C] bg-[#C2410C] hover:bg-[#9A3412] hover:border-[#9A3412] text-white px-4 h-[40px] text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2`}
            >
              {copy.v2.cta}
            </Link>
          </article>
        </div>

        <CoadV2Edge />
      </div>
    </section>
  );
}
