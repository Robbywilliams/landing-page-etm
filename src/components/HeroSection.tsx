'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { siteConfig } from '@/config/site';
import { useLanding } from './LandingContext';
import IsometricHeroIllustration from './IsometricHeroIllustration';

const HERO_COPY = {
  id: {
    headlinePrefix: 'Kendali penuh atas ',
    headlineHighlight: 'operasional',
    headlineSuffix: ' bisnis.',
    subheadline:
      'Cepat, intuitif, dan terintegrasi, ubah alur kerja harian perusahaan menjadi sistem digital yang terukur dalam satu platform.',
    emailLabel: 'Email kerja Anda',
    emailPlaceholder: 'Masukkan email kerja Anda',
    cta: 'Konsultasi Gratis',
    ctaLoading: 'Mengirim...',
    errorEmpty: 'Masukkan alamat email kerja Anda terlebih dahulu.',
    errorInvalid: 'Format email belum valid. Gunakan format seperti nama@perusahaan.com.',
    successTitle: 'Permintaan konsultasi diterima untuk ',
    successDesc: 'Tim kami segera menghubungi Anda, atau lanjutkan konsultasi langsung via WhatsApp.',
    successWhatsapp: 'Lanjut via WhatsApp',
    resetLabel: 'Ganti email',
    metric1Value: '84.5%',
    metric1Label: 'Efisiensi waktu operasional',
    metric2Value: '~150+',
    metric2Label: 'Bisnis & tim terkelola',
    ratingScore: '4.8',
    ratingLabel: 'Rata-rata kepuasan klien',
  },
  en: {
    headlinePrefix: 'Full control over business ',
    headlineHighlight: 'operations',
    headlineSuffix: '.',
    subheadline:
      'Fast, intuitive, and integrated, turn daily company workflows into a measurable digital system in one platform.',
    emailLabel: 'Work email address',
    emailPlaceholder: 'Enter your work email',
    cta: 'Free Consultation',
    ctaLoading: 'Sending...',
    errorEmpty: 'Please enter your work email address first.',
    errorInvalid: 'Please enter a valid email format, such as name@company.com.',
    successTitle: 'Consultation request recorded for ',
    successDesc: 'Our team will reach out shortly, or continue directly via WhatsApp.',
    successWhatsapp: 'Chat on WhatsApp',
    resetLabel: 'Change email',
    metric1Value: '84.5%',
    metric1Label: 'Operational time efficiency',
    metric2Value: '~150+',
    metric2Label: 'Businesses & teams managed',
    ratingScore: '4.8',
    ratingLabel: 'Average client satisfaction',
  },
} as const;

export default function HeroSection() {
  const { lang, heroReady } = useLanding();
  const copy = HERO_COPY[lang];

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);

  // Subtle entrance settle once Preloader finishes, skipped for reduced motion.
  useEffect(() => {
    if (!heroReady || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from([leftColRef.current, rightColRef.current], {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });

    return () => ctx.revert();
  }, [heroReady]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setStatus('error');
      setErrorMsg(copy.errorEmpty);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setStatus('error');
      setErrorMsg(copy.errorInvalid);
      return;
    }

    setErrorMsg('');
    setStatus('loading');

    window.setTimeout(() => {
      setSubmittedEmail(trimmed);
      setStatus('success');
      setEmail('');
    }, 450);
  };

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Halo ETM Indonesia, saya ingin berkonsultasi mengenai COAD dari email ${submittedEmail || email}.`
  )}`;

  return (
    <section className="w-full bg-white text-[#111111] border-b border-[#E5E7EB]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copywriting, Inline Form, Metrics & Rating */}
          <div ref={leftColRef} className="lg:col-span-6">
            <h1 className="font-display font-bold text-[#111111] text-[36px] sm:text-[48px] lg:text-[54px] leading-[1.08] tracking-[-0.03em]">
              {copy.headlinePrefix}
              <span className="relative inline-block whitespace-nowrap pb-1.5">
                <span className="relative z-10">{copy.headlineHighlight}</span>
                {/* Hand-drawn SVG double curved underline */}
                <svg
                  className="pointer-events-none absolute left-0 -bottom-1 w-full h-[14px] overflow-visible"
                  viewBox="0 0 220 16"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 2 9 C 58 3, 152 2, 218 7"
                    stroke="#66E279"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 10 14 C 72 9, 158 8, 212 12"
                    stroke="#111111"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              {copy.headlineSuffix}
            </h1>

            <p className="mt-5 max-w-[480px] font-inter text-[16px] sm:text-[18px] leading-[1.6] text-[#555555]">
              {copy.subheadline}
            </p>

            {/* Combined Email Capture + CTA Form */}
            <form
              id="demo-form"
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 max-w-[440px] font-inter"
            >
              <label
                htmlFor="demo-email-input"
                className="block text-[13px] font-medium text-[#111111] mb-2"
              >
                {copy.emailLabel}
              </label>

              <div
                className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-1 rounded-[12px] border p-[6px] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all ${
                  status === 'error'
                    ? 'border-[#DC2626] ring-2 ring-[#DC2626]/15'
                    : 'border-[#E2E8F0] focus-within:border-[#111111] focus-within:ring-2 focus-within:ring-[#111111]/15'
                }`}
              >
                <input
                  id="demo-email-input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') {
                      setStatus('idle');
                      setErrorMsg('');
                    }
                  }}
                  placeholder={copy.emailPlaceholder}
                  aria-invalid={status === 'error'}
                  aria-describedby={status === 'error' ? 'demo-email-error' : undefined}
                  className="flex-1 min-w-0 bg-transparent px-[14px] py-[10px] min-h-[44px] text-[15px] text-[#111111] placeholder:text-[#6B7280] focus:outline-none"
                />

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center rounded-[8px] bg-[#66E279] hover:bg-[#52D166] active:scale-[0.98] disabled:opacity-60 px-[20px] py-[12px] min-h-[44px] text-[15px] font-semibold text-[#111111] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                >
                  {status === 'loading' ? copy.ctaLoading : copy.cta}
                </button>
              </div>

              {/* Error Feedback */}
              {status === 'error' && (
                <p
                  id="demo-email-error"
                  role="alert"
                  className="mt-2.5 flex items-start gap-1.5 text-[13px] font-medium text-[#B91C1C]"
                >
                  <svg
                    className="w-4 h-4 shrink-0 mt-0.5"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 4.5V8.5M8 11.2V11.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <span>{errorMsg}</span>
                </p>
              )}

              {/* Success Confirmation */}
              {status === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-3 rounded-[10px] border border-[#111111]/15 bg-[#F8F9FA] p-3.5 text-[13.5px] text-[#111111]"
                >
                  <div className="flex items-start gap-2">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#66E279] text-[#111111] shrink-0 mt-0.5">
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path
                          d="M2.5 6.5L5 9L9.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div>
                      <p className="font-semibold">
                        {copy.successTitle}
                        <span className="underline">{submittedEmail}</span>
                      </p>
                      <p className="text-[#555555] mt-1 leading-relaxed">{copy.successDesc}</p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-3">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-[8px] bg-[#111111] hover:bg-[#333333] text-white px-3.5 py-2 min-h-[36px] text-[12.5px] font-semibold transition-colors"
                        >
                          {copy.successWhatsapp}
                        </a>
                        <button
                          type="button"
                          onClick={() => setStatus('idle')}
                          className="text-[12.5px] font-medium text-[#555555] hover:text-[#111111] underline min-h-[36px] px-1"
                        >
                          {copy.resetLabel}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </form>

            {/* Metrics & Social Proof Block */}
            <div className="mt-[40px] max-w-[440px] font-inter">
              {/* Row 1: Two columns with vertical divider */}
              <div className="grid grid-cols-2">
                <div className="pr-5 sm:pr-6">
                  <div className="font-display font-bold text-[32px] sm:text-[38px] leading-none tracking-[-0.03em] text-[#111111]">
                    {copy.metric1Value}
                  </div>
                  <p className="mt-2 text-[13px] sm:text-[13.5px] leading-snug text-[#555555]">
                    {copy.metric1Label}
                  </p>
                </div>

                <div className="pl-5 sm:pl-6 border-l border-[#E5E7EB]">
                  <div className="font-display font-bold text-[32px] sm:text-[38px] leading-none tracking-[-0.03em] text-[#111111]">
                    {copy.metric2Value}
                  </div>
                  <p className="mt-2 text-[13px] sm:text-[13.5px] leading-snug text-[#555555]">
                    {copy.metric2Label}
                  </p>
                </div>
              </div>

              {/* Horizontal separator */}
              <div className="border-t border-[#E5E7EB] my-5" />

              {/* Row 2: 4.8 Rating with 4 full + 1 half solid black star */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-1" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <svg key={i} className="w-4 h-4 text-[#111111]" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.075 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.274-3.96z" />
                    </svg>
                  ))}
                  {/* Half-filled 5th star */}
                  <svg className="w-4 h-4" viewBox="0 0 20 20">
                    <defs>
                      <linearGradient id="etmHalfStar">
                        <stop offset="50%" stopColor="#111111" />
                        <stop offset="50%" stopColor="#E5E7EB" />
                      </linearGradient>
                    </defs>
                    <path
                      fill="url(#etmHalfStar)"
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.075 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.274-3.96z"
                    />
                  </svg>
                </div>

                <span className="font-display font-bold text-[15px] text-[#111111]">
                  {copy.ratingScore}
                </span>
                <span className="text-[14px] text-[#555555]">
                  {copy.ratingLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom Isometric Monochrome Line-Art Illustration */}
          <div ref={rightColRef} className="lg:col-span-6">
            <IsometricHeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
