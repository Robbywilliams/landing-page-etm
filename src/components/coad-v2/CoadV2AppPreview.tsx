'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanding } from '../LandingContext';
import { AppFrame, DOMAINS, SCREEN_PATH, loadScreen } from './CoadV2Frame';
import { scrollBelowNav, useCoadV2 } from './CoadV2Context';
import type { SimAction, SimEvent } from './coadV2Sim';

const COPY = {
  id: {
    title: 'Lihat tampilan COAD V2',
    intro:
      'Tampilan asli aplikasi COAD V2 dengan data demo. Buka tiap menunya, lalu coba sendiri check-in dan kasirnya.',
    frameTitle: 'Pratinjau aplikasi COAD V2',
    sidebarHint: 'Klik menu di sidebar untuk pindah layar',
    drawerHint: 'Buka menu di kiri atas layar untuk pindah halaman',
    tryLabel: 'Coba sendiri',
    tryIdle: 'Check-in dan kasir di layar ini bisa dipakai.',
    startCheckin: 'Coba check-in',
    startPos: 'Coba kasir',
    checkinActions: [
      { action: 'checkin-ok', label: 'Member aktif' },
      { action: 'checkin-cooldown', label: 'Masih jeda check-in' },
      { action: 'checkin-expired', label: 'Membership habis' },
    ] as { action: SimAction; label: string }[],
    posActions: [
      { action: 'pos-fill', label: 'Isi keranjang' },
      { action: 'pos-pay', label: 'Buka pembayaran' },
    ] as { action: SimAction; label: string }[],
    checkinPrompt: 'Pilih kondisi member, atau ketik nama di kolom scanner.',
    posPrompt: 'Klik produk di layar, atau mulai dari contoh keranjang.',
    events: {
      'popup-ok': 'Lolos aturan check-in. Presensi tercatat otomatis bila petugas tidak menekan apa pun.',
      'popup-cooldown': 'Ditolak karena belum lewat 2 jam. Jam check-in berikutnya langsung terlihat.',
      'popup-expired': 'Ditolak karena membership habis. Petugas bisa langsung lanjut ke perpanjangan.',
      'checked-in': 'Tercatat di Log Presensi. Di aplikasi asli, layar lain ikut berubah tanpa muat ulang.',
      'cart-filled': 'Keranjang terisi dan total dihitung otomatis.',
      'payment-open': 'Pilih uang yang diterima, kembalian langsung dihitung.',
      paid: 'Struk terbit dan stok berkurang. Transaksinya juga masuk ke Riwayat Kasir.',
    } as Record<SimEvent, string>,
    caption: 'Data demo. Nama member, produk, dan angka di atas bukan data gym sungguhan. Percobaan Anda tidak disimpan.',
  },
  en: {
    title: 'See COAD V2 in action',
    intro:
      'The real COAD V2 app with demo data. Open any menu, then try the check-in and cashier yourself.',
    frameTitle: 'COAD V2 app preview',
    sidebarHint: 'Use the sidebar menu to switch screens',
    drawerHint: 'Open the menu at the top left of the screen to switch pages',
    tryLabel: 'Try it',
    tryIdle: 'Check-in and the cashier work on this screen.',
    startCheckin: 'Try check-in',
    startPos: 'Try the cashier',
    checkinActions: [
      { action: 'checkin-ok', label: 'Active member' },
      { action: 'checkin-cooldown', label: 'Within cooldown' },
      { action: 'checkin-expired', label: 'Expired membership' },
    ] as { action: SimAction; label: string }[],
    posActions: [
      { action: 'pos-fill', label: 'Fill the cart' },
      { action: 'pos-pay', label: 'Open payment' },
    ] as { action: SimAction; label: string }[],
    checkinPrompt: 'Pick a member condition, or type a name in the scanner field.',
    posPrompt: 'Click products on the screen, or start from a sample cart.',
    events: {
      'popup-ok': 'Passes the check-in rules. Attendance is recorded on its own if staff press nothing.',
      'popup-cooldown': 'Refused, because two hours have not passed. The next allowed time is shown.',
      'popup-expired': 'Refused, because the membership has ended. Staff can go straight to renewal.',
      'checked-in': 'Added to the attendance log. In the real app, other screens update without a reload.',
      'cart-filled': 'The cart is filled and the total is worked out automatically.',
      'payment-open': 'Pick the cash received and the change is worked out right away.',
      paid: 'The receipt is issued and stock goes down. The sale also appears in Cashier History.',
    } as Record<SimEvent, string>,
    caption: 'Demo data. The member names, products, and figures above are not from a real gym, and nothing you try is saved. The app itself is in Indonesian.',
  },
};

const DEMO_BUTTON =
  'inline-flex h-11 items-center rounded-[8px] border border-[#3F3F46] bg-[#18181B] px-3 text-[12.5px] font-medium text-[#F4F4F5] transition-[background-color,border-color,transform] duration-150 hover:border-[#FB923C] hover:bg-[#27272A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB923C] md:h-9';

export default function CoadV2AppPreview() {
  const { lang } = useLanding();
  const { activeScreen, setActiveScreen, demo, runDemo } = useCoadV2();
  const copy = COPY[lang];

  const [simEvent, setSimEvent] = useState<SimEvent | null>(null);
  useEffect(() => setSimEvent(null), [activeScreen]);

  // Exactly one frame may be mounted: the flows inside it share one demo state.
  const [isWide, setIsWide] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsWide(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // The dialog opens in the middle of the screen, so bring the whole screen into view first.
  const screenRef = useRef<HTMLDivElement>(null);
  const startDemo = (action: SimAction) => {
    runDemo(action);
    // Measure after the buttons above the screen have re-rendered.
    window.setTimeout(() => {
      const el = screenRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const room = window.innerHeight - 64 - rect.height;
      if (rect.bottom > window.innerHeight) scrollBelowNav(el, Math.max(8, room - 8));
    }, 60);
  };

  const actions = activeScreen === 'checkin' ? copy.checkinActions : activeScreen === 'kasir' ? copy.posActions : null;
  const prompt = activeScreen === 'checkin' ? copy.checkinPrompt : activeScreen === 'kasir' ? copy.posPrompt : copy.tryIdle;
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
      { rootMargin: '400px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="tampilan" data-nav-theme="light" className="v2-surface v2-surface--preview scroll-mt-16 border-t py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div data-v2-reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#18181B] sm:text-[34px]">
            {copy.title}
          </h2>
          <p className="max-w-[480px] text-[14px] leading-relaxed text-[#52525B] sm:text-[15px] md:text-right">{copy.intro}</p>
        </div>

        <div
          id="coad-v2-preview-panel"
          data-v2-preview-frame
          className="mt-8 overflow-hidden rounded-[18px] border border-[#27272A] bg-[#18181B] p-1.5 shadow-[0_28px_64px_-32px_rgba(24,24,27,0.38)] sm:mt-10 sm:p-2"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 px-2.5 pb-2.5 pt-1.5 text-[12px] text-[#A1A1AA]">
            <span className="rounded-[5px] bg-[#27272A] px-2 py-0.5 font-mono text-[#F4F4F5]">
              coad-v2{SCREEN_PATH[activeScreen]}
            </span>
            <span className="md:hidden">{copy.drawerHint}</span>
            <span className="hidden md:inline">{copy.sidebarHint}</span>
          </div>

          {/* Shortcuts into the working check-in and POS flows */}
          <div className="mb-1.5 flex flex-col gap-2.5 rounded-[12px] border border-[#27272A] bg-[#111111] px-3 py-3 sm:mb-2 md:min-h-[58px] md:flex-row md:items-center md:gap-4 md:py-2">
            <div role="group" aria-label={copy.tryLabel} className="flex shrink-0 flex-wrap items-center gap-2">
              <span className="mr-1 w-full text-[12.5px] font-semibold text-white md:w-auto">{copy.tryLabel}</span>
              {actions ? (
                actions.map((a) => (
                  <button key={a.action} type="button" onClick={() => startDemo(a.action)} className={DEMO_BUTTON}>
                    {a.label}
                  </button>
                ))
              ) : (
                <>
                  <button type="button" onClick={() => startDemo('checkin-ok')} className={DEMO_BUTTON}>
                    {copy.startCheckin}
                  </button>
                  <button type="button" onClick={() => startDemo('pos-fill')} className={DEMO_BUTTON}>
                    {copy.startPos}
                  </button>
                </>
              )}
            </div>
            <p aria-live="polite" className="min-h-[38px] text-[12.5px] leading-[1.5] text-[#D4D4D8] md:min-h-0">
              {simEvent ? copy.events[simEvent] : prompt}
            </p>
          </div>

          <div ref={screenRef} className="overflow-hidden rounded-[12px] bg-[#27272A]/40">
            {isWide === null ? (
              <div className="aspect-[390/720] w-full bg-white md:aspect-[1440/900]" />
            ) : (
              <AppFrame
                key={isWide ? 'desktop' : 'phone'}
                screen={activeScreen}
                onNavigate={setActiveScreen}
                width={isWide ? 1440 : 390}
                height={isWide ? 900 : 720}
                title={copy.frameTitle}
                demo={demo}
                onSimEvent={setSimEvent}
              />
            )}
          </div>
        </div>
        <p className="mt-3 text-[12.5px] text-[#52525B]">{copy.caption}</p>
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
