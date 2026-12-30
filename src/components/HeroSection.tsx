'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { siteConfig } from '@/config/site';
import { useLanding } from './LandingContext';
import EtmHeroShowcase from './EtmHeroShowcase';
import AnnouncementPill from './AnnouncementPill';

const HERO_COPY = {
  id: {
    pillText: 'ETM Indonesia · Easy to Manage',
    headlineLead: 'Bisnis berjalan, sistemnya ',
    headlineAccent: 'mudah dikelola.',
    subheadline:
      'ETM Indonesia membangun sistem manajemen terintegrasi agar operasional bisnis dan organisasi lebih efisien, efektif, dan tidak rumit.',
    consultCta: 'Konsultasi Gratis',
    demoCta: 'Lihat Produk Kami',
    closeFormLabel: 'Tutup formulir konsultasi',
    emailLabel: 'Email kerja Anda',
    emailPlaceholder: 'nama@perusahaan.com',
    submitCta: 'Kirim Permintaan',
    ctaLoading: 'Mengirim...',
    errorEmpty: 'Masukkan alamat email kerja Anda terlebih dahulu.',
    errorInvalid: 'Format email belum valid. Gunakan format seperti nama@perusahaan.com.',
    successTitle: 'Permintaan konsultasi diterima untuk ',
    successDesc: 'Tim ETM segera menghubungi Anda, atau lanjutkan konsultasi langsung via WhatsApp.',
    successWhatsapp: 'Lanjut via WhatsApp',
    resetLabel: 'Ganti email',
  },
  en: {
    pillText: 'ETM Indonesia · Easy to Manage',
    headlineLead: 'Your business runs. The system stays ',
    headlineAccent: 'easy to manage.',
    subheadline:
      'ETM Indonesia builds integrated management systems that make business and organizational operations more efficient, effective, and uncomplicated.',
    consultCta: 'Free Consultation',
    demoCta: 'Explore Products',
    closeFormLabel: 'Close consultation form',
    emailLabel: 'Your work email',
    emailPlaceholder: 'name@company.com',
    submitCta: 'Request Consultation',
    ctaLoading: 'Submitting...',
    errorEmpty: 'Please enter your work email address first.',
    errorInvalid: 'Please enter a valid email format, such as name@company.com.',
    successTitle: 'Consultation request received for ',
    successDesc: 'The ETM team will contact you shortly, or continue directly via WhatsApp.',
    successWhatsapp: 'Chat on WhatsApp',
    resetLabel: 'Change email',
  },
} as const;

export default function HeroSection() {
  const { lang, heroReady, isAnimationsPaused } = useLanding();
  const copy = HERO_COPY[lang];

  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [heroScrollProgress, setHeroScrollProgress] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const heroStickyRef = useRef<HTMLDivElement>(null);
  const heroEntranceRef = useRef<HTMLDivElement>(null);
  const consultInputRef = useRef<HTMLInputElement>(null);
  const consultTriggerRef = useRef<HTMLButtonElement>(null);
  const hasAnimatedRef = useRef(false);

  // Subtle entrance settle once Preloader finishes, skipped for reduced motion.
  useEffect(() => {
    if (!heroReady || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroEntranceRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(heroEntranceRef.current, {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });

    return () => ctx.revert();
  }, [heroReady]);

  // Attio-style scroll-linked fade (1 -> 0) and subtle scale-down (1 -> 0.95) for sticky Hero text.
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHeroScrollProgress(0);
      return;
    }

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        if (!sectionRef.current || !heroStickyRef.current) {
          ticking = false;
          return;
        }
        const sectionRect = sectionRef.current.getBoundingClientRect();
        // Hero starts at viewport top (sectionRect.top === 0 at scrollY === 0) beneath the floating navbar
        const scrolledPastHero = Math.max(0, -sectionRect.top);
        const fadeDistance = Math.max(260, heroStickyRef.current.offsetHeight + 40);
        const progress = Math.min(1, Math.max(0, scrolledPastHero / fadeDistance));
        setHeroScrollProgress(progress);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isConsultOpen]);

  // Listen to global event dispatched by Navbar CTA button to open inline consultation bar
  useEffect(() => {
    const onOpenConsult = () => {
      setIsConsultOpen(true);
    };
    window.addEventListener('etm:open-consult', onOpenConsult);
    return () => window.removeEventListener('etm:open-consult', onOpenConsult);
  }, []);

  // Escape closes inline consultation bar cleanly
  useEffect(() => {
    if (!isConsultOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsConsultOpen(false);
        consultTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isConsultOpen]);

  const handleToggleConsult = () => {
    setIsConsultOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => consultInputRef.current?.focus(), 100);
      }
      return next;
    });
  };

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
    lang === 'en'
      ? `Hello ETM Indonesia, I would like to consult regarding business management systems for my company from ${submittedEmail || email}.`
      : `Halo ETM Indonesia, saya ingin berkonsultasi mengenai kebutuhan sistem manajemen bisnis perusahaan saya dari email ${submittedEmail || email}.`
  )}`;

  const heroOpacity = 1 - heroScrollProgress;
  const heroScale = 1 - heroScrollProgress * 0.05;
  const isHeroScrolled = heroScrollProgress > 0.001;

  return (
    <section
      id="beranda"
      ref={sectionRef}
      data-nav-theme="light"
      className="hero-typography relative w-full overflow-x-clip bg-white text-[#16181D] border-b border-[#E5E7EB] -mt-[78px] sm:-mt-[84px] pt-[124px] sm:pt-[156px]"
    >
      {/* ═══ 1. ATTIO SIGNATURE CONTINUOUS BACKDROP (MASKED RADIAL BLOOM & 8PX VERTICAL PINSTRIPES) ═══ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-white"
      >
        <div
          className="absolute inset-0 overflow-hidden transition-opacity duration-300"
          style={{
            opacity: 0.75,
            maskImage:
              'radial-gradient(260% 135% at 50% 0%, transparent 28%, #000 60%)',
            WebkitMaskImage:
              'radial-gradient(260% 135% at 50% 0%, transparent 28%, #000 60%)',
          }}
        >
          {/* ETM Indigo-Lavender Daylight Bloom */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(95% 85% at 50% 60%, #F1EEFF 0%, #D5CBFF 48%, #9D88FA 100%)',
            }}
          />
          {/* 8px delicate vertical pinstripes */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.78) 0 1px, transparent 1px 8px)',
            }}
          />
        </div>

        {/* Bottom seamless fade to pure white */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 sm:h-64 bg-gradient-to-b from-transparent via-white/80 to-white pointer-events-none"
        />
      </div>

      {/* ═══ 2. STICKY ATTIO-STYLE HERO HEADER (z-1 stays pinned at top 140px while dashboard passes over at z-10) ═══ */}
      <div
        ref={heroStickyRef}
        style={
          isHeroScrolled
            ? {
                opacity: heroOpacity,
                transform: `scale(${heroScale})`,
                pointerEvents: heroOpacity < 0.15 ? 'none' : 'auto',
              }
            : undefined
        }
        className="sticky top-[116px] sm:top-[140px] z-[1] max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-[56px] text-center"
      >
        <div ref={heroEntranceRef}>
        {/* Top Functional Announcement Pill (Attio Animated Border Beam) */}
        <div className="flex justify-center mb-[20px]">
          <AnnouncementPill href="#tentang" isPaused={isAnimationsPaused} />
        </div>

        {/* Hero Headline (Authoritative high-contrast ETM flagship display scale) */}
        <h1 className="font-inter font-semibold text-[#11101D] text-[32px] sm:text-[44px] md:text-[50px] lg:text-[54px] xl:text-[58px] leading-[1.06] tracking-[-0.036em] text-balance mx-auto max-w-[1040px]">
          {copy.headlineLead}
          <span className="text-[#6C3FF5] underline decoration-[#6C3FF5]/35 decoration-[2px] underline-offset-[8px]">
            {copy.headlineAccent}
          </span>
        </h1>

        {/* Hero Subheadline */}
        <p className="mt-[20px] max-w-[540px] mx-auto font-inter font-normal text-[15px] sm:text-[16.5px] leading-[1.58] tracking-[-0.012em] text-[#4B4E5C] text-balance">
          {copy.subheadline}
        </p>

        {/* Centered CTA Button Pair (Brand Violet Primary + Crisp White Outline Secondary) */}
        <div className="mt-[30px] flex flex-wrap items-center justify-center gap-3 font-inter tracking-[-0.01em]">
          <button
            ref={consultTriggerRef}
            type="button"
            onClick={handleToggleConsult}
            aria-expanded={isConsultOpen}
            aria-controls="demo-form"
            className="etm-nav-btn etm-nav-btn-brand inline-flex items-center justify-center rounded-full border border-[#6C3FF5] bg-[#6C3FF5] text-white px-6 h-[46px] text-[14px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3FF5] focus-visible:ring-offset-2"
          >
            {copy.consultCta}
          </button>

          <a
            href="#produk"
            className="etm-nav-btn etm-nav-btn-outline inline-flex items-center justify-center rounded-full border border-[#14102B]/20 bg-white text-[#14102B] px-6 h-[46px] text-[14px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3FF5] focus-visible:ring-offset-2"
          >
            {copy.demoCta}
          </a>
        </div>

        {/* Expandable Inline Consultation Form (Interactive trigger from Hero or Navbar) */}
        {isConsultOpen && (
          <div className="mt-6 max-w-[460px] mx-auto text-left font-inter animate-fadeIn">
            <form
              id="demo-form"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[12px] border border-[#858C9E] bg-white p-3.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.12)]"
            >
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="demo-email-input"
                  className="block text-[13px] font-semibold text-[#16181D]"
                >
                  {copy.emailLabel}
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setIsConsultOpen(false);
                    consultTriggerRef.current?.focus();
                  }}
                  aria-label={copy.closeFormLabel}
                  className="inline-flex items-center justify-center w-8 h-8 -mr-1 rounded-lg text-[#4A5060] hover:text-[#16181D] hover:bg-[#F3F4F6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16181D]"
                >
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4l8 8M12 4l-8 8" />
                  </svg>
                </button>
              </div>

              <div
                className={`flex flex-col sm:flex-row sm:items-center gap-2 rounded-[10px] border p-1 bg-white transition-colors duration-200 ${
                  status === 'error'
                    ? 'border-[#B91C1C] ring-2 ring-[#B91C1C]/20'
                    : 'border-[#858C9E] focus-within:border-[#266DF0] focus-within:ring-[3px] focus-within:ring-[#266DF0]/25'
                }`}
              >
                <input
                  ref={consultInputRef}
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
                  className="flex-1 min-w-0 bg-transparent px-3 py-2 min-h-[44px] text-[14px] text-[#16181D] placeholder:text-[#6B7280] focus:outline-none"
                />

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="etm-nav-btn etm-nav-btn-primary inline-flex items-center justify-center rounded-full border border-[#14102B] bg-[#14102B] disabled:opacity-55 px-4 py-2 min-h-[44px] text-[13.5px] font-semibold text-white shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3FF5] focus-visible:ring-offset-2"
                >
                  {status === 'loading' ? copy.ctaLoading : copy.submitCta}
                </button>
              </div>

              {status === 'error' && (
                <p
                  id="demo-email-error"
                  role="alert"
                  className="mt-2.5 flex items-start gap-1.5 text-[13px] font-medium text-[#B91C1C]"
                >
                  <svg className="w-4 h-4 shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 4.5V8.5M8 11.2V11.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <span>{errorMsg}</span>
                </p>
              )}

              {status === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-3 rounded-[10px] border border-[#858C9E]/60 bg-[#F8F9FB] p-3 text-[13px] text-[#16181D]"
                >
                  <p className="font-semibold">
                    {copy.successTitle}
                    <span className="underline">{submittedEmail}</span>
                  </p>
                  <p className="text-[#4A5060] mt-1 leading-relaxed">{copy.successDesc}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="etm-nav-btn etm-nav-btn-primary inline-flex items-center justify-center rounded-full border border-[#14102B] bg-[#14102B] text-white px-4 min-h-[40px] text-[12.5px] font-semibold"
                    >
                      {copy.successWhatsapp}
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="text-[12.5px] font-medium text-[#4A5060] hover:text-[#16181D] underline min-h-[40px] px-1"
                    >
                      {copy.resetLabel}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}
        </div>
      </div>

      {/* ═══ 3. ETM INDONESIA SYSTEM ARCHITECTURE SHOWCASE ═══ */}
      <div id="demo-showcase" className="relative z-10 pb-20 sm:pb-24 lg:pb-28">
        <EtmHeroShowcase />
      </div>
    </section>
  );
}
