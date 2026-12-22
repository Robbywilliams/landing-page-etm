/*
 * Working check-in and POS flows for the COAD V2 preview iframe.
 *
 * Markup, copy, and rules mirror CheckInPage, GlobalCheckInModal, PosPage, and PosReceiptModal in the COAD V2 frontend.
 * Members, visits, packages, and products match the demo seed the screens were captured from (21/12/2026).
 * Nothing is sent anywhere: the state lives in this module until the page is reloaded.
 */

import type { ScreenKey } from './CoadV2Frame';

export type SimAction = 'checkin-ok' | 'checkin-cooldown' | 'checkin-expired' | 'pos-fill' | 'pos-pay';
export type SimEvent =
  | 'popup-ok'
  | 'popup-cooldown'
  | 'popup-expired'
  | 'checked-in'
  | 'cart-filled'
  | 'payment-open'
  | 'paid';

const SIM_SCREENS: ScreenKey[] = ['checkin', 'kasir', 'pos-transactions'];

export interface SimHandle {
  run: (action: SimAction) => void;
  destroy: () => void;
}

interface SimOptions {
  onNavigate: (screen: ScreenKey) => void;
  onEvent: (event: SimEvent) => void;
}

interface Member {
  code: string;
  name: string;
  phone: string;
  pkg: string;
  daysLeft: number;
  visits: number;
  pt?: { coach: string; remaining: number; time?: string };
}

interface Sale {
  invoice: string;
  time: string;
  method: Method;
  items: { name: string; unit: string; price: number; qty: number }[];
  total: number;
  received: number | null;
}

type Method = 'cash' | 'qris' | 'transfer';

const DATE = '21/12/2026';
const COOLDOWN = 120;
const CLOCK_START = 12 * 60;
const EXPIRING_SOON = 7;
const LOW_STOCK = 10;

const MEMBERS: Member[] = [
  { code: 'M-0010', name: 'Putri Kartika', phone: '081234567010', pkg: '-', daysLeft: 0, visits: 0 },
  { code: 'M-0009', name: 'Hendra Gunawan', phone: '081234567009', pkg: '-', daysLeft: 0, visits: 0 },
  { code: 'M-0008', name: 'Dewi Lestari', phone: '081234567008', pkg: 'Mahasiswa / Pelajar', daysLeft: 6, visits: 2 },
  { code: 'M-0007', name: 'Reza Mahendra', phone: '081234567007', pkg: 'Regular Bulanan', daysLeft: 3, visits: 2 },
  { code: 'M-0006', name: 'Nabila Azzahra', phone: '081234567006', pkg: 'Regular Bulanan', daysLeft: 1, visits: 3 },
  { code: 'M-0005', name: 'Farhan Maulana', phone: '081234567005', pkg: 'Mahasiswa / Pelajar', daysLeft: 28, visits: 3 },
  { code: 'M-0004', name: 'Clara Wijaya', phone: '081234567004', pkg: 'Couple Bulanan', daysLeft: 25, visits: 4 },
  {
    code: 'M-0003',
    name: 'Andi Pratama',
    phone: '081234567003',
    pkg: 'Couple Bulanan',
    daysLeft: 25,
    visits: 4,
    pt: { coach: 'Coach Dimas Wijaya', remaining: 3 },
  },
  {
    code: 'M-0002',
    name: 'Siti Rahmawati',
    phone: '081234567002',
    pkg: 'Presale 3+1 Bulan',
    daysLeft: 105,
    visits: 4,
    pt: { coach: 'Coach Nadia Putri', remaining: 10, time: '19.00' },
  },
  {
    code: 'M-0001',
    name: 'Budi Santoso',
    phone: '081234567001',
    pkg: 'Regular Bulanan',
    daysLeft: 20,
    visits: 4,
    pt: { coach: 'Coach Raka Pratama', remaining: 6 },
  },
];

const PRODUCTS = [
  { sku: 'DRK-001', name: 'Air Mineral 600ml', category: 'Minuman', price: 6000, stock: 48, unit: 'Botol' },
  { sku: 'EQP-001', name: 'Handuk Latihan Microfiber', category: 'Perlengkapan', price: 45000, stock: 9, unit: 'Pcs' },
  { sku: 'DRK-002', name: 'Minuman Isotonik 500ml', category: 'Minuman', price: 10000, stock: 24, unit: 'Botol' },
  { sku: 'SUP-002', name: 'Pre-Workout Shot', category: 'Suplemen', price: 25000, stock: 15, unit: 'Botol' },
  { sku: 'SUP-001', name: 'Whey Isolate Sachet 35g', category: 'Suplemen', price: 28000, stock: 4, unit: 'Sachet' },
  { sku: 'EQP-002', name: 'Wrist Wrap Pro', category: 'Perlengkapan', price: 85000, stock: 3, unit: 'Pcs' },
];

// Shared by every screen so a check-in or sale is still there after switching menus.
const session = {
  clock: CLOCK_START,
  lastCheckIn: new Map<string, number>([
    ['M-0002', 7 * 60 + 25],
    ['M-0003', 8 * 60 + 10],
    ['M-0004', 8 * 60 + 12],
    ['M-0005', 10 * 60 + 30],
    ['M-0006', 11 * 60 + 15],
  ]),
  newCheckIns: [] as { member: Member; at: number }[],
  sold: new Map<string, number>(),
  sales: [] as Sale[],
  cart: new Map<string, number>(),
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
const time = (min: number) =>
  `${String(Math.floor(min / 60) % 24).padStart(2, '0')}.${String(min % 60).padStart(2, '0')}`;
const dots = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const rupiah = (n: number) => `Rp ${dots(n)}`;
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

const ICONS = {
  clock: 'M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  xCircle: 'm9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  pause: 'M15.75 5.25v13.5m-7.5-13.5v13.5',
  play: 'M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z',
  check: 'M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  alert: 'M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z',
  arrow: 'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3',
  trash:
    'm14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0',
  minus: 'M5 12h14',
  plus: 'M12 4.5v15m7.5-7.5h-15',
  close: 'M6 18 18 6M6 6l12 12',
  cart: 'M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z',
  cash: 'M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z',
  qr: 'M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z',
};

const icon = (name: keyof typeof ICONS, cls: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" class="${cls}"><path stroke-linecap="round" stroke-linejoin="round" d="${ICONS[name]}"></path></svg>`;

// Button.tsx variants and sizes.
const BTN =
  'inline-flex items-center justify-center font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-150 disabled:opacity-50 select-none whitespace-nowrap';
const BRAND_HOVER =
  'enabled:hover:bg-[#EA580C] enabled:hover:border-[#EA580C] enabled:hover:text-white enabled:hover:shadow-[3px_3px_0_0_#18181B] enabled:active:shadow-[1px_1px_0_0_#18181B]';
const VARIANT = {
  primary: `bg-zinc-900 text-white border border-zinc-900 disabled:bg-zinc-200 disabled:text-zinc-500 disabled:border-zinc-200 ${BRAND_HOVER}`,
  secondary:
    'bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-50 hover:text-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.02)]',
  accent: `bg-[#C2410C] text-white border border-[#C2410C] ${BRAND_HOVER}`,
  danger: 'bg-red-50 text-[#B91C1C] border border-red-200 hover:bg-red-100',
};
const SIZE = {
  sm: 'min-h-[44px] sm:min-h-[32px] px-3.5 sm:px-3 py-1.5 text-[13px] sm:text-xs gap-1.5 rounded-lg',
  md: 'min-h-[44px] sm:min-h-[38px] px-4 py-2 text-sm gap-2 rounded-lg',
  lg: 'min-h-[48px] sm:min-h-[46px] px-5 py-2.5 text-sm gap-2 rounded-xl',
};

function button(
  label: string,
  sim: string,
  o: { variant?: keyof typeof VARIANT; size?: keyof typeof SIZE; cls?: string; disabled?: boolean } = {}
) {
  return `<button type="button" data-sim="${sim}" class="${BTN} ${VARIANT[o.variant ?? 'primary']} ${SIZE[o.size ?? 'md']} ${o.cls ?? ''}"${o.disabled ? ' disabled' : ''}>${label}</button>`;
}

// Modal.tsx shell.
function modal(o: { title: string; body: string; width: string; subtitle?: string; footer?: string; header?: boolean; cls?: string }) {
  const header =
    o.header === false
      ? ''
      : `<div class="flex items-start justify-between gap-4 border-b border-zinc-200/80 px-4 py-3.5 sm:px-5"><div class="min-w-0"><h3 class="text-base font-semibold text-zinc-900">${o.title}</h3>${
          o.subtitle ? `<p class="mt-0.5 text-xs text-zinc-600">${o.subtitle}</p>` : ''
        }</div><button type="button" data-sim="close" aria-label="Tutup ${o.title}" class="inline-flex min-h-[42px] min-w-[42px] sm:min-h-[38px] sm:min-w-[38px] items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900">${icon('close', 'h-5 w-5')}</button></div>`;
  const footer = o.footer
    ? `<div class="flex flex-wrap items-center justify-end gap-2 border-t border-zinc-200/80 bg-[#F7F7F8] px-4 py-3 sm:px-5 sm:pb-3">${o.footer}</div>`
    : '';
  return `<div class="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5" role="dialog" aria-modal="true" aria-label="${o.title}"><button type="button" data-sim="close" aria-label="Tutup dialog ${o.title}" tabindex="-1" class="fixed inset-0 bg-zinc-950/45 cursor-default"></button><div class="relative z-10 flex w-full max-h-[92dvh] flex-col overflow-hidden rounded-2xl border shadow-xl ${o.width} ${o.cls ?? 'border-zinc-200 bg-white'}">${header}<div class="flex-1 overflow-y-auto p-4 sm:p-5">${o.body}</div>${footer}</div></div>`;
}

type Block = { reason: string; kind: 'cooldown' | 'expired' } | null;

// getCheckInBlockReason: the cooldown is checked first, then the membership.
function blockReason(m: Member): Block {
  const last = session.lastCheckIn.get(m.code);
  if (last !== undefined && session.clock < last + COOLDOWN) {
    return {
      kind: 'cooldown',
      reason: `Sudah check-in pukul ${time(last)}. Bisa check-in lagi pukul ${time(last + COOLDOWN)}.`,
    };
  }
  if (m.daysLeft <= 0) return { kind: 'expired', reason: 'Membership tidak aktif atau sudah berakhir.' };
  return null;
}

function normalizeCode(term: string) {
  const match = term.trim().match(/^M?-?0*(\d{1,4})$/i);
  return match ? `M-${match[1].padStart(4, '0')}` : null;
}

function searchMembers(term: string) {
  const clean = term.trim();
  const lower = clean.toLowerCase();
  const code = normalizeCode(clean);
  const barePrefix = lower === 'm' || lower === 'm-';
  return MEMBERS.filter(
    (m) =>
      m.name.toLowerCase().includes(lower) ||
      m.phone.includes(clean) ||
      (!barePrefix && m.code.toLowerCase().includes(lower)) ||
      m.code === code
  );
}

export function attachSim(doc: Document, screen: ScreenKey, { onNavigate, onEvent }: SimOptions): SimHandle | null {
  if (!SIM_SCREENS.includes(screen)) return null;

  const layer = doc.createElement('div');
  const toasts = doc.createElement('div');
  toasts.setAttribute('aria-live', 'polite');
  doc.body.append(layer, toasts);

  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  };

  // Same look as the app's sonner toaster (top right, 68 px down).
  function toast(message: string, type: 'success' | 'error') {
    const tone = type === 'success' ? 'text-emerald-600' : 'text-red-600';
    toasts.innerHTML = `<div data-sonner-toaster class="coad-toaster" style="position:fixed;top:68px;right:20px;left:auto;width:min(356px,calc(100vw - 32px));z-index:60"><div data-sonner-toast data-styled="true" data-type="${type}" style="display:flex;border-radius:8px"><span data-icon>${icon(type === 'success' ? 'check' : 'alert', `h-5 w-5 ${tone}`)}</span><div data-title>${esc(message)}</div></div></div>`;
    const shown = toasts.firstElementChild;
    later(() => shown?.remove(), 4500);
  }

  const flow = screen === 'checkin' ? checkInFlow() : screen === 'kasir' ? posFlow() : historyFlow();

  const onClick = (e: Event) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-sim]');
    if (!el || (el as HTMLButtonElement).disabled) return;
    const [name, arg = ''] = (el.dataset.sim ?? '').split(':');
    flow.click(name, arg);
    // Rendering replaces the clicked button, so hand focus to its new copy or to the dialog that opened.
    if (!doc.contains(el)) {
      const same = `[data-sim="${el.dataset.sim}"]:not([disabled])`;
      const next =
        layer.querySelector<HTMLElement>(same) ??
        layer.querySelector<HTMLElement>('[data-sim]:not([tabindex]):not([disabled])') ??
        doc.querySelector<HTMLElement>(same);
      next?.focus({ preventScroll: true });
    }
  };
  const onInput = (e: Event) => flow.input?.(e.target as HTMLInputElement);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') flow.click('close', '');
    else flow.key?.(e);
  };
  doc.addEventListener('click', onClick);
  doc.addEventListener('input', onInput);
  doc.addEventListener('keydown', onKeyDown);

  return {
    run: (action) => flow.run?.(action),
    destroy: () => {
      flow.destroy?.();
      timers.forEach((id) => window.clearTimeout(id));
      doc.removeEventListener('click', onClick);
      doc.removeEventListener('input', onInput);
      doc.removeEventListener('keydown', onKeyDown);
      layer.remove();
      toasts.remove();
    },
  };

  interface Flow {
    click: (name: string, arg: string) => void;
    input?: (el: HTMLInputElement) => void;
    key?: (e: KeyboardEvent) => void;
    run?: (action: SimAction) => void;
    destroy?: () => void;
  }

  function checkInFlow(): Flow {
    const input = doc.getElementById('checkin-scan-input') as HTMLInputElement | null;
    const results = doc.createElement('div');
    input?.parentElement?.after(results);

    const firstRow = doc.querySelector<HTMLAnchorElement>('main a[href^="/members/"]');
    const list = firstRow?.parentElement ?? null;
    const rowTemplate = firstRow?.cloneNode(true) as HTMLElement | undefined;
    const title = Array.from(doc.querySelectorAll('main h2')).find((h) => h.textContent?.startsWith('Log Presensi'));
    const seededRows = list?.children.length ?? 0;

    let popup: Member | null = null;
    let seconds = 10;
    let paused = false;
    let ticker = 0;

    function addRow(member: Member, at: number) {
      if (!list || !rowTemplate) return;
      const row = rowTemplate.cloneNode(true) as HTMLElement;
      row.setAttribute('href', `/members/${Number(member.code.slice(2))}`);
      const [clock, , avatar] = Array.from(row.querySelectorAll('span'));
      const [name, meta] = Array.from(row.querySelectorAll('p'));
      if (clock) clock.textContent = time(at);
      if (avatar) avatar.textContent = initials(member.name);
      if (name) name.textContent = member.name;
      if (meta) meta.textContent = `${member.code} | Membership Gym`;
      list.prepend(row);
    }

    function updateCount() {
      if (title) title.textContent = `Log Presensi Hari Ini (${seededRows + session.newCheckIns.length})`;
    }

    session.newCheckIns.forEach((c) => addRow(c.member, c.at));
    updateCount();

    function renderResults() {
      const term = input?.value ?? '';
      const found = term.trim() ? searchMembers(term).slice(0, 8) : [];
      results.innerHTML = found.length
        ? `<div role="group" aria-label="Hasil pencarian member" class="divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200 bg-white">${found
            .map(
              (m) =>
                `<button type="button" data-sim="member:${m.code}" class="flex w-full min-h-[48px] flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-2.5 text-left hover:bg-zinc-50"><span class="text-sm font-semibold text-zinc-900">${m.name}</span><span class="font-mono text-xs text-zinc-600">${m.code} | ${m.phone}</span></button>`
            )
            .join('')}</div>`
        : '';
    }

    function stopTicker() {
      window.clearInterval(ticker);
      ticker = 0;
    }

    function close() {
      stopTicker();
      popup = null;
      layer.innerHTML = '';
      if (input) input.value = '';
      renderResults();
    }

    function confirm(auto: boolean) {
      if (!popup || blockReason(popup)) return;
      const member = popup;
      session.lastCheckIn.set(member.code, session.clock);
      session.newCheckIns.push({ member, at: session.clock });
      addRow(member, session.clock);
      session.clock += 1;
      updateCount();
      close();
      toast(`Check-in ${member.name} ${auto ? 'otomatis' : 'berhasil'} dicatat.`, 'success');
      onEvent('checked-in');
    }

    function renderCountdown() {
      if (!popup) return;
      const blocked = blockReason(popup) !== null;
      const bar = layer.querySelector<HTMLElement>('[data-bar]');
      const label = layer.querySelector<HTMLElement>('[data-countdown]');
      const toggle = layer.querySelector<HTMLElement>('[data-sim="pause"]');
      if (bar) bar.style.width = `${seconds * 10}%`;
      if (label) {
        label.textContent = paused
          ? 'Hitung mundur dijeda'
          : blocked
            ? `Tutup dalam ${seconds} detik`
            : `Otomatis check-in dalam ${seconds} detik`;
      }
      if (toggle) {
        toggle.innerHTML = paused
          ? `${icon('play', 'h-3.5 w-3.5')}<span>Lanjutkan</span>`
          : `${icon('pause', 'h-3.5 w-3.5')}<span>Jeda</span>`;
      }
    }

    function open(member: Member) {
      stopTicker();
      popup = member;
      seconds = 10;
      paused = false;
      const block = blockReason(member);
      const now = `${time(session.clock)} WIB`;
      const active = member.daysLeft > 0;
      const daysTone = block || !active ? 'text-[#B91C1C]' : member.daysLeft <= EXPIRING_SOON ? 'text-[#B45309]' : 'text-[#15803D]';
      const visits = member.visits + session.newCheckIns.filter((c) => c.member.code === member.code).length;
      const row = (label: string, value: string, cls: string) =>
        `<div class="flex items-center justify-between gap-3 py-2"><dt class="text-zinc-600">${label}</dt><dd class="${cls}">${value}</dd></div>`;
      const actions = !block
        ? button('Batal', 'close', { variant: 'secondary' }) + button('Konfirmasi Check-in', 'confirm', { variant: 'accent' })
        : block.kind === 'expired'
          ? button('Tutup', 'close', { variant: 'secondary' }) +
            button(`<span>Profil &amp; Perpanjang</span>${icon('arrow', 'h-4 w-4')}`, 'renew')
          : button('Tutup', 'close', { variant: 'secondary', cls: 'w-full' });

      layer.innerHTML = modal({
        title: 'Konfirmasi Check-in',
        width: 'max-w-lg',
        header: false,
        cls: 'border-orange-200 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,88,12,0.20),_transparent_58%),linear-gradient(155deg,_#FFFFFF_0%,_#FFFBF7_52%,_#FFEDD5_100%)] text-zinc-900',
        body: `<div class="space-y-5"><div class="flex items-center justify-between gap-2"><img src="/coad-v2-preview/coad-logo-dark.png" alt="COAD" width="104" height="18" class="h-[18px] w-auto object-contain object-left"><span class="inline-flex items-center gap-1.5 font-mono text-xs font-bold tabular-nums text-zinc-900">${icon('clock', 'h-3.5 w-3.5 text-[#C2410C]')}${now}</span></div>
<div class="flex flex-col sm:flex-row items-center sm:items-start gap-5"><div class="flex h-32 w-32 sm:h-36 sm:w-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-orange-100/70"><img src="/coad-v2-preview/default-avatar.svg" alt="Foto ${member.name}" width="144" height="144" class="h-full w-full object-cover"></div>
<div class="min-w-0 flex-1 w-full space-y-3"><div class="flex items-start justify-between gap-2"><div class="min-w-0"><h4 class="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 truncate">${member.name}</h4><p class="mt-0.5 font-mono text-xs font-semibold text-zinc-600">${member.code} · ${member.phone}</p></div><span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-tight whitespace-nowrap ${block ? 'border-red-200 bg-red-50 text-[#B91C1C]' : 'border-green-200 bg-green-50 text-[#15803D]'}">${block ? 'Ditolak' : 'Aktif'}</span></div>
<dl class="divide-y divide-orange-200/70 border-t border-orange-200/70 text-xs sm:text-sm">${row('Paket', member.pkg, 'font-semibold text-zinc-900 text-right truncate')}${row('Sisa Masa Aktif', active ? `${member.daysLeft} hari` : 'Habis', `font-bold tabular-nums ${daysTone}`)}${row('Bulan Ini', `${visits}x hadir`, 'font-semibold tabular-nums text-zinc-900')}${
          member.pt
            ? row(
                'Sesi PT / Kelas',
                `${member.pt.coach} · <span class="text-[#C2410C]">${member.pt.remaining} sesi</span>${member.pt.time ? ` · ${member.pt.time} WIB` : ''}`,
                'font-semibold text-zinc-900 text-right tabular-nums'
              )
            : ''
        }</dl></div></div>
${block ? `<div role="alert" class="flex items-center gap-2.5 rounded-xl border border-red-200 bg-[#FEF2F2] px-3.5 py-2.5">${icon('xCircle', 'h-5 w-5 shrink-0 text-[#B91C1C]')}<p class="text-xs font-medium text-[#991B1B]">${block.reason}</p></div>` : ''}
<div class="-mx-4 -mb-4 sm:-mx-5 sm:-mb-5 space-y-3 border-t border-orange-200/80 bg-white/80 px-4 py-4 sm:px-5"><div class="space-y-1.5"><div class="h-1 w-full overflow-hidden rounded-full bg-orange-200/80"><div data-bar class="h-full rounded-full transition-[width] duration-1000 ease-linear ${block ? 'bg-zinc-400' : 'bg-[#C2410C]'}" style="width:100%"></div></div><div class="flex items-center justify-between text-xs text-zinc-600"><button type="button" data-sim="pause" class="inline-flex items-center gap-1 font-medium text-zinc-800 hover:text-zinc-950"></button><span data-countdown class="tabular-nums"></span></div></div><div class="flex flex-col-reverse gap-2.5 ${block?.kind === 'cooldown' ? '' : 'sm:grid sm:grid-cols-2'}">${actions}</div></div></div>`,
      });
      renderCountdown();
      ticker = window.setInterval(() => {
        if (paused) return;
        seconds -= 1;
        if (seconds > 0) renderCountdown();
        else if (popup && !blockReason(popup)) confirm(true);
        else close();
      }, 1000);
      onEvent(block ? `popup-${block.kind}` : 'popup-ok');
    }

    return {
      click(name, arg) {
        if (name === 'member') {
          const member = MEMBERS.find((m) => m.code === arg);
          if (member) open(member);
        } else if (name === 'close' && popup) close();
        else if (name === 'confirm') confirm(false);
        else if (name === 'pause') {
          paused = !paused;
          renderCountdown();
        } else if (name === 'renew') {
          close();
          onNavigate('membership');
        }
      },
      input(el) {
        if (el === input) renderResults();
      },
      key(e) {
        if (e.key !== 'Enter' || e.target !== input) return;
        e.preventDefault();
        const term = input?.value.trim() ?? '';
        if (!term) return;
        const code = normalizeCode(term);
        const found = MEMBERS.find((m) => m.code === code) ?? searchMembers(term)[0];
        if (found) open(found);
        else toast(`Member dengan kode atau nama "${term}" tidak ditemukan.`, 'error');
      },
      run(action) {
        const wanted = action === 'checkin-ok' ? null : action === 'checkin-cooldown' ? 'cooldown' : 'expired';
        // Seeded order puts expired members first; try from M-0001 up instead.
        const member = [...MEMBERS].reverse().find((m) => (blockReason(m)?.kind ?? null) === wanted);
        if (member) open(member);
      },
      destroy: stopTicker,
    };
  }

  function posFlow(): Flow {
    const search = doc.getElementById('pos-search-input') as HTMLInputElement | null;
    const firstCard = doc.querySelector<HTMLElement>('main button.min-h-\\[108px\\]');
    const grid = firstCard?.parentElement ?? null;
    const catalog = grid?.parentElement ?? null;
    const gridClass = grid?.className ?? '';
    const cartHost = Array.from(doc.querySelectorAll('main h2'))
      .find((h) => h.textContent === 'Ringkasan Pembayaran')
      ?.closest('section')?.lastElementChild;
    const floating = doc.querySelector<HTMLElement>('main button[aria-label^="Buka keranjang"]');
    const tabs = Array.from(doc.querySelectorAll<HTMLButtonElement>('main [aria-label="Filter kategori produk"] button'));
    const indicator = doc.querySelector<HTMLElement>('main [aria-label="Filter kategori produk"] span[aria-hidden]');

    tabs.forEach((t) => (t.dataset.sim = `category:${t.textContent}`));
    if (floating) floating.dataset.sim = 'drawer';

    let category = 'Semua Produk';
    let view: 'none' | 'drawer' | 'payment' | 'receipt' = 'none';
    let method: Method = 'cash';
    let received = '';
    let phone = '';

    const cart = session.cart;
    const stockOf = (p: (typeof PRODUCTS)[number]) => p.stock - (session.sold.get(p.sku) ?? 0);
    const items = () => PRODUCTS.filter((p) => (cart.get(p.sku) ?? 0) > 0).map((p) => ({ ...p, qty: cart.get(p.sku) as number }));
    const total = () => items().reduce((sum, i) => sum + i.price * i.qty, 0);
    const count = () => items().reduce((sum, i) => sum + i.qty, 0);

    function setQty(sku: string, qty: number) {
      const product = PRODUCTS.find((p) => p.sku === sku);
      if (!product) return;
      const next = Math.min(qty, stockOf(product));
      if (next <= 0) cart.delete(sku);
      else cart.set(sku, next);
    }

    function card(p: (typeof PRODUCTS)[number]) {
      const qty = cart.get(p.sku) ?? 0;
      const stock = stockOf(p);
      const out = stock <= 0;
      const reached = out || qty >= stock;
      const tone = out
        ? 'bg-red-50 text-[#B91C1C] border-red-200'
        : stock <= LOW_STOCK
          ? 'bg-amber-50 text-[#92400E] border-amber-200'
          : 'bg-zinc-100 text-zinc-700 border-zinc-200/90';
      const look = qty
        ? 'border-[#C2410C] bg-orange-50/50'
        : out
          ? 'border-zinc-200/80 bg-zinc-50/80 cursor-not-allowed'
          : 'border-zinc-200/90 bg-white hover:border-zinc-300 hover:bg-zinc-50/60';
      return `<button type="button" data-sim="add:${p.sku}"${reached ? ' disabled' : ''} class="relative flex min-h-[108px] flex-col justify-between rounded-xl border p-3 sm:p-3.5 text-left transition-colors ${look}${!out && reached ? ' opacity-60 cursor-not-allowed' : ''}"><div class="${out ? 'opacity-35 select-none' : ''}"><p class="font-mono text-[11px] text-zinc-500">${p.sku}</p><p class="mt-0.5 text-sm font-semibold text-zinc-900 leading-snug">${p.name}</p></div><div class="mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-zinc-100 pt-2${out ? ' opacity-35 select-none' : ''}"><span class="text-sm font-bold text-zinc-900 tabular-nums">${rupiah(p.price)}</span><span class="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-tight whitespace-nowrap font-mono ${tone}">Stok: ${stock}</span></div>${
        out
          ? '<div aria-hidden="true" class="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden rounded-xl"><div class="pos-stamp-distressed -rotate-6 bg-[#DC2626]/80 p-[3px] opacity-85 shadow-sm select-none"><div class="border-[1.5px] border-white/90 px-3.5 py-0.5"><span class="block text-[13px] sm:text-sm font-black uppercase tracking-[0.12em] leading-none text-white">Habis</span></div></div></div>'
          : ''
      }${qty ? `<span class="absolute -right-1.5 -top-1.5 flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-[#C2410C] px-1.5 text-xs font-bold text-white tabular-nums">${qty}</span>` : ''}</button>`;
    }

    function cartHtml() {
      const rows = items();
      const body = rows.length
        ? rows
            .map(
              (i) =>
                `<div class="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-2.5 space-y-2"><div class="flex items-start justify-between gap-2"><div class="min-w-0"><p class="text-xs font-semibold text-zinc-900 truncate">${i.name}</p><p class="text-[11px] text-zinc-600 tabular-nums">${i.unit} | ${rupiah(i.price)}</p></div><p class="text-xs font-bold text-zinc-900 tabular-nums whitespace-nowrap">${rupiah(i.price * i.qty)}</p></div><div class="flex items-center justify-between border-t border-zinc-200/80 pt-2"><div class="inline-flex items-center rounded-full border border-zinc-200 bg-white"><button type="button" data-sim="less:${i.sku}" aria-label="Kurangi ${i.name}" class="inline-flex min-h-[44px] sm:min-h-[36px] min-w-[36px] items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-l-full">${icon('minus', 'h-3.5 w-3.5')}</button><span class="w-7 text-center font-mono text-xs font-bold tabular-nums">${i.qty}</span><button type="button" data-sim="add:${i.sku}"${i.qty >= stockOf(i) ? ' disabled' : ''} aria-label="Tambah ${i.name}" class="inline-flex min-h-[44px] sm:min-h-[36px] min-w-[36px] items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-r-full disabled:opacity-40">${icon('plus', 'h-3.5 w-3.5')}</button></div><button type="button" data-sim="remove:${i.sku}" aria-label="Hapus ${i.name}" class="inline-flex min-h-[44px] sm:min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-red-700 hover:bg-red-50">${icon('trash', 'h-4 w-4')}</button></div></div>`
            )
            .join('')
        : `<div class="flex h-40 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200 bg-[#FAFAFA] p-4 text-center">${icon('cart', 'h-6 w-6 text-zinc-400')}<p class="mt-1.5 text-xs font-medium text-zinc-600">Keranjang masih kosong</p></div>`;
      return `<div class="flex h-full flex-col"><div class="flex items-center justify-between gap-2 border-b border-zinc-200/80 px-4 py-3"><span class="text-xs font-semibold text-zinc-700">${count()} item di keranjang</span><div class="flex items-center gap-1.5">${button(`${icon('trash', 'h-3.5 w-3.5')}<span>Kosongkan</span>`, 'clear', { variant: 'danger', size: 'sm', disabled: !rows.length })}<button type="button" data-sim="close" aria-label="Tutup keranjang" class="lg:hidden inline-flex min-h-[44px] sm:min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100">${icon('close', 'h-5 w-5')}</button></div></div><div class="flex-1 overflow-y-auto p-3.5 space-y-2">${body}</div><div class="border-t border-zinc-200/80 p-4 space-y-3"><div class="flex items-baseline justify-between"><span class="text-xs font-semibold uppercase tracking-wider text-zinc-600">Total Pembayaran</span><span class="text-2xl font-bold text-zinc-900 tabular-nums">${rupiah(total())}</span></div>${button(`${icon('cash', 'h-5 w-5')}<span>Bayar</span>`, 'pay', { size: 'lg', cls: 'w-full', disabled: !rows.length })}</div></div>`;
    }

    function quickCash(sum: number) {
      if (sum < 50000) return [50000, 100000, 150000];
      if (sum < 100000) return [100000, 150000, 200000];
      const step = sum >= 500000 ? 100000 : 50000;
      const next = Math.ceil((sum + 1) / step) * step;
      return [next, next + step, next + step * 2];
    }

    const payDisabled = () => method === 'cash' && (!received || Number(received) < total());

    function changeHtml() {
      if (!received) return '';
      const change = Number(received) - total();
      const tone = change >= 0 ? 'border-green-200 bg-green-50 text-[#15803D]' : 'border-red-200 bg-red-50 text-[#B91C1C]';
      return `<div class="flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-bold tabular-nums ${tone}"><span>${change >= 0 ? 'Kembalian:' : 'Kurang:'}</span><span>${rupiah(Math.abs(change))}</span></div>`;
    }

    function paymentHtml() {
      const sum = total();
      const methods = (
        [
          ['cash', 'Tunai', 'cash'],
          ['qris', 'QRIS', 'qr'],
          ['transfer', 'Transfer', 'check'],
        ] as const
      )
        .map(
          ([id, label, glyph]) =>
            `<button type="button" role="radio" aria-checked="${method === id}" data-sim="method:${id}" class="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors ${method === id ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'}">${icon(glyph, 'h-4 w-4')}<span>${label}</span></button>`
        )
        .join('');
      const quick = (amount: number, label: string) =>
        button(label, `cash:${amount}`, {
          size: 'sm',
          variant: Number(received) === amount ? 'primary' : 'secondary',
          cls: 'tabular-nums',
        });
      const cashPart = `<div class="space-y-3"><div><label for="pos-cash-received" class="block text-xs font-semibold text-zinc-800 mb-1.5">Jumlah Uang Diterima (Rp)</label><input id="pos-cash-received" type="text" inputmode="numeric" autocomplete="off" placeholder="Contoh: 50.000" value="${received ? dots(Number(received)) : ''}" class="w-full border border-zinc-200 bg-white text-zinc-900 placeholder-zinc-500 transition-colors focus:border-zinc-500 tabular-nums min-h-[44px] rounded-xl px-3.5 py-2 font-mono text-base font-bold"></div><div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${quick(sum, 'Uang Pas')}${quickCash(sum)
        .map((a) => quick(a, rupiah(a)))
        .join('')}</div><div data-change>${changeHtml()}</div></div>`;
      const proofPart = `<div class="space-y-1.5"><span class="block text-xs font-semibold text-zinc-800">Bukti ${method === 'qris' ? 'QRIS' : 'Transfer'} (Opsional)</span><p class="rounded-xl border border-dashed border-zinc-300 bg-[#FAFAFA] px-3 py-2.5 text-xs text-zinc-600">Unggah bukti tidak aktif di pratinjau ini.</p></div>`;
      return modal({
        title: 'Pembayaran Kasir POS',
        width: 'max-w-lg',
        body: `<div class="space-y-4"><div class="flex items-center justify-between rounded-xl border border-zinc-200 bg-[#F7F7F8] px-4 py-3.5"><span class="text-sm font-semibold text-zinc-700">Total Harus Dibayar</span><span class="text-2xl font-bold text-zinc-900 tabular-nums">${rupiah(sum)}</span></div><div class="space-y-2"><span class="block text-xs font-semibold text-zinc-800">Metode Pembayaran</span><div class="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Metode pembayaran POS">${methods}</div></div>${method === 'cash' ? cashPart : proofPart}<div class="space-y-1.5"><label for="pos-customer-phone" class="block text-xs font-semibold text-zinc-800">No. HP / WhatsApp Struk (Opsional)</label><input id="pos-customer-phone" type="tel" inputmode="numeric" autocomplete="off" placeholder="0812xxxxxxxx" value="${phone}" class="w-full min-h-[42px] sm:min-h-[38px] rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-500 transition-colors focus:border-zinc-500 tabular-nums"><p class="text-xs text-zinc-600">Jika diisi, tautan struk transaksi akan dikirim otomatis ke WhatsApp.</p></div>${button(`${icon('check', 'h-5 w-5')}<span>Konfirmasi Bayar ${rupiah(sum)}</span>`, 'checkout', { size: 'lg', cls: 'w-full', disabled: payDisabled() })}</div>`,
      });
    }

    function receiptHtml(sale: Sale) {
      const label = { cash: 'Tunai (Cash)', qris: 'QRIS', transfer: 'Transfer Bank' }[sale.method];
      const meta = (k: string, v: string) =>
        `<div class="grid grid-cols-[72px_10px_1fr]"><span>${k}</span><span>:</span><span class="tabular-nums">${v}</span></div>`;
      const line = (k: string, v: string) =>
        `<div class="flex justify-between text-[11px]"><span class="text-zinc-500">${k}</span><span class="font-semibold">${v}</span></div>`;
      return modal({
        title: 'Struk Kasir',
        subtitle: sale.invoice,
        width: 'max-w-md',
        footer: button('Tutup', 'close', { size: 'sm' }),
        body: `<article class="mx-auto max-w-[320px] rounded-xl border border-zinc-300 bg-white p-4 font-mono text-xs text-zinc-900"><div class="border-b border-dashed border-zinc-300 pb-3 text-center"><p class="text-sm font-bold tracking-tight">COAD Demo</p></div><div class="space-y-0.5 border-b border-dashed border-zinc-300 py-2.5 text-[11px]">${meta('Pelanggan', 'Umum')}${meta('Kasir', 'Admin')}${meta('Waktu', sale.time)}</div><div class="space-y-2 border-b border-dashed border-zinc-300 py-2.5">${sale.items
          .map(
            (i, idx) =>
              `<div class="space-y-0.5"><p class="font-semibold">${idx + 1}. ${i.name}</p><div class="flex justify-between pl-4 text-[11px] tabular-nums"><span>${i.qty} ${i.unit} x ${rupiah(i.price)}</span><span class="font-semibold">${rupiah(i.price * i.qty)}</span></div></div>`
          )
          .join('')}</div><div class="border-b border-dashed border-zinc-300 py-2 text-[11px] tabular-nums">Total QTY : ${sale.items.reduce((s, i) => s + i.qty, 0)}</div><div class="space-y-1 border-b border-dashed border-zinc-300 py-2.5 tabular-nums"><div class="flex justify-between text-xs font-bold"><span>Total</span><span>${rupiah(sale.total)}</span></div>${line('Metode', label)}${sale.received !== null ? line('Bayar', rupiah(sale.received)) + line('Kembali', rupiah(sale.received - sale.total)) : ''}</div><p class="pt-3 text-center text-[11px] leading-snug text-zinc-600">Terima kasih telah berlatih di COAD Demo.</p></article>`,
      });
    }

    function render() {
      const term = search?.value.trim().toLowerCase() ?? '';
      const visible = PRODUCTS.filter(
        (p) =>
          (category === 'Semua Produk' || p.category === category) &&
          (!term || p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term))
      );
      if (catalog) {
        catalog.innerHTML = visible.length
          ? `<div class="${gridClass}">${visible.map(card).join('')}</div>`
          : `<div class="flex flex-col items-center gap-3 px-4 py-10 text-center"><p class="text-sm font-semibold text-zinc-900">Tidak ada produk yang cocok</p><p class="text-xs text-zinc-600">Ubah kata kunci pencarian atau pilih kategori produk lain.</p>${button('Reset Filter', 'reset', { variant: 'secondary', size: 'sm' })}</div>`;
      }
      if (cartHost) cartHost.innerHTML = cartHtml();
      if (floating) {
        floating.setAttribute('aria-label', `Buka keranjang (${count()} item)`);
        floating.innerHTML = `${icon('cart', 'h-5 w-5')}<span>Keranjang</span>${count() ? `<span class="flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-[#C2410C] px-1.5 text-xs text-white tabular-nums">${count()}</span>` : ''}`;
      }
      tabs.forEach((t) => {
        const on = t.textContent === category;
        t.setAttribute('aria-pressed', String(on));
        t.classList.toggle('font-semibold', on);
        t.classList.toggle('text-zinc-900', on);
        t.classList.toggle('font-medium', !on);
        t.classList.toggle('text-[#57534E]', !on);
        if (on && indicator && t.offsetWidth) {
          indicator.style.width = `${t.offsetWidth}px`;
          indicator.style.transform = `translate3d(${t.offsetLeft}px, 0px, 0px)`;
        }
      });
      if (view === 'drawer') {
        layer.innerHTML = `<div class="fixed inset-0 z-50 lg:hidden flex flex-col justify-end" role="dialog" aria-modal="true" aria-label="Keranjang Belanja"><button type="button" data-sim="close" aria-label="Tutup keranjang" tabindex="-1" class="fixed inset-0 bg-zinc-950/45 cursor-default"></button><div class="relative z-10 flex flex-col max-h-[85dvh] rounded-t-2xl border-t border-zinc-200 bg-white overflow-hidden">${cartHtml()}</div></div>`;
      } else if (view === 'payment') {
        layer.innerHTML = paymentHtml();
      } else if (view === 'none') {
        layer.innerHTML = '';
      }
    }

    function checkout() {
      if (!count() || payDisabled()) return;
      const sale: Sale = {
        invoice: `POS-20261221-${String(session.sales.length + 3).padStart(4, '0')}`,
        time: `${DATE}, ${time(session.clock)} WIB`,
        method,
        items: items().map(({ name, unit, price, qty }) => ({ name, unit, price, qty })),
        total: total(),
        received: method === 'cash' ? Number(received) : null,
      };
      session.sales.push(sale);
      session.clock += 1;
      cart.forEach((qty, sku) => session.sold.set(sku, (session.sold.get(sku) ?? 0) + qty));
      cart.clear();
      received = '';
      phone = '';
      method = 'cash';
      view = 'receipt';
      render();
      layer.innerHTML = receiptHtml(sale);
      toast(`Transaksi ${sale.invoice} berhasil.`, 'success');
      onEvent('paid');
    }

    render();

    return {
      click(name, arg) {
        if (name === 'checkout') return checkout();
        if (name === 'add') setQty(arg, (cart.get(arg) ?? 0) + 1);
        else if (name === 'less') setQty(arg, (cart.get(arg) ?? 0) - 1);
        else if (name === 'remove') cart.delete(arg);
        else if (name === 'clear') cart.clear();
        else if (name === 'category') category = arg;
        else if (name === 'reset') {
          category = 'Semua Produk';
          if (search) search.value = '';
        } else if (name === 'drawer') view = 'drawer';
        else if (name === 'pay') view = 'payment';
        else if (name === 'method') method = arg as Method;
        else if (name === 'cash') received = arg;
        else if (name === 'close') {
          if (view === 'none') return;
          view = 'none';
        } else return;
        render();
      },
      input(el) {
        if (el === search) render();
        else if (el.id === 'pos-customer-phone') {
          phone = el.value.replace(/\D/g, '').slice(0, 15);
          el.value = phone;
        } else if (el.id === 'pos-cash-received') {
          received = el.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 9);
          el.value = received ? dots(Number(received)) : '';
          const change = layer.querySelector('[data-change]');
          const pay = layer.querySelector<HTMLButtonElement>('[data-sim="checkout"]');
          if (change) change.innerHTML = changeHtml();
          if (pay) pay.disabled = payDisabled();
        }
      },
      key(e) {
        if (e.key !== 'Enter' || e.target !== search || !search) return;
        e.preventDefault();
        const sku = search.value.trim().toUpperCase();
        if (!PRODUCTS.some((p) => p.sku === sku)) return;
        setQty(sku, (cart.get(sku) ?? 0) + 1);
        search.value = '';
        render();
      },
      run(action) {
        if (action === 'pos-fill' || !count()) {
          setQty('DRK-002', 2);
          setQty('EQP-001', 1);
        }
        const wantsDrawer = (doc.defaultView?.innerWidth ?? 1440) < 1024;
        view = action === 'pos-pay' ? 'payment' : wantsDrawer ? 'drawer' : 'none';
        render();
        onEvent(action === 'pos-pay' ? 'payment-open' : 'cart-filled');
      },
    };
  }

  // Sales made in the preview also show up in Riwayat Kasir.
  function historyFlow(): Flow {
    const firstRow = doc.querySelector<HTMLElement>('main tbody tr');
    const body = firstRow?.parentElement;
    if (firstRow && body && session.sales.length) {
      const template = firstRow.cloneNode(true) as HTMLElement;
      const seeded = body.children.length;
      session.sales.forEach((sale) => {
        const row = template.cloneNode(true) as HTMLElement;
        const cells = row.children;
        const [invoice, at] = Array.from(cells[0].querySelectorAll('p'));
        invoice.textContent = sale.invoice;
        at.textContent = sale.time;
        cells[1].innerHTML = `<div class="space-y-0.5 text-xs">${sale.items
          .map((i) => `<p>${i.name} <span class="text-zinc-600">(${i.qty}x)</span></p>`)
          .join('')}</div>`;
        const methodBadge = cells[2].querySelector('span');
        if (methodBadge) methodBadge.textContent = { cash: 'Tunai', qris: 'QRIS', transfer: 'Transfer' }[sale.method];
        const amount = cells[3].querySelector('span');
        if (amount) amount.textContent = rupiah(sale.total);
        body.prepend(row);
      });
      const n = seeded + session.sales.length;
      doc.querySelectorAll('main span').forEach((s) => {
        if (s.textContent === `1–${seeded} dari ${seeded}`) s.textContent = `1–${n} dari ${n}`;
        if (s.textContent === `Menampilkan ${seeded} dari ${seeded}`) s.textContent = `Menampilkan ${n} dari ${n}`;
      });
    }
    return { click: () => undefined };
  }
}
