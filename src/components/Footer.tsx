import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { useLanding } from './LandingContext';

export default function Footer() {
  const { lang } = useLanding();
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage
  )}`;

  return (
    <footer
      id="kontak"
      data-nav-theme="dark"
      className="relative font-sans text-white"
      style={{ backgroundColor: '#1f1f1f', borderTop: '2px solid #474747' }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16">
        {/* 6-Column Grid Layout (Matching Memverr) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-x-6 sm:gap-x-10 gap-y-10 sm:gap-y-12">
          {/* Col 1: Untuk Bisnis */}
          <div>
            <h2 className="text-xs uppercase tracking-wider font-semibold mb-4 sm:mb-5" style={{ color: '#6e6e69' }}>
              {lang === 'en' ? 'For Business' : 'Untuk Bisnis'}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#solusi" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  Commercial Gym
                </a>
              </li>
              <li>
                <a href="#solusi" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Yoga & Pilates Studios' : 'Studio Yoga & Pilates'}
                </a>
              </li>
              <li>
                <a href="#solusi" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Boutique PT Studios' : 'Boutique PT Studio'}
                </a>
              </li>
              <li>
                <a href="#solusi" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'CrossFit & Camps' : 'CrossFit & Camp'}
                </a>
              </li>
              <li>
                <a href="#solusi" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Sports Clubs & Arenas' : 'Sports Club & GOR'}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2: Fitur Utama */}
          <div>
            <h2 className="text-xs uppercase tracking-wider font-semibold mb-4 sm:mb-5" style={{ color: '#6e6e69' }}>
              {lang === 'en' ? 'Key Features' : 'Fitur Utama'}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#fitur" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Member Management' : 'Manajemen Member'}
                </a>
              </li>
              <li>
                <a href="#fitur" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'QR & Face ID Check-in' : 'Check-in QR & Face ID'}
                </a>
              </li>
              <li>
                <a href="#fitur" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'POS Cashier & Inventory' : 'Kasir POS & Inventori'}
                </a>
              </li>
              <li>
                <a href="#fitur" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  WhatsApp Automation
                </a>
              </li>
              <li>
                <a href="#fitur" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Real-Time Reports' : 'Laporan Real-Time'}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Hardware & Gate */}
          <div>
            <h2 className="text-xs uppercase tracking-wider font-semibold mb-4 sm:mb-5" style={{ color: '#6e6e69' }}>
              Hardware
            </h2>
            <ul className="space-y-3 text-sm" style={{ color: '#a5a5a0' }}>
              <li>
                <span>Turnstile Tripod Gate</span>
              </li>
              <li>
                <span>Face Recognition</span>
              </li>
              <li>
                <span>RFID Card &amp; Reader</span>
              </li>
              <li>
                <span>{lang === 'en' ? 'Thermal Receipt Printer' : 'Printer Kasir Thermal'}</span>
              </li>
              <li>
                <span>{lang === 'en' ? 'Cash Drawer' : 'Cash Drawer Kasir'}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Solusi & Sistem */}
          <div>
            <h2 className="text-xs uppercase tracking-wider font-semibold mb-4 sm:mb-5" style={{ color: '#6e6e69' }}>
              {lang === 'en' ? 'Product' : 'Produk'}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#fitur" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Switch to COAD' : 'Beralih ke COAD'}
                </a>
              </li>
              <li>
                <a href="#cerita-nyata" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Real Story' : 'Cerita Nyata'}
                </a>
              </li>
              <li>
                <a href="#solusi" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Multi-Branch (All Club)' : 'Multi-Cabang (All Club)'}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Bantuan & FAQ */}
          <div>
            <h2 className="text-xs uppercase tracking-wider font-semibold mb-4 sm:mb-5" style={{ color: '#6e6e69' }}>
              {lang === 'en' ? 'Support' : 'Bantuan'}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#faq" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'FAQ & Questions' : 'FAQ & Tanya Jawab'}
                </a>
              </li>
              <li>
                <a href="#kontak" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Demo Consultation' : 'Konsultasi Demo'}
                </a>
              </li>
              <li>
                <a href="#kontak" className="transition-opacity hover:opacity-70" style={{ color: '#a5a5a0' }}>
                  {lang === 'en' ? 'Technical Support' : 'Dukungan Teknis'}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-70"
                  style={{ color: '#a5a5a0' }}
                >
                  {lang === 'en' ? 'WhatsApp Support' : 'Chat WhatsApp'}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 6: Kontak Kantor */}
          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-xs uppercase tracking-wider font-semibold mb-4 sm:mb-5" style={{ color: '#6e6e69' }}>
              {lang === 'en' ? 'Contact' : 'Kontak'}
            </h2>
            <ul className="space-y-3 text-sm" style={{ color: '#a5a5a0' }}>
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: '#6e6e69' }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Indonesia</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: '#6e6e69' }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-opacity hover:opacity-70 truncate"
                  style={{ color: '#a5a5a0' }}
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: '#6e6e69' }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-70"
                  style={{ color: '#a5a5a0' }}
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Brand, Copyright & Socials */}
        <div
          className="mt-12 sm:mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ borderTop: '2px solid #474747' }}
        >
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <Link href="/" className="inline-block p-1 focus:outline-none">
              <Image
                src="/brand/etm-logo-white.png"
                alt="Logo ETM Indonesia"
                width={110}
                height={28}
                className="h-6 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                unoptimized
              />
            </Link>
            <span className="hidden sm:inline" style={{ color: '#474747' }}>|</span>
            <p className="text-xs" style={{ color: '#a5a5a0' }}>
              &copy; {new Date().getFullYear()} PT ETM Indonesia. All rights reserved.
            </p>
          </div>

          {/* Social Icons (Memverr Surface & Border) */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram ETM"
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:opacity-70"
              style={{ backgroundColor: '#141414', border: '2px solid #474747' }}
            >
              <svg className="w-3 h-3" fill="currentColor" style={{ color: '#a5a5a0' }} viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp ETM"
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:opacity-70"
              style={{ backgroundColor: '#141414', border: '2px solid #474747' }}
            >
              <svg className="w-3 h-3" fill="currentColor" style={{ color: '#a5a5a0' }} viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Giant Bottom Signature Watermark (Exact Memverr style and colors: #f2f2ee opacity 0.7 on #1f1f1f) */}
      <div
        className="relative overflow-hidden w-full flex justify-center pointer-events-none select-none"
        style={{ height: 'clamp(6rem, 14vw, 12rem)' }}
        aria-hidden="true"
      >
        <p
          className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-[32%] whitespace-nowrap select-none pointer-events-none font-serif italic"
          style={{
            fontFamily: "'Pinyon Script', cursive, serif",
            fontSize: 'clamp(5rem, 15vw, 13.5rem)',
            lineHeight: 1,
            color: '#f2f2ee',
            opacity: 0.7,
          }}
        >
          Easy to Manage
        </p>
      </div>
    </footer>
  );
}
