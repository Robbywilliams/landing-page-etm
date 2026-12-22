'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanding } from '../LandingContext';
import type { DemoRequest } from './CoadV2Context';
import type { SimAction, SimEvent, SimHandle } from './coadV2Sim';

/*
 * Shared COAD V2 screen registry and iframe renderer.
 *
 * public/coad-v2-preview/ holds:
 * - app.css: the compiled stylesheet of the COAD V2 frontend.
 * - screens/*.html: rendered markup of each page captured from COAD V2 running on its demo seed.
 */

export type ScreenKey =
  | 'beranda'
  | 'checkin'
  | 'membership'
  | 'membership-packages'
  | 'membership-transactions'
  | 'pt'
  | 'class-types'
  | 'session-transactions'
  | 'kasir'
  | 'pos-transactions'
  | 'produk'
  | 'stock-opnames'
  | 'laporan'
  | 'check-in-report'
  | 'sistem'
  | 'audit-logs'
  | 'knowledge';

export type Domain = 'beranda' | 'checkin' | 'membership' | 'pt' | 'kasir' | 'produk' | 'laporan' | 'sistem';

export const DOMAINS: Domain[] = ['beranda', 'checkin', 'membership', 'pt', 'kasir', 'produk', 'laporan', 'sistem'];

export const ROUTES: Record<string, ScreenKey> = {
  '/': 'beranda',
  '/check-in': 'checkin',
  '/members': 'membership',
  '/membership-packages': 'membership-packages',
  '/membership-transactions': 'membership-transactions',
  '/coaches': 'pt',
  '/class-types': 'class-types',
  '/session-transactions': 'session-transactions',
  '/pos': 'kasir',
  '/pos-transactions': 'pos-transactions',
  '/products': 'produk',
  '/stock-opnames': 'stock-opnames',
  '/reports/transactions': 'laporan',
  '/reports/check-ins': 'check-in-report',
  '/settings': 'sistem',
  '/audit-logs': 'audit-logs',
  '/knowledge': 'knowledge',
};

export const SCREEN_PATH: Record<ScreenKey, string> = {
  beranda: '/beranda',
  checkin: '/check-in',
  membership: '/members',
  'membership-packages': '/membership-packages',
  'membership-transactions': '/membership-transactions',
  pt: '/coaches',
  'class-types': '/class-types',
  'session-transactions': '/session-transactions',
  kasir: '/pos',
  'pos-transactions': '/pos-transactions',
  produk: '/products',
  'stock-opnames': '/stock-opnames',
  laporan: '/reports/transactions',
  'check-in-report': '/reports/check-ins',
  sistem: '/settings',
  'audit-logs': '/audit-logs',
  knowledge: '/knowledge',
};

export const GROUPS: Record<string, ScreenKey> = {
  Beranda: 'beranda',
  'Check-in': 'checkin',
  Membership: 'membership',
  'Personal Trainer': 'pt',
  Kasir: 'kasir',
  'Produk & Stok': 'produk',
  Laporan: 'laporan',
  Sistem: 'sistem',
};

export const DOMAIN_OF: Record<ScreenKey, Domain> = {
  beranda: 'beranda',
  checkin: 'checkin',
  membership: 'membership',
  'membership-packages': 'membership',
  'membership-transactions': 'membership',
  pt: 'pt',
  'class-types': 'pt',
  'session-transactions': 'pt',
  kasir: 'kasir',
  'pos-transactions': 'kasir',
  produk: 'produk',
  'stock-opnames': 'produk',
  laporan: 'laporan',
  'check-in-report': 'laporan',
  sistem: 'sistem',
  'audit-logs': 'sistem',
  knowledge: 'sistem',
};

export const ACTION_SCREEN: Record<SimAction, ScreenKey> = {
  'checkin-ok': 'checkin',
  'checkin-cooldown': 'checkin',
  'checkin-expired': 'checkin',
  'pos-fill': 'kasir',
  'pos-pay': 'kasir',
};

const screenCache = new Map<ScreenKey, Promise<string>>();

export function loadScreen(key: ScreenKey) {
  let p = screenCache.get(key);
  if (!p) {
    p = fetch(`/coad-v2-preview/screens/${key}.html`).then((r) => {
      if (!r.ok) throw new Error(`screen ${key}: ${r.status}`);
      return r.text();
    });
    p.catch(() => screenCache.delete(key));
    screenCache.set(key, p);
  }
  return p;
}

const FRAME_SRC = '/coad-v2-preview/frame.html';
const SLOW_LOAD_MS = 250;

const FRAME_COPY = {
  id: { loading: 'Memuat layar pratinjau...', failed: 'Layar pratinjau gagal dimuat.', retry: 'Muat ulang layar' },
  en: { loading: 'Loading preview screen...', failed: 'The preview screen could not be loaded.', retry: 'Reload screen' },
};

// Only one interactive frame is mounted at a time, but it remounts when the page crosses the phone breakpoint.
let lastDemoId = 0;

export type FrameProps = {
  screen: ScreenKey;
  onNavigate?: (key: ScreenKey) => void;
  /** CSS viewport of the app inside the frame. */
  width: number;
  height: number;
  /** Height of the visible crop, in app pixels. Defaults to the full height. */
  cropHeight?: number;
  interactive?: boolean;
  title: string;
  demo?: DemoRequest | null;
  onSimEvent?: (event: SimEvent) => void;
};

export function AppFrame({
  screen,
  onNavigate,
  width,
  height,
  cropHeight = height,
  interactive = true,
  title,
  demo = null,
  onSimEvent,
}: FrameProps) {
  const copy = FRAME_COPY[useLanding().lang];
  const outerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);
  const [doc, setDoc] = useState<Document | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const navRef = useRef(onNavigate);
  navRef.current = onNavigate;
  const eventRef = useRef(onSimEvent);
  eventRef.current = onSimEvent;
  const simRef = useRef<SimHandle | null>(null);
  const drawerRef = useRef<(() => void) | null>(null);
  const [shown, setShown] = useState<ScreenKey | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / width));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  const handleLoad = useCallback(() => {
    const d = frameRef.current?.contentDocument;
    if (!d || !d.URL.endsWith(FRAME_SRC)) return;
    if (!interactive) d.documentElement.classList.add('static');
    setDoc(d);
  }, [interactive]);

  useEffect(() => {
    const d = frameRef.current?.contentDocument;
    if (d && d.readyState === 'complete' && d.body && !doc) handleLoad();
  }, [doc, handleLoad]);

  // The previous screen stays up until the next one is ready, so switching between loaded screens never flashes.
  useEffect(() => {
    if (!doc) return;
    let cancelled = false;
    const slow = window.setTimeout(() => setStatus('loading'), SLOW_LOAD_MS);
    // The flows are only needed by the interactive preview, so static thumbnails never download them.
    Promise.all([
      loadScreen(screen),
      interactive ? import('./coadV2Sim') : null,
      interactive ? import('./coadV2Drawer') : null,
    ])
      .then(([html, sim, drawer]) => {
        if (cancelled) return;
        window.clearTimeout(slow);
        simRef.current?.destroy();
        drawerRef.current?.();
        doc.body.innerHTML = html;
        doc.documentElement.scrollTop = 0;
        doc.body.scrollTop = 0;
        simRef.current =
          sim?.attachSim(doc, screen, {
            onNavigate: (key) => navRef.current?.(key),
            onEvent: (event) => eventRef.current?.(event),
          }) ?? null;
        drawerRef.current = drawer?.attachDrawer(doc, screen, (key) => navRef.current?.(key)) ?? null;
        setShown(screen);
        setStatus('ready');
      })
      .catch(() => {
        window.clearTimeout(slow);
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
      window.clearTimeout(slow);
    };
  }, [doc, screen, interactive, attempt]);

  useEffect(
    () => () => {
      simRef.current?.destroy();
      simRef.current = null;
      drawerRef.current?.();
      drawerRef.current = null;
    },
    []
  );

  useEffect(() => {
    if (!demo || demo.id === lastDemoId || shown !== ACTION_SCREEN[demo.action] || !simRef.current) return;
    lastDemoId = demo.id;
    simRef.current.run(demo.action);
  }, [demo, shown]);

  useEffect(() => {
    if (!doc || !interactive) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;
      const link = target.closest('a[href]');
      const button = target.closest('button');
      if (link || button) e.preventDefault();
      let next: ScreenKey | undefined;
      if (link) {
        const href = link.getAttribute('href') || '';
        next = ROUTES[href.split(/[?#]/)[0]];
      } else if (button) {
        next = GROUPS[(button.textContent || '').trim()];
      }
      if (next) navRef.current?.(next);
    };
    const onSubmit = (e: Event) => e.preventDefault();
    doc.addEventListener('click', onClick);
    doc.addEventListener('submit', onSubmit);
    return () => {
      doc.removeEventListener('click', onClick);
      doc.removeEventListener('submit', onSubmit);
    };
  }, [doc, interactive]);

  return (
    <div
      ref={outerRef}
      className="relative w-full overflow-hidden bg-white"
      style={{ aspectRatio: `${width} / ${cropHeight}`, maxWidth: width }}
    >
      {status === 'loading' && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-white/85 text-[13px] font-medium text-[#52525B]"
        >
          {copy.loading}
        </div>
      )}
      {status === 'error' && (
        <div
          role="status"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#FAFAFA] p-6 text-center text-[13.5px] text-[#3F3F46]"
        >
          <p className="font-medium text-[#18181B]">{copy.failed}</p>
          <button
            type="button"
            onClick={() => setAttempt((n) => n + 1)}
            className="inline-flex h-11 items-center justify-center rounded-[8px] border border-[#D4D4D8] bg-white px-3.5 text-[13px] font-medium text-[#18181B] hover:bg-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
          >
            {copy.retry}
          </button>
        </div>
      )}
      <iframe
        ref={frameRef}
        title={title}
        src={FRAME_SRC}
        onLoad={handleLoad}
        loading="lazy"
        tabIndex={interactive ? 0 : -1}
        aria-hidden={interactive ? undefined : true}
        className={`absolute left-0 top-0 border-0 bg-white transition-opacity duration-200 ${
          shown ? 'opacity-100' : 'opacity-0'
        } ${interactive ? '' : 'pointer-events-none'}`}
        style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left' }}
      />
    </div>
  );
}
