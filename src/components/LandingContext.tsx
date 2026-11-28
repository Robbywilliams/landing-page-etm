'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';

export type Lang = 'id' | 'en';

interface LandingContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  heroReady: boolean;
  markHeroReady: () => void;
  isAnimationsPaused: boolean;
  toggleAnimationsPaused: () => void;
}

const LandingContext = createContext<LandingContextValue>({
  lang: 'id',
  setLang: () => {},
  heroReady: false,
  markHeroReady: () => {},
  isAnimationsPaused: false,
  toggleAnimationsPaused: () => {},
});

const LANG_STORAGE_KEY = 'etm_user_lang_pref';

export function LandingProvider({ children }: { children: React.ReactNode }) {
  // Always default strictly to 'id' on initial render
  const [lang, setLangState] = useState<Lang>('id');
  const [heroReady, setHeroReady] = useState(false);
  const [isAnimationsPaused, setIsAnimationsPaused] = useState(false);

  // Sync saved user preference on mount if explicitly chosen previously
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as Lang | null;
      if (saved === 'en' || saved === 'id') {
        setLangState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = 'id';
      }
    } catch {
      document.documentElement.lang = 'id';
    }
  }, []);

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      document.documentElement.lang = nextLang;
    } catch {
      // Storage access blocked or unavailable
    }
  }, []);

  const markHeroReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  const toggleAnimationsPaused = useCallback(() => {
    setIsAnimationsPaused((prev) => {
      const next = !prev;
      document.documentElement.setAttribute('data-animation-paused', next ? 'true' : 'false');
      return next;
    });
  }, []);

  // Guarantee hero reveals even if preloader fails or stalls
  useEffect(() => {
    const fallback = window.setTimeout(() => {
      setHeroReady(true);
    }, 3600);
    return () => window.clearTimeout(fallback);
  }, []);

  return (
    <LandingContext.Provider
      value={{ lang, setLang, heroReady, markHeroReady, isAnimationsPaused, toggleAnimationsPaused }}
    >
      {children}
    </LandingContext.Provider>
  );
}

export function useLanding() {
  return useContext(LandingContext);
}
