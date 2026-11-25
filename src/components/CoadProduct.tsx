import Image from 'next/image';
import { contentId } from '@/content/id';

export default function CoadProduct() {
  const { coad } = contentId;

  return (
    <section id="produk" className="py-24 md:py-32 bg-[#0F0D15] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Attio-style dark product showcase card */}
        <div className="rounded-card-lg bg-gradient-to-b from-[#160F38] to-[#100A2C] border border-[#2E2658] text-white p-8 sm:p-12 lg:p-16 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] relative overflow-hidden">
          {/* Subtle Ambient purple light in card background */}
          <div
            className="absolute -top-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-brand/20 blur-[100px] pointer-events-none rounded-full"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
            {/* Left Column: Info & Features (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              {/* Product Status Badge & Logo */}
              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <Image
                  src="/brand/coad-logo-white.png"
                  alt="Logo COAD"
                  width={110}
                  height={32}
                  className="h-8 w-auto object-contain"
                  unoptimized
                />
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#251D52] text-brand-2 border border-brand-2/30">
                  {coad.badge}
                </span>
              </div>

              {/* Title */}
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
                {coad.title}
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
                {coad.description}
              </p>

              {/* 3 Key Points (Folk / Attio checklist style) */}
              <div className="space-y-4 mb-8">
                {coad.features.map((feature) => (
                  <div key={feature.title} className="flex items-start gap-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="w-5 h-5 rounded-full bg-brand/25 text-brand-2 flex items-center justify-center mt-0.5 shrink-0" aria-hidden="true">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        {feature.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mt-0.5">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA button */}
              <div>
                <a
                  href={coad.cta.href}
                  className="inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-brand hover:bg-brand-dark active:scale-[0.98] rounded-button transition-all shadow-[0_0_20px_rgba(108,63,245,0.4)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-2 min-h-[44px]"
                >
                  {coad.cta.label}
                </a>
              </div>
            </div>

            {/* Right Column: COAD App Icon Showcase (5 cols) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#1F174A] to-[#120B2F] border border-[#2E2658] shadow-2xl text-center max-w-xs sm:max-w-sm w-full">
                {/* App icon container with elevated border */}
                <div className="mx-auto w-32 h-32 sm:w-40 sm:h-40 relative rounded-2xl overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/20 mb-5 p-1 bg-white">
                  <Image
                    src="/brand/coad-app-icon.png"
                    alt="Ikon Aplikasi COAD Gym Management"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover rounded-xl"
                    unoptimized
                  />
                </div>
                <h3 className="font-heading text-lg font-bold text-white tracking-tight">
                  COAD Gym System
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Aplikasi Berbasis Web & Mobile untuk Pengelola Gym
                </p>
                <div className="mt-4 pt-4 border-t border-[#2E2658]/80 flex items-center justify-center gap-2 text-[11px] text-[#9A7CFF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9A7CFF]" aria-hidden="true" />
                  <span className="font-medium">Solusi Terverifikasi ETM Indonesia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
