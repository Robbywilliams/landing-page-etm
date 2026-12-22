'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanding } from '../LandingContext';

/*
 * COAD V2 preview, rendered from the real app.
 *
 * public/coad-v2-preview/ holds:
 * - app.css: the compiled stylesheet of the COAD V2 frontend (demo-coadv2/frontend, `vite build`).
 * - screens/*.html: the rendered markup of each page, captured from COAD V2 running locally on
 *   its demo seed (`cmd/seed -demo`, gym "COAD Demo"). Names, numbers, and dates are demo data.
 *
 * Each screen is shown in an iframe at the app's own viewport size, so the original CSS, the
 * 17px root font size, and the responsive breakpoints all apply exactly as in the app. To
 * refresh the screens after the app changes, capture them again the same way.
 */

type ScreenKey =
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

type Domain = 'beranda' | 'checkin' | 'membership' | 'pt' | 'kasir' | 'produk' | 'laporan' | 'sistem';

const DOMAINS: Domain[] = ['beranda', 'checkin', 'membership', 'pt', 'kasir', 'produk', 'laporan', 'sistem'];

// App routes (as linked in the app's own sidebar and buttons) to captured screens.
const ROUTES: Record<string, ScreenKey> = {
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

// Sidebar group buttons open their first page, as in the app.
const GROUPS: Record<string, ScreenKey> = {
  Beranda: 'beranda',
  'Check-in': 'checkin',
  Membership: 'membership',
  'Personal Trainer': 'pt',
  Kasir: 'kasir',
  'Produk & Stok': 'produk',
  Laporan: 'laporan',
  Sistem: 'sistem',
};

const DOMAIN_OF: Record<ScreenKey, Domain> = {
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

const screenCache = new Map<ScreenKey, Promise<string>>();
function loadScreen(key: ScreenKey) {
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

// A real file rather than srcdoc: SVG url(#id) references (chart gradient) only resolve
// reliably in every browser when the frame has its own document URL.
const FRAME_SRC = '/coad-v2-preview/frame.html';

type FrameProps = {
  screen: ScreenKey;
  onNavigate?: (key: ScreenKey) => void;
  /** CSS viewport of the app inside the frame. */
  width: number;
  height: number;
  /** Height of the visible crop, in app pixels. Defaults to the full height. */
  cropHeight?: number;
  interactive?: boolean;
  title: string;
};

function AppFrame({ screen, onNavigate, width, height, cropHeight = height, interactive = true, title }: FrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);
  const [doc, setDoc] = useState<Document | null>(null);
  const [ready, setReady] = useState(false);
  const navRef = useRef(onNavigate);
  navRef.current = onNavigate;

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
    // Skip the initial about:blank document the iframe has before frame.html arrives.
    if (!d || !d.URL.endsWith(FRAME_SRC)) return;
    if (!interactive) d.documentElement.classList.add('static');
    setDoc(d);
  }, [interactive]);

  // The iframe can finish loading before React attaches onLoad.
  useEffect(() => {
    const d = frameRef.current?.contentDocument;
    if (d && d.readyState === 'complete' && d.body && !doc) handleLoad();
  }, [doc, handleLoad]);

  useEffect(() => {
    if (!doc) return;
    let cancelled = false;
    setReady(false);
    loadScreen(screen)
      .then((html) => {
        if (cancelled) return;
        doc.body.innerHTML = html;
        doc.documentElement.scrollTop = 0;
        doc.body.scrollTop = 0;
        setReady(true);
      })
      .catch(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [doc, screen]);

  // Links and sidebar groups move between captured pages; every other control stays put.
  useEffect(() => {
    if (!doc) return;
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
  }, [doc]);

  return (
    <div
      ref={outerRef}
      className="relative w-full overflow-hidden bg-white"
      style={{ aspectRatio: `${width} / ${cropHeight}`, maxWidth: width }}
    >
      <iframe
        ref={frameRef}
        title={title}
        src={FRAME_SRC}
        onLoad={handleLoad}
        loading="lazy"
        tabIndex={interactive ? 0 : -1}
        aria-hidden={interactive ? undefined : true}
        className={`absolute left-0 top-0 border-0 bg-white transition-opacity duration-150 ${ready ? 'opacity-100' : 'opacity-0'} ${
          interactive ? '' : 'pointer-events-none'
        }`}
        style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left' }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ section */

const COPY = {
  id: {
    title: 'Lihat tampilan COAD V2',
    intro:
      'Ini tampilan asli aplikasi COAD V2 dengan data demo. Pilih menu, atau klik sidebar di dalam aplikasi untuk membuka sub-halamannya.',
    tabs: {
      beranda: 'Beranda',
      checkin: 'Check-in',
      membership: 'Membership',
      pt: 'Personal Trainer',
      kasir: 'Kasir',
      produk: 'Produk & Stok',
      laporan: 'Laporan',
      sistem: 'Sistem',
    } as Record<Domain, string>,
    tabsLabel: 'Menu COAD V2',
    frameTitle: 'Pratinjau aplikasi COAD V2',
    hints: {
      beranda: 'Pemasukan hari ini, presensi per jam, sumber pemasukan, dan member yang perlu dihubungi.',
      checkin: 'Scanner presensi untuk QR kartu, nama, kode, atau nomor HP, lengkap dengan log presensi hari ini.',
      membership: 'Daftar member dengan status masa aktif: aktif, segera berakhir, dan tidak aktif.',
      pt: 'Coach in-house dan freelance, skema gaji atau bagi hasil, klien aktif, jadwal, dan komisi yang belum dibayar.',
      kasir: 'Katalog produk dengan sisa stok, keranjang, dan pembayaran dalam satu layar.',
      produk: 'Master produk dengan HPP, harga jual, dan penanda stok menipis.',
      laporan: 'Rekap pemasukan per kategori dan metode bayar, komisi coach, dan rincian setiap transaksi.',
      sistem: 'Profil gym untuk kwitansi, plus aturan operasional seperti jeda check-in dan pengingat perpanjangan.',
    } as Record<Domain, string>,
    caption: 'Data demo. Nama member, produk, dan angka di atas bukan data gym sungguhan.',
  },
  en: {
    title: 'See COAD V2 in action',
    intro:
      'This is the real COAD V2 app with demo data. Pick a menu, or click the sidebar inside the app to open its sub-pages.',
    tabs: {
      beranda: 'Home',
      checkin: 'Check-in',
      membership: 'Membership',
      pt: 'Personal Trainer',
      kasir: 'Cashier',
      produk: 'Products & Stock',
      laporan: 'Reports',
      sistem: 'System',
    } as Record<Domain, string>,
    tabsLabel: 'COAD V2 menus',
    frameTitle: 'COAD V2 app preview',
    hints: {
      beranda: 'Today’s revenue, hourly attendance, revenue sources, and members to contact.',
      checkin: 'The attendance scanner for QR cards, names, codes, or phone numbers, with today’s check-in log.',
      membership: 'The member list with membership status: active, ending soon, and inactive.',
      pt: 'In-house and freelance coaches, salary or revenue-share schemes, active clients, schedules, and unpaid commissions.',
      kasir: 'The product catalog with remaining stock, the cart, and payment on one screen.',
      produk: 'The product master with cost price, selling price, and low-stock markers.',
      laporan: 'Revenue by category and payment method, coach commissions, and every transaction in detail.',
      sistem: 'The gym profile used on receipts, plus operating rules such as the check-in cooldown and renewal reminders.',
    } as Record<Domain, string>,
    caption: 'Demo data. The member names, products, and figures above are not from a real gym. The app itself is in Indonesian.',
  },
};

export default function CoadV2AppPreview() {
  const { lang } = useLanding();
  const copy = COPY[lang];
  const [screen, setScreen] = useState<ScreenKey>('beranda');
  const domain = DOMAIN_OF[screen];

  // Warm the cache for the menu pages once the section is near the screen.
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          DOMAINS.forEach((d) => loadScreen(d).catch(() => undefined));
          io.disconnect();
        }
      },
      { rootMargin: '400px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="tampilan" className="scroll-mt-16 border-t border-[#ECECEF] bg-[#F7F7F8] py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#18181B] sm:text-[34px]">
            {copy.title}
          </h2>
          <p className="max-w-[480px] text-[14px] leading-relaxed text-[#52525B] sm:text-[15px] md:text-right">{copy.intro}</p>
        </div>

        <div className="-mx-4 mt-8 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          <div role="tablist" aria-label={copy.tabsLabel} className="inline-flex gap-1 rounded-[12px] border border-[#E4E4E7] bg-white p-1">
            {DOMAINS.map((d) => (
              <button
                key={d}
                type="button"
                role="tab"
                id={`coad-v2-tab-${d}`}
                aria-selected={domain === d}
                aria-controls="coad-v2-preview-panel"
                onClick={() => setScreen(d)}
                className={`h-9 shrink-0 whitespace-nowrap rounded-[9px] px-3.5 text-[13.5px] font-medium transition-colors ${
                  domain === d ? 'bg-[#18181B] text-white' : 'text-[#3F3F46] hover:bg-[#F4F4F5]'
                } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2`}
              >
                {copy.tabs[d]}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-[#52525B]">{copy.hints[domain]}</p>

        <div
          id="coad-v2-preview-panel"
          role="tabpanel"
          aria-labelledby={`coad-v2-tab-${domain}`}
          className="mt-5 overflow-hidden rounded-[16px] border border-[#E4E4E7] bg-white shadow-[0_24px_48px_-28px_rgba(24,24,27,0.28)]"
        >
          <div className="hidden md:block">
            <AppFrame screen={screen} onNavigate={setScreen} width={1440} height={900} title={copy.frameTitle} />
          </div>
          <div className="md:hidden">
            <AppFrame screen={screen} onNavigate={setScreen} width={390} height={720} title={copy.frameTitle} />
          </div>
        </div>
        <p className="mt-3 text-[12.5px] text-[#71717A]">{copy.caption}</p>
      </div>
    </section>
  );
}

// Static Beranda screen for the homepage system card, cropped to 16:9 like the COAD V1 image.
export function CoadV2Thumbnail({ alt }: { alt: string }) {
  return (
    <div role="img" aria-label={alt} className="relative">
      <AppFrame screen="beranda" width={1440} height={900} cropHeight={810} interactive={false} title={alt} />
    </div>
  );
}
