import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { useLanding } from './LandingContext';

const COPY = {
  id: {
    tagline: 'Building Systems for Businesses That Are Easy to Manage.',
    about: 'Perusahaan teknologi yang mengembangkan sistem manajemen terintegrasi agar bisnis dan organisasi berjalan lebih efisien, efektif, dan tidak rumit.',
    whatsappCta: 'Chat tim ETM',
    products: 'Produk',
    company: 'Perusahaan',
    contact: 'Kontak',
    tryV2: 'Coba tampilan COAD V2',
    links: [
      { label: 'Tentang ETM', href: '/#tentang' },
      { label: 'Keunggulan', href: '/#keunggulan' },
      { label: 'Cara mulai', href: '/#mulai' },
      { label: 'FAQ', href: '/#faq' },
    ],
    location: 'Indonesia',
    rights: 'Hak cipta dilindungi.',
  },
  en: {
    tagline: 'Building Systems for Businesses That Are Easy to Manage.',
    about: 'A technology company that builds integrated management systems so businesses and organizations run more efficiently, effectively, and without complication.',
    whatsappCta: 'Chat with ETM',
    products: 'Products',
    company: 'Company',
    contact: 'Contact',
    tryV2: 'Try the COAD V2 screens',
    links: [
      { label: 'About ETM', href: '/#tentang' },
      { label: 'Strengths', href: '/#keunggulan' },
      { label: 'Getting started', href: '/#mulai' },
      { label: 'FAQ', href: '/#faq' },
    ],
    location: 'Indonesia',
    rights: 'All rights reserved.',
  },
};

const linkClass =
  'rounded-[4px] text-[#B4B4AE] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f1f1f]';

export default function Footer() {
  const { lang } = useLanding();
  const copy = COPY[lang];
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage
  )}`;
  // The email in site.ts is still a placeholder (TODO there); show it only once a real address is set.
  const email = siteConfig.contact.email;
  const hasRealEmail = Boolean(email) && !email.endsWith('@example.com');

  return (
    <footer
      id="kontak"
      data-nav-theme="dark"
      className="relative font-sans text-white"
      style={{ backgroundColor: '#1f1f1f', borderTop: '1px solid #3a3a3a' }}
    >
      <div className="mx-auto max-w-[1240px] px-4 pb-10 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div data-v2-footer-col className="max-w-[420px]">
            <Link
              href="/"
              className="inline-block rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f1f1f]"
            >
              <Image
                src="/brand/etm-logo-white.png"
                alt="ETM Indonesia"
                width={110}
                height={28}
                className="h-7 w-auto object-contain"
                unoptimized
              />
            </Link>
            <p className="mt-5 font-display text-[17px] font-medium leading-snug tracking-[-0.015em] text-[#f2f2ee]">{copy.tagline}</p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#9A9A94]">{copy.about}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-[10px] bg-white px-4 text-[13.5px] font-semibold text-[#111111] transition-colors duration-200 hover:bg-[#E4E4E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f1f1f]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              {copy.whatsappCta}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            <div data-v2-footer-col>
              <h2 className="text-[13px] font-semibold text-[#f2f2ee]">{copy.products}</h2>
              <ul className="mt-4 space-y-3 text-[14px]">
                <li>
                  <Link href="/coad-v1" className={linkClass}>
                    COAD V1
                  </Link>
                </li>
                <li>
                  <Link href="/coad-v2" className={linkClass}>
                    COAD V2
                  </Link>
                </li>
                <li>
                  <Link href="/coad-v2#tampilan" className={linkClass}>
                    {copy.tryV2}
                  </Link>
                </li>
              </ul>
            </div>

            <div data-v2-footer-col>
              <h2 className="text-[13px] font-semibold text-[#f2f2ee]">{copy.company}</h2>
              <ul className="mt-4 space-y-3 text-[14px]">
                {copy.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div data-v2-footer-col className="col-span-2 sm:col-span-1">
              <h2 className="text-[13px] font-semibold text-[#f2f2ee]">{copy.contact}</h2>
              <ul className="mt-4 space-y-3 text-[14px]">
                <li>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} whitespace-nowrap`}>
                    {siteConfig.contact.whatsappDisplay}
                  </a>
                  <span className="mt-0.5 block text-[12.5px] text-[#8A8A84]">WhatsApp</span>
                </li>
                {hasRealEmail && (
                  <li>
                    <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
                      {email}
                    </a>
                  </li>
                )}
                <li className="text-[#9A9A94]">{copy.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div
          data-v2-footer-bottom
          className="mt-14 flex flex-col gap-2 border-t border-[#3a3a3a] pt-6 text-[12.5px] text-[#8A8A84] sm:flex-row sm:items-center sm:justify-between"
        >
          <p>
            &copy; {new Date().getFullYear()} PT ETM Indonesia. {copy.rights}
          </p>
          <p>ETM = Easy to Manage</p>
        </div>
      </div>

      {/* Signature wordmark, kept from the original footer. Decorative only. */}
      <div
        className="pointer-events-none relative flex w-full select-none justify-center overflow-hidden"
        style={{ height: 'clamp(6rem, 14vw, 12rem)' }}
        aria-hidden="true"
      >
        <div data-v2-footer-wordmark className="relative h-full w-full">
          <p
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[32%] select-none whitespace-nowrap font-serif italic"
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
      </div>
    </footer>
  );
}
