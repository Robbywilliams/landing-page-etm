'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import { ACTION_SCREEN, type ScreenKey } from './CoadV2Frame';
import type { SimAction } from './coadV2Sim';

export interface DemoRequest {
  action: SimAction;
  /** Increases on every request, so the same action can run twice in a row. */
  id: number;
}

interface CoadV2ContextValue {
  activeScreen: ScreenKey;
  setActiveScreen: (screen: ScreenKey) => void;
  openScreenInPreview: (screen: ScreenKey) => void;
  demo: DemoRequest | null;
  runDemo: (action: SimAction) => void;
}

const CoadV2Context = createContext<CoadV2ContextValue>({
  activeScreen: 'beranda',
  setActiveScreen: () => {},
  openScreenInPreview: () => {},
  demo: null,
  runDemo: () => {},
});

/** Scrolls an element to just below the 64 px navbar, through Lenis when it runs. */
export function scrollBelowNav(target: HTMLElement, gap = 0) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const win = window as unknown as {
    lenis?: { scrollTo: (top: number, opts?: { duration?: number }) => void };
  };
  // A number, not the element: for elements Lenis also subtracts scroll-padding and scroll-margin.
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64 - gap);
  if (!prefersReduced && win.lenis) win.lenis.scrollTo(top, { duration: 1.05 });
  else window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
}

export function CoadV2Provider({ children }: { children: React.ReactNode }) {
  const [activeScreen, setActiveScreen] = useState<ScreenKey>('beranda');
  const [demo, setDemo] = useState<DemoRequest | null>(null);

  const runDemo = useCallback((action: SimAction) => {
    setActiveScreen(ACTION_SCREEN[action]);
    setDemo((prev) => ({ action, id: (prev?.id ?? 0) + 1 }));
  }, []);

  const openScreenInPreview = useCallback((screen: ScreenKey) => {
    setActiveScreen(screen);
    const target = document.getElementById('tampilan');
    if (target) scrollBelowNav(target);
  }, []);

  return (
    <CoadV2Context.Provider value={{ activeScreen, setActiveScreen, openScreenInPreview, demo, runDemo }}>
      {children}
    </CoadV2Context.Provider>
  );
}

export function useCoadV2() {
  return useContext(CoadV2Context);
}
