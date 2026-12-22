'use client';

import { useLanding } from '../LandingContext';

// Module list and descriptions follow the COAD V2 README and feature draft (section 1).
const COPY = {
  id: {
    title: 'Modul COAD V2',
    intro: 'Tujuh modul yang saling terhubung. Data member, transaksi, dan presensi tidak perlu dicatat dua kali.',
    addOn: 'Add-on',
    faceLink: 'Lihat cara kerjanya',
    modules: [
      {
        name: 'Member dan Membership',
        body: 'Pendaftaran member, paket membership, perpanjangan, kartu QR, dan riwayat pembayaran. Paket bisa reguler, couple, pelajar, visit harian, promo berkuota, bonus hari, atau kunci harga.',
      },
      {
        name: 'Check-in',
        body: 'Presensi lewat scan QR, kode member, nama, atau nomor HP. Jeda check-in mencegah presensi ganda, dan check-in baru langsung muncul di layar lain tanpa perlu muat ulang.',
      },
      {
        name: 'Personal Trainer dan Kelas',
        body: 'Data coach, paket add-on berisi kuota sesi, jadwal sesi, dan komisi coach. PT in-house dan PT freelance punya skema komisi masing-masing.',
      },
      {
        name: 'Kasir POS dan Stok',
        body: 'Penjualan produk dengan struk thermal 72 mm. Stok berkurang otomatis, bisa disesuaikan, dan dicocokkan dengan stok fisik lewat opname.',
      },
      {
        name: 'Laporan',
        body: 'Laporan transaksi dan presensi per periode, siap diekspor ke Excel.',
      },
      {
        name: 'WhatsApp',
        body: 'Kwitansi, kartu QR, struk, dan pengingat perpanjangan terkirim dari nomor WhatsApp gym Anda.',
      },
      {
        name: 'Face ID dan Gate',
        body: 'Check-in dengan wajah atau kartu QR, dan palang pintu terbuka otomatis bila aturan check-in terpenuhi.',
        addOn: true,
      },
    ],
  },
  en: {
    title: 'COAD V2 modules',
    intro: 'Seven connected modules. Member, transaction, and attendance data never has to be entered twice.',
    addOn: 'Add-on',
    faceLink: 'See how it works',
    modules: [
      {
        name: 'Members and Membership',
        body: 'Member registration, membership packages, renewals, QR cards, and payment history. Packages can be regular, couple, student, daily visit, limited-quota promo, bonus days, or price lock.',
      },
      {
        name: 'Check-in',
        body: 'Attendance by QR scan, member code, name, or phone number. A check-in cooldown prevents double entries, and new check-ins show up on other screens right away without a reload.',
      },
      {
        name: 'Personal Trainers and Classes',
        body: 'Coach records, add-on packages with session quotas, session schedules, and coach commissions. In-house and freelance PTs each have their own commission scheme.',
      },
      {
        name: 'POS Cashier and Stock',
        body: 'Product sales with 72 mm thermal receipts. Stock goes down automatically, can be adjusted, and is matched against physical counts through stock taking.',
      },
      {
        name: 'Reports',
        body: 'Transaction and attendance reports by period, ready to export to Excel.',
      },
      {
        name: 'WhatsApp',
        body: 'Receipts, QR cards, sales slips, and renewal reminders go out from your gym’s WhatsApp number.',
      },
      {
        name: 'Face ID and Gate',
        body: 'Check-in by face or QR card, with the turnstile opening automatically when the check-in rules are met.',
        addOn: true,
      },
    ],
  },
} as const;

export default function CoadV2Modules() {
  const { lang } = useLanding();
  const copy = COPY[lang];

  return (
    <section id="modul" data-nav-theme="light" className="w-full bg-white text-[#18181B] py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="font-display font-semibold text-[26px] sm:text-[34px] leading-[1.15] tracking-[-0.025em]">{copy.title}</h2>
          <p className="max-w-[420px] text-[14px] sm:text-[15px] leading-relaxed text-[#52525B] md:text-right">{copy.intro}</p>
        </div>

        <ul className="border-t border-[#E4E4E7]">
          {copy.modules.map((module) => (
            <li
              key={module.name}
              className="grid grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] gap-2 md:gap-10 border-b border-[#E4E4E7] py-6 sm:py-7"
            >
              <h3 className="flex flex-wrap items-center gap-2 text-[17px] sm:text-[19px] font-medium leading-snug">
                {module.name}
                {'addOn' in module && module.addOn && (
                  <span className="rounded-[5px] bg-[#FFF7ED] px-1.5 py-0.5 text-[11.5px] font-semibold text-[#C2410C]">{copy.addOn}</span>
                )}
              </h3>
              <div className="text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#3F3F46]">
                <p>{module.body}</p>
                {'addOn' in module && module.addOn && (
                  <a
                    href="#face-id"
                    className="mt-2 inline-block text-[14px] font-medium text-[#C2410C] underline underline-offset-4 decoration-[#C2410C]/40 hover:decoration-[#C2410C] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
                  >
                    {copy.faceLink}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
