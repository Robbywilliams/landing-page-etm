'use client';

import React from 'react';

interface AudienceCategory {
  title: string;
  description: string;
}

const categories: AudienceCategory[] = [
  {
    title: 'Commercial Gym & Fitness Center',
    description:
      'Kelola ratusan hingga ribuan member gym dengan sistem check-in QR code/Face ID, tracking kehadiran, dan auto-renewal membership.',
  },
  {
    title: 'Studio Yoga & Pilates',
    description:
      'Manajemen kuota kelas, alokasi instruktur, check-in otomatis, dan reminder jadwal kelas via WhatsApp.',
  },
  {
    title: 'Boutique Fitness & PT Studio',
    description:
      'Paket sesi latihan privat dengan Personal Trainer, komisi coach, dan evaluasi riwayat kunjungan member.',
  },
  {
    title: 'CrossFit & Martial Arts Camp',
    description:
      'Paket latihan intensif (Muay Thai, Boxing, MMA), absensi sesi kelas, dan pass fleksibel tanpa pencatatan manual.',
  },
  {
    title: 'Sports Club & Gelanggang Olahraga',
    description:
      'Fasilitas kolam renang, lapangan badminton/futsal, dan tiket pass kunjungan harian yang tercatat rapi di kasir POS.',
  },
  {
    title: 'Pusat Kebugaran Multi-Cabang',
    description:
      'Sinkronisasi data keanggotaan lintas cabang secara real-time dalam satu dasbor terpusat Easy to Manage dari ETM.',
  },
];

export default function WhoIsItFor() {
  return (
    <section
      id="solusi"
      className="relative overflow-hidden font-sans"
      style={{
        backgroundColor: '#5900BA',
        paddingTop: '320px',
        paddingBottom: '6rem',
      }}
    >
      {/* Full-bleed line CSS helper matching Memverr */}
      <style>{`
        .coad-wit-full-line {
          width: 100vw;
          margin-left: calc(50% - 50vw);
          height: 1px;
          background-color: rgba(255, 255, 255, 0.16);
        }
      `}</style>

      {/* Stepped Background Transition (Dark #111111 to Violet #5900BA in 3 distinct horizontal bands) */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 pointer-events-none"
        style={{
          height: '240px',
          background: `linear-gradient(to bottom,
            #2D0A54 0%,
            #2D0A54 33.33%,
            #3F067D 33.33%,
            #3F067D 66.67%,
            #490395 66.67%,
            #490395 100%)`,
        }}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-serif font-normal text-white leading-[1.18] tracking-[-0.02em]">
            Siapa yang Cocok Pakai COAD?
          </h2>
          <p className="max-w-sm text-xs sm:text-sm lg:text-[15px] leading-relaxed text-white/70 md:text-right font-sans">
            Dari gym independen, studio privat, hingga fitness center multi-cabang, COAD dari ETM dirancang agar operasional kebugaran Anda Easy to Manage.
          </p>
        </div>

        {/* 2-Column Grid Container */}
        <div className="relative">
          {/* Center Vertical Divider (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-y-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{ width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.16)' }}
          />

          {/* Top Full-Bleed Line */}
          <div className="coad-wit-full-line" aria-hidden="true" />

          {/* Row 1: Commercial Gym vs Studio Yoga */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-14">
              <div>
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-6 py-7 sm:py-10">
                  <h3 className="lg:w-[45%] shrink-0 text-[20px] sm:text-[24px] font-medium leading-snug text-white">
                    {categories[0].title}
                  </h3>
                  <p className="flex-1 text-sm sm:text-[15px] leading-relaxed text-white/75">
                    {categories[0].description}
                  </p>
                </div>
              </div>

              <div>
                <div className="sm:hidden coad-wit-full-line" aria-hidden="true" />
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-6 py-7 sm:py-10">
                  <h3 className="lg:w-[45%] shrink-0 text-[20px] sm:text-[24px] font-medium leading-snug text-white">
                    {categories[1].title}
                  </h3>
                  <p className="flex-1 text-sm sm:text-[15px] leading-relaxed text-white/75">
                    {categories[1].description}
                  </p>
                </div>
              </div>
            </div>
            <div className="coad-wit-full-line" aria-hidden="true" />
          </div>

          {/* Row 2: Boutique Fitness & PT Studio vs CrossFit & Martial Arts Camp */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-14">
              <div>
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-6 py-7 sm:py-10">
                  <h3 className="lg:w-[45%] shrink-0 text-[20px] sm:text-[24px] font-medium leading-snug text-white">
                    {categories[2].title}
                  </h3>
                  <p className="flex-1 text-sm sm:text-[15px] leading-relaxed text-white/75">
                    {categories[2].description}
                  </p>
                </div>
              </div>

              <div>
                <div className="sm:hidden coad-wit-full-line" aria-hidden="true" />
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-6 py-7 sm:py-10">
                  <h3 className="lg:w-[45%] shrink-0 text-[20px] sm:text-[24px] font-medium leading-snug text-white">
                    {categories[3].title}
                  </h3>
                  <p className="flex-1 text-sm sm:text-[15px] leading-relaxed text-white/75">
                    {categories[3].description}
                  </p>
                </div>
              </div>
            </div>
            <div className="coad-wit-full-line" aria-hidden="true" />
          </div>

          {/* Row 3: Sports Club & Gelanggang Olahraga vs Pusat Kebugaran Multi-Cabang */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-14">
              <div>
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-6 py-7 sm:py-10">
                  <h3 className="lg:w-[45%] shrink-0 text-[20px] sm:text-[24px] font-medium leading-snug text-white">
                    {categories[4].title}
                  </h3>
                  <p className="flex-1 text-sm sm:text-[15px] leading-relaxed text-white/75">
                    {categories[4].description}
                  </p>
                </div>
              </div>

              <div>
                <div className="sm:hidden coad-wit-full-line" aria-hidden="true" />
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-6 py-7 sm:py-10">
                  <h3 className="lg:w-[45%] shrink-0 text-[20px] sm:text-[24px] font-medium leading-snug text-white">
                    {categories[5].title}
                  </h3>
                  <p className="flex-1 text-sm sm:text-[15px] leading-relaxed text-white/75">
                    {categories[5].description}
                  </p>
                </div>
              </div>
            </div>
            <div className="coad-wit-full-line" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
