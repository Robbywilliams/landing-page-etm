'use client';

import { useLanding } from '../LandingContext';

// Company description, vision, and mission come from PROJECT.md; the vision and mission wording must not change.
const COPY = {
  id: {
    statementPrefix: 'ETM = ',
    statementAccent: 'Easy',
    statementSuffix: ' to Manage.',
    paragraphs: [
      'ETM Indonesia adalah perusahaan teknologi yang mengembangkan sistem manajemen terintegrasi agar bisnis dan organisasi berjalan lebih efisien, efektif, dan tidak rumit.',
      'Setiap sistem ETM dibuat untuk satu jenis operasional. COAD adalah sistem pertama kami, untuk gym dan bisnis kebugaran. Sistem berikutnya akan menyusul untuk sektor bisnis dan organisasi lain.',
    ],
    visionLabel: 'Visi',
    vision:
      'Menjadi mitra teknologi tepercaya yang membantu bisnis dan organisasi berjalan lancar lewat sistem yang mudah dikelola.',
    missionLabel: 'Misi',
    missions: [
      'Mengembangkan sistem manajemen yang praktis, ramah pengguna, dan andal.',
      'Menyederhanakan operasional bisnis lewat teknologi.',
      'Terus berinovasi berdasarkan kebutuhan nyata pengguna.',
    ],
  },
  en: {
    statementPrefix: 'ETM = ',
    statementAccent: 'Easy',
    statementSuffix: ' to Manage.',
    paragraphs: [
      'ETM Indonesia is a technology company that builds integrated management systems so businesses and organizations run more efficiently, effectively, and without complication.',
      'Each ETM system is built for one kind of operation. COAD is our first system, for gyms and fitness businesses. Systems for other business sectors and organizations will follow.',
    ],
    visionLabel: 'Vision',
    vision:
      'To be a trusted technology partner that helps businesses and organizations run smoothly through systems that are easy to manage.',
    missionLabel: 'Mission',
    missions: [
      'Build management systems that are practical, user-friendly, and reliable.',
      'Simplify business operations through technology.',
      'Keep innovating based on the real needs of users.',
    ],
  },
} as const;

export default function EtmAbout() {
  const { lang } = useLanding();
  const copy = COPY[lang];

  return (
    <section
      id="tentang"
      data-nav-theme="dark"
      className="w-full bg-[#111111] text-[#f2f2ee] py-20 sm:py-28 lg:py-36 scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20">
        <div>
          <h2 className="font-display font-semibold text-[44px] sm:text-[64px] lg:text-[84px] leading-[0.98] tracking-[-0.045em] text-balance">
            {copy.statementPrefix}
            <span className="text-[#66E279]">{copy.statementAccent}</span>
            {copy.statementSuffix}
          </h2>
          <div className="mt-8 space-y-4 max-w-[520px] text-[15px] sm:text-[16.5px] leading-[1.65] text-[#B4B4AE]">
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="lg:pt-4">
          <h3 className="text-[13px] font-semibold text-[#8A8A84]">{copy.visionLabel}</h3>
          <p className="mt-3 font-display font-medium text-[22px] sm:text-[26px] leading-[1.3] tracking-[-0.02em] text-[#f2f2ee] text-balance">
            {copy.vision}
          </p>

          <h3 className="mt-12 text-[13px] font-semibold text-[#8A8A84]">{copy.missionLabel}</h3>
          <ul className="mt-3 border-t border-white/[0.14]">
            {copy.missions.map((mission) => (
              <li
                key={mission}
                className="flex items-start gap-3 border-b border-white/[0.14] py-4 text-[15px] sm:text-[16px] leading-[1.5] text-[#DADAD4]"
              >
                <svg className="mt-[3px] h-4 w-4 shrink-0 text-[#66E279]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{mission}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
