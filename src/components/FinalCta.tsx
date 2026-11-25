import Image from 'next/image';
import { contentId } from '@/content/id';
import { siteConfig } from '@/config/site';

export default function FinalCta() {
  const { finalCta } = contentId;
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage
  )}`;
  const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=Konsultasi Sistem Manajemen ETM`;

  return (
    <section id="kontak" className="py-24 md:py-36 bg-gradient-to-b from-[#150F33] via-[#110B2B] to-[#0E0924] text-white relative overflow-hidden text-center w-full">
      {/* Raycast-style purple glow background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[560px] h-[300px] bg-brand/20 blur-[120px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Official ETM Symbol */}
        <div className="flex items-center justify-center mb-6 sm:mb-8">
          <Image
            src="/brand/etm-symbol-white.png"
            alt="Simbol ETM Indonesia"
            width={56}
            height={38}
            className="h-9 sm:h-11 w-auto object-contain drop-shadow-[0_0_20px_rgba(108,63,245,0.4)]"
            unoptimized
          />
        </div>

        {/* Headline */}
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white max-w-2xl mx-auto leading-tight mb-6">
          {finalCta.headline}
        </h2>

        {/* Target description paragraph */}
        <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
          {finalCta.paragraph}
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-bold text-white bg-brand hover:bg-brand-dark active:scale-[0.98] rounded-button transition-all shadow-[0_0_25px_rgba(108,63,245,0.45)] hover:shadow-[0_0_35px_rgba(108,63,245,0.65)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-2 min-h-[48px]"
          >
            {finalCta.cta.label}
          </a>
          <a
            href={mailtoUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 text-sm sm:text-base font-semibold text-gray-200 bg-[#1D1548]/80 hover:bg-[#281D60] hover:text-white border border-[#2E2658] active:scale-[0.98] rounded-button transition-all focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-2 min-h-[48px]"
          >
            Kirim Email Langsung
          </a>
        </div>

        {/* Transparent Contact Details Cards (Attio / Folk style) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left pt-10 border-t border-[#2E2658]/70">
          {/* WhatsApp Card */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-[#170F35]/70 border border-[#2E2658] hover:border-brand-2/50 transition-all group shadow-sm"
          >
            <p className="text-xs text-gray-400 font-medium">WhatsApp Resmi</p>
            <p className="text-sm font-semibold text-white mt-1 group-hover:text-brand-2 transition-colors">
              {siteConfig.contact.whatsappDisplay}
            </p>
            <span className="text-[11px] text-[#9A7CFF] block mt-1 font-medium">Konsultasi respons cepat</span>
          </a>

          {/* Email Card */}
          <a
            href={mailtoUrl}
            className="p-4 rounded-xl bg-[#170F35]/70 border border-[#2E2658] hover:border-brand-2/50 transition-all group shadow-sm"
          >
            <p className="text-xs text-gray-400 font-medium">Email Korespondensi</p>
            <p className="text-sm font-semibold text-white mt-1 group-hover:text-brand-2 transition-colors truncate">
              {siteConfig.contact.email}
            </p>
            <span className="text-[11px] text-gray-400 block mt-1">Proposal & kerja sama</span>
          </a>

          {/* Office Location Card */}
          <div className="p-4 rounded-xl bg-[#170F35]/70 border border-[#2E2658] shadow-sm">
            <p className="text-xs text-gray-400 font-medium">Lokasi Kantor</p>
            <p className="text-sm font-semibold text-white mt-1">
              {siteConfig.contact.address.city}, {siteConfig.contact.address.province}
            </p>
            <span className="text-[11px] text-gray-400 block mt-1">{siteConfig.contact.address.country}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
