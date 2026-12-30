'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/site';
import { useLanding } from './LandingContext';

const COOKIE_STORAGE_KEY = 'etm_cookie_consent_v1';

export default function FloatingWhatsappPill() {
  const { lang, heroReady } = useLanding();
  const [cookieOpen, setCookieOpen] = useState(false);
  const [isDarkSurface, setIsDarkSurface] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    try {
      setCookieOpen(!window.localStorage.getItem(COOKIE_STORAGE_KEY));
    } catch {
      setCookieOpen(true);
    }

    const onCookieVisibility = (e: Event) => {
      const custom = e as CustomEvent<boolean>;
      setCookieOpen(Boolean(custom.detail));
    };
    window.addEventListener('etm:cookie-visibility', onCookieVisibility);
    return () => window.removeEventListener('etm:cookie-visibility', onCookieVisibility);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const syncSurface = () => {
      rafId = 0;
      const y = Math.max(0, window.scrollY);
      setIsExpanded(y > 320);

      const probeY = window.innerHeight - 64;
      const themedNodes = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let dark = false;
      for (let i = 0; i < themedNodes.length; i++) {
        const rect = themedNodes[i].getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          dark = themedNodes[i].dataset.navTheme === 'dark';
          break;
        }
      }
      setIsDarkSurface(dark);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncSurface);
    };

    syncSurface();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (!heroReady) return null;

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    lang === 'en'
      ? 'Hello ETM Indonesia, I have a question about management systems for my business.'
      : siteConfig.contact.whatsappMessage
  )}`;

  const label = lang === 'en' ? 'Questions? Chat with us' : 'Ada pertanyaan? Chat kami';
  const ariaLabel =
    lang === 'en' ? 'Chat with ETM Indonesia on WhatsApp' : 'Chat dengan ETM Indonesia via WhatsApp';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`fixed right-4 sm:right-6 z-40 inline-flex items-center justify-center rounded-full border font-sans text-[13.5px] font-medium transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3FF5] focus-visible:ring-offset-2 ${
        cookieOpen ? 'bottom-[176px] sm:bottom-[124px]' : 'bottom-5 sm:bottom-6'
      } ${
        isExpanded ? 'h-12 px-4 sm:px-5 gap-2.5' : 'h-12 w-12'
      } ${
        isDarkSurface
          ? 'border-white/15 bg-[#171524] text-white shadow-[0_12px_32px_rgba(0,0,0,0.48)] hover:border-[#9A7CFF]/60 hover:bg-[#1F1C31]'
          : 'border-[#14102B]/15 bg-white text-[#14102B] shadow-[0_10px_28px_rgba(20,16,43,0.12)] hover:border-[#6C3FF5]/50 hover:bg-[#FAF9FF]'
      }`}
    >
      {isExpanded && (
        <span className="hidden sm:inline whitespace-nowrap tracking-[-0.01em]">{label}</span>
      )}
      <svg
        className={`w-[20px] h-[20px] shrink-0 ${
          isDarkSurface ? 'text-[#B794F6]' : 'text-[#6C3FF5]'
        }`}
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </a>
  );
}
