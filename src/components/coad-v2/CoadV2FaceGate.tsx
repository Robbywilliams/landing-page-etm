'use client';

import { useLanding } from '../LandingContext';

// Flow, rules, and device support come from the COAD V2 feature draft, chapter 9 (Face ID dan Gate).
const COPY = {
  id: {
    title: 'Face ID dan Gate',
    addOn: 'Add-on opsional',
    intro:
      'Tambahan di atas COAD V2: member masuk dengan wajah atau kartu QR, dan palang pintu terbuka bila aturan check-in terpenuhi.',
    flowLabel: 'Alur masuk',
    steps: [
      { title: 'Scan wajah atau QR', body: 'Member menghadap terminal atau menunjukkan kartu QR.' },
      { title: 'Validasi aturan', body: 'Status member, masa aktif, dan jeda check-in diperiksa.' },
      { title: 'Gate terbuka', body: 'Palang pintu terbuka dan presensi langsung tercatat.' },
      { title: 'Pop-up di meja depan', body: 'Kartu member tampil dengan sumbernya, misalnya “Wajah · Gate Masuk”.' },
    ],
    rulesLabel: 'Saat ada kendala',
    rules: [
      'Ditolak: pop-up merah menjelaskan alasannya, yaitu jeda check-in, member nonaktif, atau membership habis.',
      'Wajah tidak dikenali: member masuk dengan kartu QR, atau petugas membuka gate secara manual.',
      'Terminal keluar hanya membuka gate tanpa mencatat presensi.',
    ],
    devicesLabel: 'Perangkat',
    devices: 'Terminal Face ID yang terhubung ke gate. Gate agent dipasang di PC atau mini PC di jaringan lokal gym.',
  },
  en: {
    title: 'Face ID and Gate',
    addOn: 'Optional add-on',
    intro:
      'An extra on top of COAD V2: members enter with their face or a QR card, and the turnstile opens when the check-in rules are met.',
    flowLabel: 'Entry flow',
    steps: [
      { title: 'Face or QR scan', body: 'The member faces the terminal or shows a QR card.' },
      { title: 'Rule check', body: 'Member status, active period, and check-in cooldown are verified.' },
      { title: 'Gate opens', body: 'The turnstile opens and attendance is recorded right away.' },
      { title: 'Front desk pop-up', body: 'The member card appears with its source, for example “Face · Entry Gate”.' },
    ],
    rulesLabel: 'When something goes wrong',
    rules: [
      'Refused: a red pop-up explains why, such as the check-in cooldown, an inactive member, or an expired membership.',
      'Face not recognised: the member enters with a QR card, or staff open the gate manually.',
      'Exit terminals only open the gate and do not record attendance.',
    ],
    devicesLabel: 'Devices',
    devices: 'A Face ID terminal connected to the gate. The gate agent runs on a PC or mini PC on the gym’s local network.',
  },
} as const;

export default function CoadV2FaceGate() {
  const { lang } = useLanding();
  const copy = COPY[lang];

  return (
    <section id="face-id" data-nav-theme="dark" className="w-full bg-[#111111] text-[#F4F4F5] py-20 sm:py-28 lg:py-32 scroll-mt-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[720px]">
          <h2 className="flex flex-wrap items-center gap-3 font-display font-semibold text-[28px] sm:text-[38px] leading-[1.1] tracking-[-0.03em]">
            {copy.title}
            <span className="rounded-[6px] border border-[#FB923C]/40 px-2 py-0.5 font-inter text-[12.5px] font-semibold tracking-normal text-[#FB923C]">
              {copy.addOn}
            </span>
          </h2>
          <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.6] text-[#D4D4D8]">{copy.intro}</p>
        </div>

        <h3 className="mt-14 text-[13px] font-semibold text-[#A1A1AA]">{copy.flowLabel}</h3>
        <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#262626]">
          {copy.steps.map((step, index) => (
            <li key={step.title} className="border-b lg:border-b-0 lg:border-r last:border-r-0 border-[#262626] py-6 lg:pr-6 lg:[&:not(:first-child)]:pl-6">
              <p className="font-mono text-[13px] text-[#FB923C]">{index + 1}</p>
              <p className="mt-3 text-[17px] font-medium leading-snug text-white">{step.title}</p>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#A1A1AA]">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-16">
          <div>
            <h3 className="text-[13px] font-semibold text-[#A1A1AA]">{copy.rulesLabel}</h3>
            <ul className="mt-4 border-t border-[#262626]">
              {copy.rules.map((rule) => (
                <li key={rule} className="border-b border-[#262626] py-4 text-[14.5px] sm:text-[15px] leading-[1.6] text-[#D4D4D8]">
                  {rule}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-[#A1A1AA]">{copy.devicesLabel}</h3>
            <p className="mt-4 border-t border-[#262626] pt-4 text-[14.5px] sm:text-[15px] leading-[1.6] text-[#D4D4D8]">{copy.devices}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
