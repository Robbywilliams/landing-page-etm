'use client';

import { useRef, useState } from 'react';
import { useLanding, type Lang } from '../LandingContext';
import CoadV2EntryArc from './CoadV2EntryArc';
import CoadV2FaceScan from './CoadV2FaceScan';

type GateScenarioId = 'active' | 'refused' | 'fallback';

interface GateScenario {
  id: GateScenarioId;
  tabLabel: string;
  activeStepCount: number;
  failedAtStep?: number;
  gateStatus: string;
  popupBadge: string;
  popupTitle: string;
  popupMeta: string;
  popupNote: string;
  tone: 'success' | 'error' | 'warn';
}

// Flow, rules, and device support come from the COAD V2 feature draft, chapter 9 (Face ID dan Gate).
const COPY: Record<
  Lang,
  {
    title: string;
    addOn: string;
    intro: string;
    simLabel: string;
    simTag: string;
    gateLabel: string;
    popupLabel: string;
    flowLabel: string;
    steps: { title: string; body: string }[];
    scenarios: GateScenario[];
    rulesLabel: string;
    rules: string[];
    devicesLabel: string;
    devices: string;
  }
> = {
  id: {
    title: 'Face ID dan Gate',
    addOn: 'Add-on opsional',
    intro:
      'Tambahan di atas COAD V2: member masuk dengan wajah atau kartu QR, dan palang pintu terbuka bila aturan check-in terpenuhi.',
    simLabel: 'Coba simulasi kondisi masuk:',
    simTag: 'Simulasi alur',
    gateLabel: 'Status palang pintu',
    popupLabel: 'Pop-up di layar meja depan',
    flowLabel: 'Alur masuk',
    steps: [
      { title: 'Scan wajah atau QR', body: 'Member menghadap terminal atau menunjukkan kartu QR.' },
      { title: 'Validasi aturan', body: 'Status member, masa aktif, dan jeda check-in diperiksa.' },
      { title: 'Gate terbuka', body: 'Palang pintu terbuka dan presensi langsung tercatat.' },
      { title: 'Pop-up di meja depan', body: 'Kartu member tampil dengan sumbernya, misalnya “Wajah · Gate Masuk”.' },
    ],
    scenarios: [
      {
        id: 'active',
        tabLabel: 'Member aktif',
        activeStepCount: 4,
        gateStatus: 'Gate Terbuka · Presensi Tercatat',
        popupBadge: 'Diterima',
        popupTitle: '[Nama Member] · [Kode Member]',
        popupMeta: 'Sumber: Wajah · Gate Masuk',
        popupNote: 'Membership aktif dan lolos jeda check-in 2 jam. Palang pintu terbuka otomatis.',
        tone: 'success',
      },
      {
        id: 'refused',
        tabLabel: 'Jeda check-in / Habis',
        activeStepCount: 2,
        failedAtStep: 2,
        gateStatus: 'Gate Tetap Tertutup',
        popupBadge: 'Ditolak',
        popupTitle: '[Nama Member] · [Kode Member]',
        popupMeta: 'Alasan: Jeda check-in / Masa aktif habis / Member nonaktif',
        popupNote: 'Pop-up merah tampil di layar meja depan sehingga petugas langsung melihat penyebab penolakan.',
        tone: 'error',
      },
      {
        id: 'fallback',
        tabLabel: 'Wajah tidak dikenali',
        activeStepCount: 1,
        failedAtStep: 1,
        gateStatus: 'Menunggu Kartu QR / Buka Manual',
        popupBadge: 'Fallback',
        popupTitle: 'Wajah belum dikenali terminal',
        popupMeta: 'Opsi: Scan Kartu QR atau buka gate manual',
        popupNote: 'Member tetap bisa masuk dengan kartu QR, atau petugas membuka palang pintu secara manual dari meja depan.',
        tone: 'warn',
      },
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
    simLabel: 'Try an entry condition:',
    simTag: 'Flow simulation',
    gateLabel: 'Turnstile status',
    popupLabel: 'Front desk screen pop-up',
    flowLabel: 'Entry flow',
    steps: [
      { title: 'Face or QR scan', body: 'The member faces the terminal or shows a QR card.' },
      { title: 'Rule check', body: 'Member status, active period, and check-in cooldown are verified.' },
      { title: 'Gate opens', body: 'The turnstile opens and attendance is recorded right away.' },
      { title: 'Front desk pop-up', body: 'The member card appears with its source, for example “Face · Entry Gate”.' },
    ],
    scenarios: [
      {
        id: 'active',
        tabLabel: 'Active member',
        activeStepCount: 4,
        gateStatus: 'Gate Open · Check-in Recorded',
        popupBadge: 'Allowed',
        popupTitle: '[Member Name] · [Member Code]',
        popupMeta: 'Source: Face · Entry Gate',
        popupNote: 'Membership is active and outside the 2-hour cooldown. Turnstile opens automatically.',
        tone: 'success',
      },
      {
        id: 'refused',
        tabLabel: 'Cooldown / Expired',
        activeStepCount: 2,
        failedAtStep: 2,
        gateStatus: 'Gate Stays Closed',
        popupBadge: 'Refused',
        popupTitle: '[Member Name] · [Member Code]',
        popupMeta: 'Reason: Check-in cooldown / Expired / Inactive member',
        popupNote: 'A red pop-up appears at the front desk explaining the exact reason for refusal.',
        tone: 'error',
      },
      {
        id: 'fallback',
        tabLabel: 'Face not recognised',
        activeStepCount: 1,
        failedAtStep: 1,
        gateStatus: 'Waiting for QR Card / Manual Open',
        popupBadge: 'Fallback',
        popupTitle: 'Face not recognised by terminal',
        popupMeta: 'Options: Scan QR card or manual gate override',
        popupNote: 'The member can scan their QR card instead, or front desk staff can open the gate manually.',
        tone: 'warn',
      },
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
};

const TONE_STYLES = {
  success: {
    badge: 'border-[#34D399]/40 bg-[#052E16] text-[#6EE7B7]',
    panel: 'border-[#34D399]/35 bg-[#052E16]/35',
    status: 'text-[#6EE7B7]',
  },
  error: {
    badge: 'border-[#F87171]/40 bg-[#450A0A] text-[#FCA5A5]',
    panel: 'border-[#F87171]/40 bg-[#450A0A]/40',
    status: 'text-[#FCA5A5]',
  },
  warn: {
    badge: 'border-[#FB923C]/45 bg-[#431407] text-[#FDBA74]',
    panel: 'border-[#FB923C]/40 bg-[#431407]/40',
    status: 'text-[#FDBA74]',
  },
} as const;

export default function CoadV2FaceGate() {
  const { lang } = useLanding();
  const copy = COPY[lang];
  const stepsRef = useRef<HTMLOListElement>(null);
  const [scenarioId, setScenarioId] = useState<GateScenarioId>('active');

  const scenario = copy.scenarios.find((s) => s.id === scenarioId) ?? copy.scenarios[0];
  const tone = TONE_STYLES[scenario.tone];

  return (
    <section id="face-id" data-nav-theme="dark" className="v2-surface v2-surface--gate w-full scroll-mt-16 py-20 text-[#F4F4F5] sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div data-v2-reveal className="max-w-[720px]">
          <h2 className="flex flex-wrap items-center gap-3 font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[38px]">
            {copy.title}
            <span className="rounded-[6px] border border-[#FB923C]/40 px-2 py-0.5 font-inter text-[12.5px] font-semibold tracking-normal text-[#FB923C]">
              {copy.addOn}
            </span>
          </h2>
          <p className="mt-5 text-[15px] leading-[1.6] text-[#D4D4D8] sm:text-[17px]">{copy.intro}</p>
        </div>

        {/* Interactive 3-scenario gate simulator */}
        <div data-v2-reveal className="mt-12 rounded-[20px] border border-[#27272A] bg-[#18181B] p-5 sm:p-7">
          <div className="flex flex-col gap-4 border-b border-[#27272A] pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">{copy.simTag}</p>
              <p className="mt-1 text-[14.5px] font-medium text-[#F4F4F5]">{copy.simLabel}</p>
            </div>
            <div role="tablist" aria-label={copy.simLabel} className="flex flex-wrap gap-2">
              {copy.scenarios.map((item) => {
                const selected = item.id === scenario.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setScenarioId(item.id)}
                    className={`inline-flex h-11 items-center rounded-[8px] border px-3.5 text-[13px] font-medium transition-colors sm:h-9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB923C] ${
                      selected
                        ? 'border-[#FB923C] bg-[#C2410C] text-white'
                        : 'border-[#3F3F46] bg-[#111111] text-[#D4D4D8] hover:border-[#71717A] hover:text-white'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
            <div className="flex items-center justify-center rounded-[14px] border border-[#27272A] bg-[#111111] p-5">
              <CoadV2FaceScan tone={scenario.tone} recognised={scenario.id !== 'fallback'} />
            </div>
            <div key={`${lang}-${scenario.id}`} className="animate-fadeIn grid grid-cols-1 gap-5 lg:grid-rows-2">
              <div className="flex flex-col justify-between rounded-[14px] border border-[#27272A] bg-[#111111] p-5">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#A1A1AA]">{copy.gateLabel}</p>
                  <p className={`mt-2.5 font-display text-[20px] font-semibold leading-snug sm:text-[22px] ${tone.status}`}>
                    {scenario.gateStatus}
                  </p>
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-[#D4D4D8]">{scenario.popupNote}</p>
              </div>

              <div className={`rounded-[14px] border p-5 ${tone.panel}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#D4D4D8]">{copy.popupLabel}</p>
                  <span className={`inline-flex rounded-[6px] border px-2 py-0.5 text-[11.5px] font-semibold ${tone.badge}`}>
                    {scenario.popupBadge}
                  </span>
                </div>
                <p className="mt-3 text-[17px] font-semibold text-white">{scenario.popupTitle}</p>
                <p className="mt-1 font-mono text-[13px] text-[#D4D4D8]">{scenario.popupMeta}</p>
              </div>
            </div>
          </div>
        </div>

        <h3 data-v2-reveal className="mt-14 text-[13px] font-semibold text-[#A1A1AA]">{copy.flowLabel}</h3>
      </div>

      <CoadV2EntryArc reached={scenario.activeStepCount} failedAt={scenario.failedAtStep} tone={scenario.tone} gridRef={stepsRef} />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <ol ref={stepsRef} data-v2-gate-steps className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:mt-2 lg:grid-cols-4 lg:text-center">
          {copy.steps.map((step, index) => {
            const stepNum = index + 1;
            const isFailed = scenario.failedAtStep === stepNum;
            const isReached = stepNum <= scenario.activeStepCount;
            const barClass = isFailed
              ? 'bg-[#F87171]'
              : isReached
                ? 'bg-[#FB923C]'
                : 'bg-[#27272A]';
            return (
              <li
                key={step.title}
                className="relative border-b border-[#262626] py-6 sm:odd:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:py-2 lg:last:border-r-0"
              >
                <span
                  aria-hidden="true"
                  data-v2-gate-bar
                  className={`mb-4 block h-[2px] w-full origin-left lg:hidden transition-colors duration-200 ${barClass}`}
                />
                <div data-v2-gate-step-body className={isReached ? 'opacity-100' : 'opacity-50 transition-opacity duration-200'}>
                  <p className={`font-mono text-[13px] ${isFailed ? 'text-[#FCA5A5]' : isReached ? 'text-[#FB923C]' : 'text-[#A1A1AA]'}`}>
                    {stepNum}
                  </p>
                  <p className="mt-3 text-[17px] font-medium leading-snug text-white">{step.title}</p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#A1A1AA]">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div data-v2-gate-details className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <h3 data-v2-reveal className="text-[13px] font-semibold text-[#A1A1AA]">{copy.rulesLabel}</h3>
            <ul className="mt-4 border-t border-[#262626]">
              {copy.rules.map((rule) => (
                <li
                  key={rule}
                  data-v2-gate-rule
                  className="border-b border-[#262626] py-4 text-[14.5px] leading-[1.6] text-[#D4D4D8] sm:text-[15px]"
                >
                  {rule}
                </li>
              ))}
            </ul>
          </div>
          <div data-v2-gate-devices>
            <h3 className="text-[13px] font-semibold text-[#A1A1AA]">{copy.devicesLabel}</h3>
            <p className="mt-4 border-t border-[#262626] pt-4 text-[14.5px] leading-[1.6] text-[#D4D4D8] sm:text-[15px]">{copy.devices}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
