'use client';

import React from 'react';
import { useLanding } from './LandingContext';

interface AudienceCategory {
  title: string;
  description: string;
}

const categoriesId: AudienceCategory[] = [
  {
    title: 'Commercial Gym & Fitness Center',
    description:
      'Kelola ratusan hingga ribuan member gym dengan check-in QR code, tracking kehadiran, dan pipeline perpanjangan membership.',
  },
  {
    title: 'Studio Yoga & Pilates',
    description:
      'Paket sesi kelas, jadwal instruktur, checklist kehadiran sesi, dan pengingat jadwal lewat tombol WhatsApp.',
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

const categoriesEn: AudienceCategory[] = [
  {
    title: 'Commercial Gyms & Fitness Centers',
    description:
      'Manage hundreds or thousands of members with QR code check-ins, attendance tracking, and a renewal pipeline.',
  },
  {
    title: 'Yoga & Pilates Studios',
    description:
      'Class session packages, instructor schedules, session attendance checklists, and schedule reminders through a WhatsApp button.',
  },
  {
    title: 'Boutique Fitness & PT Studios',
    description:
      'Private personal training packages, automated coach commissions, and member visit history evaluations.',
  },
  {
    title: 'CrossFit & Martial Arts Camps',
    description:
      'Intensive training programs (Muay Thai, Boxing, MMA), session attendance, and flexible passes without manual paperwork.',
  },
  {
    title: 'Sports Clubs & Recreational Centers',
    description:
      'Swimming pools, courts, and single-day visitor passes tracked cleanly through the integrated POS counter.',
  },
  {
    title: 'Multi-Branch Fitness Chains',
    description:
      'Real-time cross-branch membership synchronization in one centralized, Easy to Manage dashboard by ETM.',
  },
];

export default function WhoIsItFor() {
  const { lang } = useLanding();
  const categories = lang === 'en' ? categoriesEn : categoriesId;

  return (
    <section
      id="solusi"
      data-nav-theme="dark"
      className="relative overflow-hidden font-sans"
      style={{
        backgroundColor: '#5900BA',
        paddingTop: '320px',
        paddingBottom: '6rem',
      }}
    >
      <style>{`
        .coad-wit-full-line {
          width: 100vw;
          margin-left: calc(50% - 50vw);
          height: 1px;
          background-color: rgba(255, 255, 255, 0.16);
        }
      `}</style>

      {/* Stepped Background Transition */}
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
          <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] font-display font-semibold text-white leading-[1.2] tracking-[-0.025em]">
            {lang === 'en' ? 'Who is COAD Built For?' : 'Siapa yang Cocok Pakai COAD?'}
          </h2>
          <p className="max-w-sm text-xs sm:text-sm lg:text-[15px] leading-relaxed text-white/70 md:text-right font-sans">
            {lang === 'en'
              ? 'From independent gyms and private studios to multi-location fitness chains, COAD by ETM keeps your operations Easy to Manage.'
              : 'Dari gym independen, studio privat, hingga fitness center multi-cabang, COAD dari ETM dirancang agar operasional kebugaran Anda Easy to Manage.'}
          </p>
        </div>

        {/* 2-Column Grid Container */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-y-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{ width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.16)' }}
          />

          <div className="coad-wit-full-line" aria-hidden="true" />

          {/* Row 1 */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-14">
              <div>
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-6 py-7 sm:py-10">
                  <h3 className="lg:w-[45%] shrink-0 text-[17px] sm:text-[19px] font-medium leading-snug text-white">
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
                  <h3 className="lg:w-[45%] shrink-0 text-[17px] sm:text-[19px] font-medium leading-snug text-white">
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

          {/* Row 2 */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-14">
              <div>
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-6 py-7 sm:py-10">
                  <h3 className="lg:w-[45%] shrink-0 text-[17px] sm:text-[19px] font-medium leading-snug text-white">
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
                  <h3 className="lg:w-[45%] shrink-0 text-[17px] sm:text-[19px] font-medium leading-snug text-white">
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

          {/* Row 3 */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-14">
              <div>
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-6 py-7 sm:py-10">
                  <h3 className="lg:w-[45%] shrink-0 text-[17px] sm:text-[19px] font-medium leading-snug text-white">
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
                  <h3 className="lg:w-[45%] shrink-0 text-[17px] sm:text-[19px] font-medium leading-snug text-white">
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
