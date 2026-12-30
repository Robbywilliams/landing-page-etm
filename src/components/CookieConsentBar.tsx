'use client';

import { useState, useEffect } from 'react';
import { useLanding } from './LandingContext';

const COOKIE_STORAGE_KEY = 'etm_cookie_consent_v1';

const COOKIE_COPY = {
  id: {
    ariaLabel: 'Pemberitahuan cookie',
    message:
      'Kami menggunakan cookie esensial untuk menjaga performa situs dan preferensi bahasa Anda.',
    reject: 'Tolak',
    accept: 'Terima',
  },
  en: {
    ariaLabel: 'Cookie notice',
    message:
      'We use essential cookies to maintain site performance and remember your language preference.',
    reject: 'Decline',
    accept: 'Accept',
  },
} as const;

export default function CookieConsentBar() {
  const { lang } = useLanding();
  const copy = COOKIE_COPY[lang];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
        window.dispatchEvent(new CustomEvent('etm:cookie-visibility', { detail: true }));
      }
    } catch {
      setVisible(true);
      window.dispatchEvent(new CustomEvent('etm:cookie-visibility', { detail: true }));
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // Storage disabled in private contexts; still dismiss for this session.
    }
    setVisible(false);
    window.dispatchEvent(new CustomEvent('etm:cookie-visibility', { detail: false }));
  };

  if (!visible) return null;

  return (
    <aside
      aria-label={copy.ariaLabel}
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-[480px] z-40 rounded-[16px] border border-[#14102B]/15 bg-white p-4 shadow-[0_14px_38px_rgba(14,10,32,0.12)] font-inter"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <p className="text-[13px] leading-relaxed text-[#525866]">
          {copy.message}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="inline-flex items-center justify-center rounded-[10px] border border-[#14102B]/15 hover:border-[#14102B] bg-white hover:bg-[#F5F5F8] px-3.5 min-h-[44px] text-[13px] font-medium text-[#14102B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3FF5] focus-visible:ring-offset-2"
          >
            {copy.reject}
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="inline-flex items-center justify-center rounded-[10px] bg-[#14102B] hover:bg-[#6C3FF5] px-4 min-h-[44px] text-[13px] font-semibold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3FF5] focus-visible:ring-offset-2"
          >
            {copy.accept}
          </button>
        </div>
      </div>
    </aside>
  );
}
