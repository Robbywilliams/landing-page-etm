'use client';

import Link from 'next/link';
import { useLanding } from '../LandingContext';
import { etmWhatsappUrl } from './whatsapp';

// Answers reuse facts already published on this site (COAD V1 FAQ, the COAD V2 page) and PROJECT.md.
const COPY = {
  id: {
    title: 'Pertanyaan yang sering ditanyakan',
    intro: 'Belum menemukan jawabannya?',
    ask: 'Tanya tim ETM',
    whatsappMessage: 'Halo ETM Indonesia, saya punya pertanyaan tentang COAD.',
    items: [
      {
        q: 'Apa bedanya COAD V1 dan COAD V2?',
        a: 'Keduanya mengelola member, paket, check-in QR, personal trainer, kasir, stok, dan laporan. Bedanya, COAD V2 mengirim WhatsApp otomatis dari nomor gym, punya add-on turnstile gate dan Face ID, dan berjalan di mesin baru yang lebih cepat. Di COAD V1, WhatsApp dikirim manual lewat tombol dengan pesan yang sudah terisi, dan belum ada integrasi gate. Untuk gym yang baru mulai, kami menyarankan COAD V2.',
      },
      {
        q: 'Apakah saya bisa melihat demo dulu?',
        a: 'Bisa. Tim ETM bisa menunjukkan alur check-in member, kasir POS, dan laporan sebelum Anda memutuskan, lalu mendampingi sesi pengenalan fitur. Tampilan COAD V2 juga bisa Anda coba sendiri di halaman COAD V2.',
        link: { label: 'Coba tampilan COAD V2', href: '/coad-v2#tampilan' },
      },
      {
        q: 'Perangkat apa saja yang bisa dihubungkan?',
        a: 'Di kedua versi: scanner barcode atau QR dan printer struk thermal 72 mm. Turnstile gate dan terminal Face ID hanya tersedia sebagai add-on COAD V2. Jenis terminalnya bisa ditanyakan langsung ke tim ETM.',
      },
      {
        q: 'Apakah COAD V2 tetap cepat saat gym sedang ramai?',
        a: 'Ya. COAD V2 diuji dengan data 1.000 member, 10.000 catatan presensi, dan 1.500 transaksi kasir, lalu dibebani sampai 100 pengguna bersamaan. 95% permintaan selesai di bawah 41 milidetik, dan dari 82.678 permintaan uji tidak ada satu pun error server.',
      },
      {
        q: 'Bisakah saya meminta fitur atau integrasi khusus?',
        a: 'Bisa. ETM adalah tim yang mengembangkan COAD secara langsung, jadi kebutuhan fitur atau integrasi perangkat khusus bisa Anda konsultasikan dengan kami.',
      },
      {
        q: 'Apakah ETM hanya membuat sistem untuk gym?',
        a: 'Saat ini sistem ETM yang tersedia adalah COAD, untuk gym dan bisnis kebugaran. Sistem untuk sektor bisnis dan organisasi lain akan menyusul.',
      },
    ],
  },
  en: {
    title: 'Frequently asked questions',
    intro: 'Still have a question?',
    ask: 'Ask the ETM team',
    whatsappMessage: 'Hello ETM Indonesia, I have a question about COAD.',
    items: [
      {
        q: 'What is the difference between COAD V1 and COAD V2?',
        a: 'Both manage members, packages, QR check-in, personal trainers, the cashier, stock, and reports. The difference: COAD V2 sends WhatsApp messages automatically from the gym’s number, has a turnstile gate and Face ID add-on, and runs on a faster new engine. In COAD V1, WhatsApp messages are sent by hand through a button with the text already filled in, and there is no gate integration. For gyms starting out, we recommend COAD V2.',
      },
      {
        q: 'Can I see a demo first?',
        a: 'Yes. The ETM team can walk you through member check-in, the POS cashier, and reports before you decide, then run a feature walkthrough with you. You can also try the COAD V2 screens yourself on the COAD V2 page.',
        link: { label: 'Try the COAD V2 screens', href: '/coad-v2#tampilan' },
      },
      {
        q: 'Which devices can be connected?',
        a: 'In both versions: barcode or QR scanners and 72 mm thermal receipt printers. Turnstile gates and Face ID terminals are only available as a COAD V2 add-on. Ask the ETM team which terminals work with it.',
      },
      {
        q: 'Does COAD V2 stay fast when the gym is busy?',
        a: 'Yes. COAD V2 was tested with 1,000 members, 10,000 attendance records, and 1,500 cashier transactions, then loaded with up to 100 simultaneous users. 95% of requests finished in under 41 milliseconds, and across 82,678 test requests there was not a single server error.',
      },
      {
        q: 'Can I request custom features or integrations?',
        a: 'Yes. ETM is the team that builds COAD directly, so you can consult us about custom features or device integrations.',
      },
      {
        q: 'Does ETM only build systems for gyms?',
        a: 'Right now the available ETM system is COAD, for gyms and fitness businesses. Systems for other business sectors and organizations will follow.',
      },
    ],
  },
};

export default function EtmFaq() {
  const { lang } = useLanding();
  const copy = COPY[lang];

  return (
    <section id="faq" data-nav-theme="light" className="w-full scroll-mt-16 bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#16181D] text-balance sm:text-[38px]">
            {copy.title}
          </h2>
          <p className="mt-4 text-[15px] text-[#525866]">
            {copy.intro}{' '}
            <a
              href={etmWhatsappUrl(copy.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[4px] font-semibold text-[#16181D] underline decoration-[#C9CDD4] underline-offset-4 hover:decoration-[#16181D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16181D] focus-visible:ring-offset-2"
            >
              {copy.ask}
            </a>
          </p>
        </div>

        <div className="border-t border-[#E5E7EB]">
          {copy.items.map((item, i) => (
            <details key={item.q} className="group border-b border-[#E5E7EB]" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-[6px] py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16181D] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-[16.5px] font-semibold leading-snug tracking-[-0.015em] text-[#16181D] sm:text-[18px]">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] text-[#525866] transition-transform duration-200 group-open:rotate-45"
                >
                  <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div className="pb-6 pr-10">
                <p className="text-[15px] leading-[1.65] text-[#3F4350]">{item.a}</p>
                {'link' in item && item.link && (
                  <Link
                    href={item.link.href}
                    className="mt-3 inline-flex rounded-[4px] text-[14px] font-semibold text-[#16181D] underline decoration-[#C9CDD4] underline-offset-4 hover:decoration-[#16181D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16181D] focus-visible:ring-offset-2"
                  >
                    {item.link.label}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
