'use client';

import React, { useState } from 'react';
import { useLanding } from './LandingContext';

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

interface FaqItem {
  question: string;
  answer: string;
}

const faqListId: FaqItem[] = [
  {
    question: 'Apa itu COAD?',
    answer:
      'COAD adalah sistem manajemen gym modern berbasis web dari ETM (Easy to Manage) yang dirancang untuk mempermudah operasional bisnis kebugaran. Anda dapat mengelola database member, paket langganan, sesi Personal Trainer (PT), absensi check-in gate atau QR code, kasir POS penjualan suplemen, hingga reminder WhatsApp otomatis dalam satu dasbor terpadu.',
  },
  {
    question: 'Apakah ada paket demo atau uji coba gratis?',
    answer:
      'Tentu. Anda dapat melihat demo sistem COAD secara langsung untuk menguji kemudahan alur check-in member, kasir POS, dan pelaporan keuangan sebelum memutuskan berlangganan. Tim ETM juga siap mendampingi sesi pengenalan fitur.',
  },
  {
    question: 'Bagaimana cara member melakukan check-in?',
    answer:
      'Member dapat melakukan check-in dengan memindai QR code dari kartu digital di smartphone atau tap kartu akses yang terhubung langsung ke turnstile gate gym Anda. Petugas kasir juga dapat mencatat check-in manual via dasbor jika member lupa membawa ponsel.',
  },
  {
    question: 'Apakah COAD terintegrasi otomatis dengan WhatsApp?',
    answer:
      'Ya, terintegrasi otomatis. COAD dapat mengirimkan pesan langsung ke nomor WhatsApp member berupa kartu member digital saat pendaftaran, pengingat masa berlaku sebelum jatuh tempo, struk transaksi kasir, hingga notifikasi jadwal sesi latihan Personal Trainer.',
  },
  {
    question: 'Apakah COAD bisa dipakai untuk bisnis gym dengan banyak cabang?',
    answer:
      'Fokus utama COAD saat ini adalah memberikan kendali penuh dan efisiensi maksimal untuk operasional satu lokasi gym (single gym). Jika bisnis Anda berencana ekspansi atau memerlukan penyesuaian alur multi-cabang, tim ETM siap mendiskusikan pengembangan dan integrasi kustom khusus untuk Anda.',
  },
  {
    question: 'Apakah saya bisa membuat paket membership dan sesi PT sendiri?',
    answer:
      'Bisa dan sangat fleksibel. Anda bebas membuat paket harian (daily pass), bulanan, tahunan, serta sesi Personal Trainer (PT) sesuai kebutuhan gym Anda. Saat member memperpanjang paket, sistem akan mengakumulasikan sisa masa aktif secara otomatis di kasir.',
  },
  {
    question: 'Bisakah saya meminta integrasi perangkat hardware atau request fitur baru?',
    answer:
      'Bisa. ETM (Easy to Manage) adalah tim pengembang teknologi langsung di balik COAD. Kami berpengalaman menghubungkan sistem dengan turnstile tripod gate, barcode/QR scanner, printer thermal kasir, dan cash drawer. Anda juga dapat berkonsultasi langsung jika membutuhkan kustomisasi fitur.',
  },
];

const faqListEn: FaqItem[] = [
  {
    question: 'What is COAD?',
    answer:
      'COAD is a modern web-based gym management system by ETM (Easy to Manage) engineered to simplify fitness operations. Manage member directories, recurring memberships, Personal Trainer (PT) sessions, QR or turnstile access control, retail POS sales, and automated WhatsApp notifications in one unified dashboard.',
  },
  {
    question: 'Is there a live demo or free trial available?',
    answer:
      'Yes, absolutely. You can experience a live walkthrough of COAD to test member check-ins, POS cashier workflows, and financial reports before subscribing. The ETM team is ready to guide you through each feature.',
  },
  {
    question: 'How do gym members check in?',
    answer:
      'Members can check in by scanning the QR code from their digital membership card on their phone or tapping an access card connected directly to your gym\'s turnstile gate. Front-desk staff can also log manual check-ins via the dashboard if a member forgets their phone.',
  },
  {
    question: 'Does COAD integrate automatically with WhatsApp?',
    answer:
      'Yes, automated integration is built-in. COAD delivers messages directly to member WhatsApp numbers, including digital cards upon registration, upcoming expiration alerts, payment receipts, and Personal Trainer schedule notices.',
  },
  {
    question: 'Can COAD support gyms with multiple branches?',
    answer:
      'COAD is currently optimized to deliver deep, end-to-end control for single-location gym operations. If you plan to expand or require multi-branch data synchronization, the ETM team can discuss tailored custom development for your business.',
  },
  {
    question: 'Can I customize membership packages and PT training sessions?',
    answer:
      'Yes, with complete flexibility. You can create daily passes, monthly or annual memberships, and private Personal Trainer (PT) session packages tailored to your gym. When members renew, any remaining active days rollover automatically at the cashier.',
  },
  {
    question: 'Can I request custom hardware integrations or new features?',
    answer:
      'Yes. ETM (Easy to Manage) is the direct development team behind COAD. We have hands-on experience integrating turnstile tripod gates, barcode/QR scanners, thermal receipt printers, and cash drawers. You can also consult directly with our team for custom feature adjustments.',
  },
];

export default function CoadFaqSection() {
  const { lang } = useLanding();
  const faqList = lang === 'en' ? faqListEn : faqListId;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      data-nav-theme="dark"
      className="relative overflow-hidden font-sans"
      style={{
        backgroundColor: '#0F0D15',
        paddingTop: '200px',
        paddingBottom: '7rem',
      }}
    >
      {/* Stepped Background Transition from Violet (#5900BA) down to Dark Obsidian (#0F0D15) in 3 distinct horizontal bands */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 pointer-events-none"
        style={{
          height: '180px',
          background: `linear-gradient(to bottom,
            #490395 0%,
            #490395 33.33%,
            #3F067D 33.33%,
            #3F067D 66.67%,
            #2D0A54 66.67%,
            #2D0A54 100%)`,
        }}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Row */}
        <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] font-display font-semibold text-white leading-[1.2] tracking-[-0.025em]">
            {lang === 'en' ? 'Frequently Asked Questions' : 'Masih Ada Pertanyaan?'}
          </h2>
          <p className="max-w-sm text-sm sm:text-[15px] leading-relaxed text-white/60 md:text-right font-sans">
            {lang === 'en'
              ? 'Common questions answered before getting started with ETM.'
              : 'Beberapa hal yang paling sering ditanyakan sebelum mulai pakai ETM.'}
          </p>
        </div>

        {/* Accordion Card Container */}
        <div
          className="rounded-[28px] overflow-hidden border border-white/10"
          style={{ backgroundColor: '#16141F' }}
        >
          <ul className="divide-y divide-white/10">
            {faqList.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <li key={index} className="transition-colors duration-200">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between gap-6 px-6 sm:px-8 py-5 sm:py-6 text-left transition-colors duration-200 hover:bg-white/[0.03] focus:outline-none"
                    >
                      <span className="text-[15px] sm:text-[16.5px] font-medium text-white leading-snug">
                        {item.question}
                      </span>
                      <PlusIcon
                        className={`w-5 h-5 shrink-0 text-white/50 transition-transform duration-300 ${
                          isOpen ? 'rotate-45 text-[#A855F7]' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  {/* Smooth Grid Accordion Expansion */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 sm:px-8 pb-6 pt-1 max-w-3xl">
                        <p className="text-sm sm:text-base leading-relaxed text-white/70">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
