/*
 * Mobile navigation drawer for the COAD V2 preview iframe, mirroring renderMobileDrawer in the COAD V2 AppLayout.
 * Quick search and the WhatsApp page are left out because the preview has no screens for them.
 */

import { DOMAIN_OF, SCREEN_PATH, type Domain, type ScreenKey } from './CoadV2Frame';

const ICONS = {
  home: 'm2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25',
  qr: 'M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z',
  users: 'M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z',
  archive: 'm20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z',
  card: 'M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z',
  id: 'M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z',
  bookmark: 'M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9',
  banknotes: 'M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z',
  cart: 'M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z',
  receipt: 'm9 14.25 6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185ZM9.75 9h.008v.008H9.75V9Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 4.5h.008v.008h-.008V13.5Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z',
  cube: 'm21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9',
  clipboard: 'M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z',
  chart: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z',
  table: 'M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 1.5v-1.5m0 0c0-.621.504-1.125 1.125-1.125m0 0h7.5',
  cog: 'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  shield: 'M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z',
  book: 'M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25',
  close: 'M6 18 18 6M6 6l12 12',
  chevron: 'm19.5 8.25-7.5 7.5-7.5-7.5',
};

type IconName = keyof typeof ICONS;

interface Item {
  label: string;
  screen: ScreenKey;
  icon: IconName;
  section?: string;
}

const MENU: { id: Domain; title: string; icon: IconName; items: Item[] }[] = [
  { id: 'beranda', title: 'Beranda', icon: 'home', items: [{ label: 'Beranda', screen: 'beranda', icon: 'home' }] },
  { id: 'checkin', title: 'Check-in', icon: 'qr', items: [{ label: 'Check-in', screen: 'checkin', icon: 'qr' }] },
  {
    id: 'membership',
    title: 'Membership',
    icon: 'users',
    items: [
      { label: 'Data Member', screen: 'membership', icon: 'users', section: 'Member' },
      { label: 'Paket Membership', screen: 'membership-packages', icon: 'archive', section: 'Paket Membership' },
      { label: 'Riwayat Membership', screen: 'membership-transactions', icon: 'card', section: 'Paket Membership' },
    ],
  },
  {
    id: 'pt',
    title: 'Personal Trainer',
    icon: 'id',
    items: [
      { label: 'Data Coach', screen: 'pt', icon: 'id', section: 'Coach' },
      { label: 'Add-on', screen: 'class-types', icon: 'bookmark', section: 'Add-on' },
      { label: 'Riwayat Add-on', screen: 'session-transactions', icon: 'banknotes', section: 'Add-on' },
    ],
  },
  {
    id: 'kasir',
    title: 'Kasir',
    icon: 'cart',
    items: [
      { label: 'Kasir POS', screen: 'kasir', icon: 'cart', section: 'Penjualan' },
      { label: 'Riwayat Kasir', screen: 'pos-transactions', icon: 'receipt', section: 'Penjualan' },
    ],
  },
  {
    id: 'produk',
    title: 'Produk &amp; Stok',
    icon: 'cube',
    items: [
      { label: 'Produk &amp; Stok', screen: 'produk', icon: 'cube', section: 'Inventaris' },
      { label: 'Cek Stok (Opname)', screen: 'stock-opnames', icon: 'clipboard', section: 'Inventaris' },
    ],
  },
  {
    id: 'laporan',
    title: 'Laporan',
    icon: 'chart',
    items: [
      { label: 'Laporan Transaksi', screen: 'laporan', icon: 'chart', section: 'Keuangan' },
      { label: 'Laporan Presensi', screen: 'check-in-report', icon: 'table', section: 'Kehadiran' },
    ],
  },
  {
    id: 'sistem',
    title: 'Sistem',
    icon: 'cog',
    items: [
      { label: 'Pengaturan', screen: 'sistem', icon: 'cog', section: 'Konfigurasi' },
      { label: 'Riwayat Aktivitas', screen: 'audit-logs', icon: 'shield', section: 'Keamanan' },
      { label: 'Panduan Sistem', screen: 'knowledge', icon: 'book', section: 'Bantuan' },
    ],
  },
];

const icon = (name: IconName, cls: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" class="${cls}"><path stroke-linecap="round" stroke-linejoin="round" d="${ICONS[name]}"></path></svg>`;

const IDLE = 'font-medium text-zinc-600 hover:bg-[#F5F4EF] hover:text-zinc-900';
const ACTIVE = 'bg-[#EDEAE2] font-semibold text-zinc-900';

export function attachDrawer(doc: Document, screen: ScreenKey, onNavigate: (screen: ScreenKey) => void) {
  const opener = doc.querySelector<HTMLElement>('button[aria-label="Buka Menu Navigasi"]');
  const app = doc.getElementById('coad-root');
  if (!opener || !app) return null;

  const activeDomain = DOMAIN_OF[screen];
  const openFolders = new Set<Domain>([activeDomain]);
  let root: HTMLElement | null = null;

  const link = (item: Item, title: string, single: boolean) => {
    const current = item.screen === screen;
    const box = single ? 'w-full gap-3 rounded-xl px-3 py-2' : 'gap-2.5 rounded-lg px-2.5 py-1.5';
    const size = single ? 'h-5 w-5' : 'h-4 w-4';
    return `<a href="${SCREEN_PATH[item.screen]}" data-nav="${item.screen}"${current ? ' aria-current="page"' : ''} class="flex min-h-[44px] items-center text-[14px] transition-colors ${box} ${current ? ACTIVE : IDLE}">${icon(item.icon, `${size} shrink-0 ${current ? 'text-zinc-900' : 'text-zinc-500'}`)}<span class="truncate">${title}</span></a>`;
  };

  const tree = (items: Item[]) => {
    const rows: string[] = [];
    items.forEach((item, i) => {
      const trunk =
        '<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-0 border-l-[1.5px] border-zinc-300/80"></span>';
      if (item.section !== items[i - 1]?.section) {
        rows.push(
          `<div class="relative pl-[18px] pb-1 pt-3">${trunk}<p class="px-2.5 text-[12px] font-medium text-zinc-500">${item.section}</p></div>`
        );
      }
      rows.push(
        `<div class="relative pl-[18px] py-px">${i < items.length - 1 ? trunk : ''}<span aria-hidden="true" class="pointer-events-none absolute left-0 top-0 h-1/2 w-2.5 rounded-bl-lg border-b-[1.5px] border-l-[1.5px] border-zinc-300/80"></span>${link(item, item.label, false)}</div>`
      );
    });
    return `<div class="mt-0.5 pb-1" style="margin-left:22px">${rows.join('')}</div>`;
  };

  const menu = () =>
    MENU.map((d) => {
      if (d.items.length === 1) return link(d.items[0], d.title, true);
      const open = openFolders.has(d.id);
      const active = d.id === activeDomain;
      return `<div><button type="button" data-folder="${d.id}" aria-expanded="${open}" class="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-[14px] transition-colors ${
        active ? 'font-semibold text-zinc-900 bg-[#F5F4EF]' : 'font-medium text-zinc-600 hover:bg-[#F5F4EF]/80 hover:text-zinc-900'
      }"><span class="flex min-w-0 items-center gap-3">${icon(d.icon, `h-5 w-5 shrink-0 ${active ? 'text-zinc-900' : 'text-zinc-500'}`)}<span class="truncate">${d.title}</span></span>${icon('chevron', `h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 ${open ? 'rotate-0' : '-rotate-90'}`)}</button>${open ? tree(d.items) : ''}</div>`;
    }).join('');

  const close = () => {
    root?.remove();
    root = null;
    app.inert = false;
    opener.setAttribute('aria-expanded', 'false');
    opener.focus({ preventScroll: true });
  };

  const open = () => {
    root = doc.createElement('div');
    root.className = 'fixed inset-0 z-50 lg:hidden';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Menu Navigasi');
    root.innerHTML = `<button type="button" data-close tabindex="-1" aria-label="Tutup menu" class="fixed inset-0 bg-zinc-950/45 cursor-default"></button><aside class="relative z-10 h-full w-80 max-w-[88vw] bg-white shadow-xl"><div class="flex h-full flex-col"><div class="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-zinc-200/80 px-3"><a href="/" data-nav="beranda" class="flex flex-1 min-w-0 items-center justify-between gap-2 rounded-xl border border-zinc-200/90 bg-white px-3 py-2 hover:bg-zinc-50"><img src="/coad-v2-preview/coad-logo-dark.png" alt="COAD" width="92" height="16" class="h-4 w-auto object-contain object-left shrink-0"><span class="h-2 w-2 shrink-0 rounded-full bg-[#15803D]" title="Online"></span></a><button type="button" data-close aria-label="Tutup menu navigasi" class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-zinc-600 hover:bg-zinc-100">${icon('close', 'h-5 w-5')}</button></div><nav aria-label="Navigasi menu COAD" class="flex-1 overflow-y-auto overscroll-none px-3 py-3 space-y-1">${menu()}</nav></div></aside>`;
    // The frame turns clicks on any menu name into navigation, so the drawer keeps its clicks to itself.
    root.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const el = (e.target as Element).closest<HTMLElement>('[data-close],[data-nav],[data-folder]');
      if (!el || !root) return;
      const folder = el.dataset.folder as Domain | undefined;
      if (folder) {
        if (!openFolders.delete(folder)) openFolders.add(folder);
        const nav = root.querySelector('nav');
        if (nav) nav.innerHTML = menu();
        root.querySelector<HTMLElement>(`[data-folder="${folder}"]`)?.focus({ preventScroll: true });
        return;
      }
      close();
      const next = el.dataset.nav as ScreenKey | undefined;
      if (next && next !== screen) onNavigate(next);
    });
    doc.body.append(root);
    app.inert = true;
    opener.setAttribute('aria-expanded', 'true');
    root.querySelector<HTMLElement>('aside [data-close]')?.focus({ preventScroll: true });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && root) close();
  };
  opener.setAttribute('aria-expanded', 'false');
  opener.addEventListener('click', open);
  doc.addEventListener('keydown', onKeyDown);

  return () => {
    opener.removeEventListener('click', open);
    doc.removeEventListener('keydown', onKeyDown);
    root?.remove();
    app.inert = false;
  };
}
