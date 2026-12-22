'use client';

import Link from 'next/link';
import { useLanding } from '../LandingContext';

// The four strengths and their one-line claims come from PROJECT.md ("Keunggulan").
// Each "In COAD" line is evidence taken from the COAD V1 FAQ and the COAD V2 docs, so no claim stands alone.
const COPY = {
  id: {
    title: 'Empat hal yang kami jaga di setiap sistem ETM',
    intro: 'Setiap poin di bawah punya contohnya di COAD, jadi Anda bisa menilainya sendiri.',
    evidenceLabel: 'Di COAD',
    items: [
      {
        name: 'Mudah digunakan',
        claim: 'Intuitif dan ramah pengguna untuk operasional harian.',
        evidence:
          'Menu COAD V2 mengikuti urutan kerja meja depan: Check-in, Membership, Kasir, lalu Laporan. Check-in cukup dengan scan QR, atau ketik nama atau kode member.',
        link: { label: 'Coba tampilannya', href: '/coad-v2#tampilan' },
      },
      {
        name: 'Operasional efisien',
        claim: 'Merampingkan dan mengotomatiskan proses utama bisnis.',
        evidence:
          'Di COAD V2, kwitansi, kartu QR, struk, dan pengingat perpanjangan terkirim otomatis dari nomor WhatsApp gym. Di kedua versi, stok produk berkurang sendiri setiap ada penjualan di kasir.',
      },
      {
        name: 'Skalabel dan fleksibel',
        claim: 'Menyesuaikan ukuran dan kebutuhan bisnis.',
        evidence:
          'Paket bisa harian, bulanan, couple, pelajar, promo, atau kunci harga. Scanner QR dan printer struk thermal didukung, turnstile gate bisa ditambahkan di COAD V2, dan fitur khusus bisa didiskusikan dengan tim ETM.',
      },
      {
        name: 'Andal dan aman',
        claim: 'Praktik terbaik untuk menjaga data bisnis tetap aman dan stabil.',
        evidence:
          'COAD V2 diuji dengan 1.000 member dan 10.000 catatan presensi sampai 100 pengguna bersamaan, tanpa satu pun error server. Percobaan login dibatasi, dan setiap perubahan data tercatat di Riwayat Aktivitas.',
      },
    ],
  },
  en: {
    title: 'Four things we keep in every ETM system',
    intro: 'Every point below has a working example in COAD, so you can judge it yourself.',
    evidenceLabel: 'In COAD',
    items: [
      {
        name: 'Easy to use',
        claim: 'Intuitive and user-friendly for daily operations.',
        evidence:
          'The COAD V2 menu follows the front-desk workflow: Check-in, Membership, Cashier, then Reports. Checking in takes a QR scan, or typing a member name or code.',
        link: { label: 'Try the screens', href: '/coad-v2#tampilan' },
      },
      {
        name: 'Efficient operations',
        claim: 'Streamlines and automates the core business processes.',
        evidence:
          'In COAD V2, receipts, QR cards, sales slips, and renewal reminders go out automatically from the gym’s own WhatsApp number. In both versions, product stock goes down by itself with every cashier sale.',
      },
      {
        name: 'Scalable and flexible',
        claim: 'Adapts to the size and needs of the business.',
        evidence:
          'Packages can be daily, monthly, couple, student, promo, or price-locked. QR scanners and thermal receipt printers are supported, turnstile gates can be added in COAD V2, and custom features can be discussed with the ETM team.',
      },
      {
        name: 'Reliable and secure',
        claim: 'Best practices keep business data safe and stable.',
        evidence:
          'COAD V2 was tested with 1,000 members and 10,000 attendance records at up to 100 simultaneous users, without a single server error. Login attempts are rate-limited, and every data change is logged in the Activity Log.',
      },
    ],
  },
};

export default function EtmStrengths() {
  const { lang } = useLanding();
  const copy = COPY[lang];

  return (
    <section
      id="keunggulan"
      data-nav-theme="light"
      className="w-full scroll-mt-16 border-t border-[#ECEDF0] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#16181D] text-balance sm:text-[38px]">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-[#525866] sm:text-[16px]">{copy.intro}</p>
        </div>

        <ul className="border-t border-[#E5E7EB]">
          {copy.items.map((item) => (
            <li key={item.name} className="grid grid-cols-1 gap-3 border-b border-[#E5E7EB] py-7 sm:grid-cols-[200px_1fr] sm:gap-8 sm:py-8">
              <div>
                <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[#16181D] sm:text-[20px]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#525866]">{item.claim}</p>
              </div>
              <div className="rounded-[14px] bg-[#F6F7F9] px-4 py-3.5 sm:px-5 sm:py-4">
                <p className="text-[12px] font-semibold text-[#6B7280]">{copy.evidenceLabel}</p>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-[#2B2F38]">{item.evidence}</p>
                {'link' in item && item.link && (
                  <Link
                    href={item.link.href}
                    className="mt-2.5 inline-flex items-center gap-1 rounded-[6px] text-[13.5px] font-semibold text-[#16181D] underline decoration-[#C9CDD4] underline-offset-4 hover:decoration-[#16181D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16181D] focus-visible:ring-offset-2"
                  >
                    {item.link.label}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
