'use client';

import { useId } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { useLanding } from './LandingContext';

export default function Footer() {
  const { lang } = useLanding();
  const maskId = useId();

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage
  )}`;
  const hasRealEmail =
    Boolean(siteConfig.contact.email) && !siteConfig.contact.email.endsWith('@example.com');

  const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B794F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]';

  return (
    <footer
      id="kontak"
      data-nav-theme="dark"
      className="relative w-full font-sans text-white bg-[#101010] border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-16 sm:pt-20 lg:pt-24">
        {/* ═══ UPPER GRID: ASYMMETRIC BRAND ANCHOR + 3 NAVIGATION COLUMNS ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-10 pb-14 sm:pb-16 lg:pb-20">
          {/* Brand & Direct Contact Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <Link
                href="#beranda"
                aria-label={lang === 'en' ? 'ETM Indonesia Home' : 'Beranda ETM Indonesia'}
                className={`inline-flex min-h-[44px] items-center rounded-lg ${focusRing}`}
              >
                <Image
                  src="/brand/etm-logo-white.png"
                  alt="Logo ETM Indonesia"
                  width={132}
                  height={32}
                  className="h-7 w-auto object-contain"
                  unoptimized
                />
              </Link>
              <p className="mt-4 max-w-[360px] text-[14.5px] leading-[1.65] text-[#A8A8B3]">
                {lang === 'en'
                  ? 'Easy to Manage builds practical management applications so you can run your own business operations clearly every day.'
                  : 'Easy to Manage membangun aplikasi manajemen terintegrasi agar Anda lebih mudah mengelola bisnis Anda sendiri setiap hari.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  lang === 'en'
                    ? 'Contact ETM Indonesia on WhatsApp'
                    : 'Hubungi ETM Indonesia via WhatsApp'
                }
                title="WhatsApp ETM Indonesia"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#C4B5FD] transition-colors hover:border-white/30 hover:bg-white/[0.09] hover:text-white ${focusRing}`}
              >
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>

              {hasRealEmail && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className={`inline-flex min-h-[44px] items-center rounded-full border border-white/15 bg-white/[0.04] px-4 text-[#D4D4DC] transition-colors hover:border-white/30 hover:bg-white/[0.09] hover:text-white ${focusRing}`}
                >
                  {siteConfig.contact.email}
                </a>
              )}
            </div>
          </div>

          {/* 3 Clean Structured Columns (Cal.com rhythm) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10">
            {/* Column 1: Perusahaan */}
            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9A9AA6] mb-4">
                {lang === 'en' ? 'Company' : 'Perusahaan'}
              </h2>
              <ul className="space-y-1.5 text-[14px]">
                <li>
                  <a
                    href="#tentang"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    {lang === 'en' ? 'About ETM' : 'Tentang ETM'}
                  </a>
                </li>
                <li>
                  <a
                    href="#keunggulan"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    {lang === 'en' ? 'Strengths' : 'Keunggulan'}
                  </a>
                </li>
                <li>
                  <a
                    href="#standar-produk"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    {lang === 'en' ? 'Product Standards' : 'Standar Produk'}
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Arsitektur */}
            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9A9AA6] mb-4">
                {lang === 'en' ? 'Architecture' : 'Arsitektur'}
              </h2>
              <ul className="space-y-1.5 text-[14px]">
                <li>
                  <a
                    href="#arsitektur"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    {lang === 'en' ? 'Centralized Data' : 'Data Terpusat'}
                  </a>
                </li>
                <li>
                  <a
                    href="#arsitektur"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    {lang === 'en' ? 'Workflow Automation' : 'Alur Kerja Otomatis'}
                  </a>
                </li>
                <li>
                  <a
                    href="#arsitektur"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    {lang === 'en' ? 'Billing & Cashier' : 'Transaksi & Kasir'}
                  </a>
                </li>
                <li>
                  <a
                    href="#arsitektur"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    {lang === 'en' ? 'Real-Time Analytics' : 'Laporan & Analitik'}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Produk & Layanan */}
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9A9AA6] mb-4">
                {lang === 'en' ? 'Products' : 'Produk'}
              </h2>
              <ul className="space-y-1.5 text-[14px]">
                <li>
                  <a
                    href={siteConfig.coad.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[36px] items-center gap-1.5 text-white font-medium transition-opacity hover:opacity-80 ${focusRing}`}
                  >
                    <span>COAD Gym System</span>
                    <span aria-hidden="true" className="text-[12px] text-[#B794F6]">
                      ↗
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#produk"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    {lang === 'en' ? 'Product Portfolio' : 'Portofolio Produk'}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[36px] items-center text-[#D4D4DC] transition-colors hover:text-white ${focusRing}`}
                  >
                    {lang === 'en' ? 'Custom Systems' : 'Sistem Bisnis Custom'}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ═══ MIDDLE DIVIDER ROW: COAD LOGO (LEFT) + COPYRIGHT (RIGHT) ═══ */}
        <div className="border-t border-white/[0.10] py-8 sm:py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          {/* Left: Official COAD Logo (clickable to coadgym.com) */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.coad.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                lang === 'en'
                  ? 'Visit COAD Gym Management System at coadgym.com (opens in a new tab)'
                  : 'Kunjungi situs resmi COAD Sistem Manajemen Gym di coadgym.com (buka di tab baru)'
              }
              className={`group inline-flex min-h-[44px] items-center rounded-lg px-1 py-1 transition-opacity ${focusRing}`}
            >
              <Image
                src="/brand/coad-logo-white.png"
                alt="COAD"
                width={126}
                height={26}
                className="h-[24px] sm:h-[26px] w-auto object-contain opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                unoptimized
              />
            </a>
          </div>

          {/* Right: Clean Two-Line Legal & Brand Attribution */}
          <div className="text-left sm:text-right text-[13px] leading-[1.6] text-[#9A9AA6]">
            <p>&copy; {new Date().getFullYear()} ETM Indonesia. All rights reserved.</p>
            <p>ETM Indonesia · Easy to Manage (easytomanage.id)</p>
          </div>
        </div>
      </div>

      {/* ═══ GIANT CROPPED PHOTO-MASKED WORDMARK (CAL.COM ARCHITECTURAL SIGNATURE) ═══ */}
      <div
        aria-hidden="true"
        className="relative w-full max-w-[1440px] mx-auto px-3 sm:px-6 pt-2 sm:pt-4 overflow-hidden select-none pointer-events-none"
      >
        <div className="relative w-full aspect-[1200/175] sm:aspect-[1200/180] overflow-hidden">
          {/* Layer 1: Sunlit modern architectural studio photograph visible cleanly through the giant letterforms */}
          <Image
            src="/brand/etm-footer-wordmark-bg.jpg"
            alt=""
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover object-[center_52%] opacity-85 brightness-[0.82] contrast-[1.05] saturate-[0.88]"
            unoptimized
          />

          {/* Layer 2: Fine halftone dot screen texture matching Cal.com's editorial print sheen */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(rgba(16, 16, 16, 0.36) 0.9px, transparent 0.9px)',
              backgroundSize: '3px 3px',
            }}
          />

          {/* Layer 3: Inverted SVG cutout mask in exact #101010 footer color so video shows ONLY inside the cropped wordmark */}
          <svg
            viewBox="0 0 1200 180"
            preserveAspectRatio="xMidYMax slice"
            className="absolute inset-0 w-full h-full block"
          >
            <defs>
              <mask id={maskId}>
                <rect x="0" y="0" width="1200" height="180" fill="white" />
                <text
                  x="600"
                  y="204"
                  textAnchor="middle"
                  fill="black"
                  style={{
                    fontFamily: 'var(--font-jakarta), sans-serif',
                    fontWeight: 800,
                    fontSize: '172px',
                    letterSpacing: '-0.045em',
                  }}
                >
                  ETM Indonesia
                </text>
              </mask>
            </defs>
            <rect x="0" y="0" width="1200" height="180" fill="#101010" mask={`url(#${maskId})`} />
          </svg>
        </div>
      </div>
    </footer>
  );
}
