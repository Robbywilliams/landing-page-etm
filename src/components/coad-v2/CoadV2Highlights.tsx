'use client';

import { useLanding } from '../LandingContext';

// Each situation maps to a documented COAD V2 behaviour (README, RECENT_FEATURES, feature draft section 2).
const COPY = {
  id: {
    title: 'Dibuat untuk kejadian sehari-hari di gym',
    situationLabel: 'Kejadian',
    responseLabel: 'Yang dilakukan COAD V2',
    rows: [
      {
        situation: 'Jam ramai, member datang bersamaan.',
        response: 'Check-in baru langsung muncul di layar meja depan dan dasbor pemilik tanpa perlu muat ulang.',
      },
      {
        situation: 'Masa aktif member hampir habis.',
        response:
          'Antrean Perpanjangan menampilkan member H-7 sampai yang baru habis dalam 30 hari terakhir. Tombol follow-up WhatsApp sudah berisi template pesan dan tanggal berakhirnya.',
      },
      {
        situation: 'Member lama tidak datang.',
        response: 'Daftar member tidak aktif dan dorman, dengan pesan ajakan aktif kembali dan tombol beli paket.',
      },
      {
        situation: 'Member perpanjang tepat waktu.',
        response: 'Paket dengan kunci harga mempertahankan tarif lama per bulan selama perpanjangan dilakukan sebelum masa aktif habis.',
      },
      {
        situation: 'Sesi login habis di tengah input.',
        response: 'Muncul pop-up login ulang tanpa menghapus isian form.',
      },
      {
        situation: 'Ada data yang berubah.',
        response: 'Semua perubahan data tercatat di Riwayat Aktivitas.',
      },
    ],
  },
  en: {
    title: 'Built for what happens at a gym every day',
    situationLabel: 'Situation',
    responseLabel: 'What COAD V2 does',
    rows: [
      {
        situation: 'Peak hour, members arrive at once.',
        response: 'New check-ins show up right away on the front desk screen and the owner’s dashboard without a reload.',
      },
      {
        situation: 'A membership is about to expire.',
        response:
          'The Renewal Queue lists members from seven days before expiry to those who expired in the last 30 days. The WhatsApp follow-up button comes pre-filled with a message template and the end date.',
      },
      {
        situation: 'A member stops showing up.',
        response: 'A list of inactive and dormant members, with a reactivation message and a buy-package button.',
      },
      {
        situation: 'A member renews on time.',
        response: 'Packages with a price lock keep the old monthly rate as long as the renewal happens before the membership ends.',
      },
      {
        situation: 'The login session ends mid-entry.',
        response: 'A re-login pop-up appears without clearing the form.',
      },
      {
        situation: 'Some data changes.',
        response: 'Every data change is recorded in the Activity Log.',
      },
    ],
  },
} as const;

export default function CoadV2Highlights() {
  const { lang } = useLanding();
  const copy = COPY[lang];

  return (
    <section id="sorotan" data-nav-theme="light" className="w-full bg-[#F7F7F8] text-[#18181B] py-20 sm:py-28 border-y border-[#ECECEF] scroll-mt-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-[640px] font-display font-semibold text-[26px] sm:text-[34px] leading-[1.15] tracking-[-0.025em] text-balance">
          {copy.title}
        </h2>

        <div className="mt-10 sm:mt-14 rounded-[16px] border border-[#E4E4E7] bg-white">
          <div className="hidden md:grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] gap-10 px-7 py-3.5 border-b border-[#E4E4E7] text-[12px] font-semibold text-[#52525B]">
            <p>{copy.situationLabel}</p>
            <p>{copy.responseLabel}</p>
          </div>
          <ul>
            {copy.rows.map((row) => (
              <li
                key={row.situation}
                className="grid grid-cols-1 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] gap-1.5 md:gap-10 px-5 sm:px-7 py-5 border-b border-[#E4E4E7] last:border-b-0"
              >
                <p className="text-[15px] sm:text-[16px] font-semibold leading-snug">{row.situation}</p>
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#3F3F46]">{row.response}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
