'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';

export type Lang = 'id' | 'en';

interface LandingContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  heroReady: boolean;
  markHeroReady: () => void;
}

const LandingContext = createContext<LandingContextValue>({
  lang: 'id',
  setLang: () => {},
  heroReady: false,
  markHeroReady: () => {},
});

export function LandingProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('id');
  const [heroReady, setHeroReady] = useState(false);

  const markHeroReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  // Guarantee hero reveals even if preloader fails or stalls.
  useEffect(() => {
    const fallback = window.setTimeout(() => {
      setHeroReady(true);
    }, 3600);
    return () => window.clearTimeout(fallback);
  }, []);

  return (
    <LandingContext.Provider value={{ lang, setLang, heroReady, markHeroReady }}>
      {children}
    </LandingContext.Provider>
  );
}

export function useLanding() {
  return useContext(LandingContext);
}
