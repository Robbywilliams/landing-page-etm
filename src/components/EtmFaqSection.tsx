'use client';

import React, { useState } from 'react';
import { siteConfig } from '@/config/site';
import { useLanding } from './LandingContext';

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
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
  link?: { label: string; href: string; external?: boolean };
}

const FAQ_ID: FaqItem[] = [
  {
    question: 'Apa itu ETM Indonesia?',
    answer:
      'ETM (Easy to Manage) Indonesia adalah perusahaan pengembang perangkat lunak yang membangun sistem manajemen operasional agar pengelolaan bisnis dan organisasi berjalan lebih rapi, efisien, dan tidak rumit.',
  },
  {
    question: 'Produk apa saja yang sudah diluncurkan ETM saat ini?',
    answer:
      'Saat ini produk pertama yang sudah resmi diluncurkan adalah COAD, aplikasi manajemen gym berbasis web untuk mengelola member, check-in QR, sesi Personal Trainer, kasir POS, stok produk, dan laporan keuangan. Produk untuk sektor lain masih dalam tahap pengembangan.',
    link: { label: 'Buka coadgym.com', href: siteConfig.coad.url, external: true },
  },
  {
    question: 'Apakah ETM hanya mengembangkan aplikasi untuk bisnis gym?',
    answer:
      'Tidak. Industri kebugaran adalah sektor pertama yang kami rilis lewat COAD. Ke depan, ETM membangun sistem manajemen operasional untuk sektor retail, jasa layanan, komunitas, maupun kebutuhan internal organisasi.',
  },
  {
    question: 'Apakah bisnis saya bisa memesan sistem khusus sesuai alur kerja internal?',
    answer:
      'Bisa. Karena seluruh sistem dibangun langsung oleh tim pengembang ETM, Anda dapat mendiskusikan penyesuaian alur kerja, modul laporan, hak akses peran, hingga pengembangan aplikasi khusus sesuai kebutuhan usaha Anda.',
  },
  {
    question: 'Apakah sistem ETM bisa dihubungkan dengan perangkat seperti scanner atau gate?',
    answer:
      'Bisa. Arsitektur sistem ETM dirancang modular agar siap terhubung dengan perangkat lapangan seperti pemindai QR atau barcode, printer struk thermal, gerbang akses (turnstile gate), serta notifikasi WhatsApp otomatis.',
  },
  {
    question: 'Bagaimana cara memulai diskusi atau melihat demo bersama tim ETM?',
    answer:
      'Anda dapat menghubungi tim kami langsung melalui tombol Hubungi Kami atau WhatsApp di halaman ini. Kami akan mendengarkan alur kerja bisnis Anda saat ini, lalu menunjukkan opsi produk atau pengembangan yang paling tepat.',
  },
];

const FAQ_EN: FaqItem[] = [
  {
    question: 'What is ETM Indonesia?',
    answer:
      'ETM (Easy to Manage) Indonesia is a software development company building operational management systems so businesses and organizations run more cleanly, efficiently, and without unnecessary complexity.',
  },
  {
    question: 'Which products has ETM launched so far?',
    answer:
      'Our first launched product is COAD, a web-based gym management application covering member records, QR check-ins, Personal Trainer sessions, POS cashier, inventory, and financial reporting. Products for additional sectors remain in development.',
    link: { label: 'Open coadgym.com', href: siteConfig.coad.url, external: true },
  },
  {
    question: 'Does ETM only build software for fitness businesses?',
    answer:
      'No. The fitness sector is our first release through COAD. Going forward, ETM develops operational management systems for retail, service businesses, communities, and custom internal organizational workflows.',
  },
  {
    question: 'Can my business request a custom system tailored to internal workflows?',
    answer:
      'Yes. Because our engineering team builds every system in-house, you can consult with us on workflow adjustments, reporting modules, role-based permissions, or tailored operational applications for your business.',
  },
  {
    question: 'Can ETM systems integrate with field hardware such as scanners or access gates?',
    answer:
      'Yes. Our modular architecture supports field hardware integrations including QR or barcode scanners, thermal receipt printers, turnstile access gates, and automated WhatsApp notifications.',
  },
  {
    question: 'How do we start a discussion or request a walkthrough with the ETM team?',
    answer:
      'Reach out directly through the Contact Us button or WhatsApp on this page. We will review how your team currently works and walk you through the most practical product or custom option.',
  },
];

export default function EtmFaqSection() {
  const { lang } = useLanding();
  const faqList = lang === 'en' ? FAQ_EN : FAQ_ID;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      data-nav-theme="dark"
      className="relative w-full py-20 sm:py-28 bg-[#0F0D15] text-white scroll-mt-16 font-sans"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row (Left Display Title + Right Concise Subtitle, matching coad-v1 layout) */}
        <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="font-display font-semibold text-[26px] sm:text-[32px] lg:text-[36px] text-white leading-[1.18] tracking-[-0.025em]">
            {lang === 'en' ? 'Still Have Questions?' : 'Masih Ada Pertanyaan?'}
          </h2>
          <p className="max-w-sm text-[14px] sm:text-[15px] leading-relaxed text-[#B5B1C7] md:text-right">
            {lang === 'en'
              ? 'Common questions about ETM Indonesia, our products, and how to collaborate.'
              : 'Informasi singkat seputar ETM Indonesia, produk yang kami bangun, dan cara memulai kolaborasi.'}
          </p>
        </div>

        {/* Single Dark Architectural Accordion Card */}
        <div className="rounded-[24px] sm:rounded-[28px] overflow-hidden border border-white/10 bg-[#15131E]">
          <ul className="divide-y divide-white/10">
            {faqList.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `etm-faq-panel-${index}`;
              const btnId = `etm-faq-btn-${index}`;

              return (
                <li key={item.question}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(index)}
                      className="w-full min-h-[60px] flex items-center justify-between gap-6 px-5 sm:px-8 py-5 sm:py-6 text-left cursor-pointer transition-colors duration-200 hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B794F6]"
                    >
                      <span className="text-[15px] sm:text-[16.5px] font-medium text-white leading-snug">
                        {item.question}
                      </span>
                      <PlusIcon
                        className={`w-5 h-5 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? 'rotate-45 text-[#B794F6]' : 'text-[#A9A4BA]'
                        }`}
                      />
                    </button>
                  </h3>

                  {/* Smooth CSS Grid Accordion Panel */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-8 pb-6 pt-0.5 max-w-3xl space-y-3">
                        <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#C7C3D6]">
                          {item.answer}
                        </p>
                        {item.link && (
                          <a
                            href={item.link.href}
                            target={item.link.external ? '_blank' : undefined}
                            rel={item.link.external ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-semibold text-[#B794F6] hover:text-white underline underline-offset-4 decoration-[#B794F6]/45 hover:decoration-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B794F6] rounded"
                          >
                            <span>{item.link.label}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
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
