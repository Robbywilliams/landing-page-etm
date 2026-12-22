'use client';

import { useLanding } from '../LandingContext';
import { etmWhatsappUrl } from './whatsapp';

// The steps follow what the site already promises elsewhere: a WhatsApp consultation, a live demo,
// and a feature walkthrough with device setup (COAD V1 FAQ). Nothing here adds a new promise.
const COPY = {
  id: {
    title: 'Mulai pakai COAD',
    intro: 'Dari chat pertama sampai sistem dipakai di meja depan, tim ETM yang mendampingi.',
    steps: [
      {
        name: 'Ceritakan kebutuhan gym Anda',
        body: 'Chat tim ETM lewat WhatsApp. Ceritakan cara check-in dan pembayaran di gym Anda sekarang, serta perangkat yang sudah ada.',
      },
      {
        name: 'Lihat demo, lalu pilih versinya',
        body: 'Tim ETM menunjukkan alur check-in member, kasir POS, dan laporan, lalu membantu memilih COAD V1 atau COAD V2.',
      },
      {
        name: 'Mulai dengan pendampingan',
        body: 'Tim ETM mendampingi sesi pengenalan fitur. Scanner QR dan printer struk bisa langsung dipakai, dan gate bisa ditambahkan di COAD V2.',
      },
    ],
    cta: 'Chat tim ETM',
    ctaNote: 'Lewat WhatsApp, langsung ke tim ETM.',
    whatsappMessage: 'Halo ETM Indonesia, saya ingin melihat demo COAD untuk gym saya.',
  },
  en: {
    title: 'Getting started with COAD',
    intro: 'From the first chat to the system running at your front desk, the ETM team is with you.',
    steps: [
      {
        name: 'Tell us about your gym',
        body: 'Chat with the ETM team on WhatsApp. Share how check-ins and payments work at your gym today, and which devices you already have.',
      },
      {
        name: 'See a demo, then pick a version',
        body: 'The ETM team walks you through member check-in, the POS cashier, and reports, then helps you choose COAD V1 or COAD V2.',
      },
      {
        name: 'Start with guidance',
        body: 'The ETM team runs a feature walkthrough with you. QR scanners and receipt printers work right away, and gates can be added in COAD V2.',
      },
    ],
    cta: 'Chat with ETM',
    ctaNote: 'On WhatsApp, straight to the ETM team.',
    whatsappMessage: 'Hello ETM Indonesia, I would like to see a COAD demo for my gym.',
  },
};

export default function EtmGetStarted() {
  const { lang } = useLanding();
  const copy = COPY[lang];

  return (
    <section id="mulai" data-nav-theme="light" className="w-full scroll-mt-16 bg-[#F4F5F7] py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#16181D] sm:text-[38px]">
              {copy.title}
            </h2>
            <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-[#525866] sm:text-[16px]">{copy.intro}</p>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <a
              href={etmWhatsappUrl(copy.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#16181D] px-5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-black active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16181D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F5F7]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.25.69-1.44 1.32-1.98 1.37-.5.05-1.13.07-1.83-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.8-4.18-4.95-4.38-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.57-.36.77-.36h.55c.18 0 .42-.07.65.5.25.59.84 2.03.91 2.18.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.21 1.58 1.96 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.69-.18 1.38Z" />
              </svg>
              {copy.cta}
            </a>
            <p className="text-[12.5px] text-[#6B7280]">{copy.ctaNote}</p>
          </div>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
          {copy.steps.map((step, i) => (
            <li key={step.name} className="relative rounded-[18px] border border-[#E3E5E9] bg-white p-6 sm:p-7">
              <span className="font-display text-[13px] font-semibold text-[#6B7280]">
                {lang === 'id' ? 'Langkah' : 'Step'} {i + 1}
              </span>
              <h3 className="mt-3 font-display text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[#16181D] sm:text-[20px]">
                {step.name}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#525866]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
