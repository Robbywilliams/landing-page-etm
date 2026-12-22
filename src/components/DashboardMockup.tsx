'use client';

import React, { memo, useState, useMemo } from 'react';
import Image from 'next/image';
import { useLanding } from './LandingContext';

type TabType =
  | 'dashboard'
  | 'checkin'
  | 'members'
  | 'packages'
  | 'membership-transactions'
  | 'coaches'
  | 'addon'
  | 'addon-transactions'
  | 'pos'
  | 'pos-transactions'
  | 'products'
  | 'product-categories'
  | 'product-units'
  | 'stock-opname'
  | 'transaction-reports'
  | 'attendance-reports';

type TimeFilter = '7days' | '30days';

interface MemberItem {
  code: string;
  name: string;
  phone: string;
  status: string;
  package: string;
  statusType: 'active' | 'expiring' | 'expired';
}

interface PackageItem {
  name: string;
  subtitle?: string;
  type: string;
  price: string;
  duration: string;
  quota: string;
  priceLock: boolean;
  active: boolean;
}

interface MembershipTransactionItem {
  invoice: string;
  date: string;
  member: string;
  package: string;
  total: string;
  method: 'Transfer' | 'QRIS' | 'Tunai';
  status: 'Lunas';
}

interface CoachItem {
  id: string;
  name: string;
  type: string;
  specialization: string;
  phone: string;
  active: boolean;
}

interface AddonItem {
  id: string;
  name: string;
  category: 'Kelas' | 'Personal Training (PT)';
  quota: string;
  price: string;
  active: boolean;
}

interface AddonTransactionItem {
  invoice: string;
  date: string;
  member: string;
  sessionPackage: string;
  coach: string;
  total: string;
  method: 'Transfer' | 'QRIS' | 'Tunai';
  status: 'Lunas';
}

interface POSTransactionItem {
  invoice: string;
  date: string;
  total: string;
  method: 'Tunai' | 'QRIS' | 'Transfer';
  status: 'Lunas';
}

interface ProductListItem {
  id: string;
  name: string;
  price: string;
  stockText: string;
  stockType: 'normal' | 'low' | 'out';
  status: 'Aktif' | 'Nonaktif';
}

interface ProductCategoryItem {
  id: string;
  name: string;
  productCount: number;
}

interface ProductUnitItem {
  id: string;
  name: string;
  symbol: string;
}

interface StockOpnameItem {
  id: string;
  code: string;
  date: string;
  itemsCount: number;
  status: 'Draft' | 'Selesai';
}

interface ProductItem {
  id: string;
  name: string;
  price: number;
  formattedPrice: string;
  stock: number;
  category: 'all' | 'accessories' | 'drinks' | 'snacks' | 'supplements';
}

interface CartItem {
  product: ProductItem;
  qty: number;
}

interface CheckinItem {
  id: string;
  time: string;
  name: string;
  code: string;
  status: string;
}

function DashboardMockup({
  embeddedInFrame = false,
}: {
  embeddedInFrame?: boolean;
}) {
  const { lang } = useLanding();
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [trendFilter, setTrendFilter] = useState<TimeFilter>('7days');
  const [presensiFilter, setPresensiFilter] = useState<TimeFilter>('7days');
  const [showMembership, setShowMembership] = useState(true);
  const [showAddon, setShowAddon] = useState(true);
  const [showPos, setShowPos] = useState(true);
  const [hoveredTrendIdx, setHoveredTrendIdx] = useState<number | null>(null);
  const [hoveredPresensiIdx, setHoveredPresensiIdx] = useState<number | null>(null);

  // Notification State
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(72);

  // Check-in State
  const [checkinInput, setCheckinInput] = useState('');
  const [checkinSuccessMsg, setCheckinSuccessMsg] = useState<string | null>(null);
  const [checkinRecords, setCheckinRecords] = useState<CheckinItem[]>([
    { id: 'c1', time: '08:31 WIB', name: 'Maya Putri', code: 'M-0006', status: 'Check-in Berhasil' },
    { id: 'c2', time: '08:31 WIB', name: 'Dimas Setiawan', code: 'M-0100', status: 'Check-in Berhasil' },
  ]);

  // Member Search & Selected Modal State
  const [memberSearch, setMemberSearch] = useState('');
  const [selectedMember, setSelectedMember] = useState<MemberItem | null>(null);

  // Follow Up Member Modal State (100% Identik ke COAD)
  const [followUpMember, setFollowUpMember] = useState<{
    code: string;
    name: string;
    expiredDate: string;
    phone: string;
  } | null>(null);
  const [followUpMessage, setFollowUpMessage] = useState('');
  const [followUpNotes, setFollowUpNotes] = useState('');
  const [followUpToast, setFollowUpToast] = useState<string | null>(null);

  const handleOpenFollowUp = (member: {
    code: string;
    name: string;
    expiredDate: string;
    phone: string;
  }) => {
    setFollowUpMember(member);
    setFollowUpMessage(
      lang === 'en'
        ? `Hello ${member.name}, your gym membership at COAD expired on ${member.expiredDate}. Would you like us to assist with renewal? Thank you.`
        : `Halo ${member.name}, membership gym Anda di COAD telah berakhir pada ${member.expiredDate}. Apakah ingin kami bantu untuk perpanjangan? Terima kasih.`
    );
    setFollowUpNotes('');
  };

  const handleMarkFollowUpDone = () => {
    if (!followUpMember) return;
    setFollowUpToast(
      lang === 'en'
        ? `Follow-up for ${followUpMember.name} recorded successfully.`
        : `Follow-up untuk ${followUpMember.name} berhasil ditandai!`
    );
    setFollowUpMember(null);
    setTimeout(() => {
      setFollowUpToast(null);
    }, 4000);
  };

  const handleOpenWhatsApp = () => {
    if (!followUpMember) return;
    const cleanPhone = followUpMember.phone.replace(/^0/, '62');
    const encoded = encodeURIComponent(followUpMessage);
    window.open(`https://wa.me/${cleanPhone}?text=${encoded}`, '_blank');
    setFollowUpToast(`Membuka WhatsApp untuk ${followUpMember.name}...`);
    setFollowUpMember(null);
    setTimeout(() => {
      setFollowUpToast(null);
    }, 4000);
  };

  // POS State
  const [posCategory, setPosCategory] = useState<'all' | 'accessories' | 'drinks' | 'snacks' | 'supplements'>('all');
  const [posSearch, setPosSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([
    {
      product: {
        id: 'p-pocari',
        name: 'Pocari Sweat 500ml',
        price: 9000,
        formattedPrice: 'Rp 9.000',
        stock: 19,
        category: 'drinks',
      },
      qty: 1,
    },
  ]);
  const [receiptModal, setReceiptModal] = useState(false);
  const [trxId, setTrxId] = useState('TRX-2026-0842');

  // Member Status Filter Tab
  const [memberStatusTab, setMemberStatusTab] = useState<'all' | 'active' | 'inactive'>('all');

  // Real member data extracted from MCL Fit Club COAD
  const membersData: MemberItem[] = [
    { code: 'M-0315', name: 'Bagus Ramadhan', phone: '081901000315', status: 'Aktif (8 Sesi)', package: 'Boxing 10 Sesi', statusType: 'active' },
    { code: 'M-0314', name: 'Rendra Kurnia', phone: '081901000314', status: 'Aktif (9 Sesi)', package: 'Boxing 10 Sesi', statusType: 'active' },
    { code: 'M-0313', name: 'Farhan Alamsyah', phone: '081901000313', status: 'Aktif (10 Sesi)', package: 'Boxing 10 Sesi', statusType: 'active' },
    { code: 'M-0312', name: 'Doni Haryanto', phone: '081901000312', status: 'Aktif (8 Sesi)', package: 'Boxing 10 Sesi', statusType: 'active' },
    { code: 'M-0311', name: 'Fajar Nugroho', phone: '081901000311', status: 'Aktif (9 Sesi)', package: 'Boxing 10 Sesi', statusType: 'active' },
    { code: 'M-0310', name: 'Gilang Saputra', phone: '081901000310', status: 'Aktif (10 Sesi)', package: 'Boxing 10 Sesi', statusType: 'active' },
    { code: 'M-0283', name: 'Budi Santoso', phone: '081901000283', status: 'Expired', package: 'Promo Opening 3+1', statusType: 'expired' },
    { code: 'M-0282', name: 'Rian Pratama', phone: '081901000282', status: 'Expired', package: 'Couple Promo', statusType: 'expired' },
    { code: 'M-0006', name: 'Maya Putri', phone: '081234567890', status: 'Aktif (30 Hari)', package: 'Gold Member', statusType: 'active' },
  ];

  const filteredMembers = useMemo(() => {
    const q = memberSearch.toLowerCase();
    return membersData.filter((m) => {
      const matchSearch =
        m.name.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.phone.includes(q);
      if (!matchSearch) return false;

      if (memberStatusTab === 'active') return m.statusType === 'active';
      if (memberStatusTab === 'inactive') return m.statusType === 'expired';
      return true;
    });
  }, [memberSearch, memberStatusTab, membersData]);

  // Package Search State
  const [packageSearch, setPackageSearch] = useState('');

  // Real packages extracted from COAD
  const packagesData: PackageItem[] = [
    {
      name: 'Couple Promo',
      type: 'Couple',
      price: 'Rp 400.000',
      duration: '30 Hari (1 Bulan)',
      quota: '-',
      priceLock: false,
      active: true,
    },
    {
      name: 'Promo Opening 3+1',
      type: 'Regular',
      price: 'Rp 600.000',
      duration: '90 Hari (3 Bulan) + 30 Hari Bonus',
      quota: '54 / 50',
      priceLock: true,
      active: true,
    },
    {
      name: 'Presale 3+1',
      type: 'Regular',
      price: 'Rp 525.000',
      duration: '90 Hari (3 Bulan) + 30 Hari Bonus',
      quota: '55 / 15',
      priceLock: true,
      active: true,
    },
    {
      name: 'Paket Tahunan',
      type: 'Regular',
      price: 'Rp 3.500.000',
      duration: '365 Hari (1 Tahun)',
      quota: '-',
      priceLock: false,
      active: true,
    },
    {
      name: 'Paket Couple 1 Bulan',
      type: 'Couple',
      price: 'Rp 600.000',
      duration: '30 Hari (1 Bulan)',
      quota: '-',
      priceLock: false,
      active: true,
    },
    {
      name: 'Paket Pelajar / Mahasiswa',
      type: 'Student',
      price: 'Rp 250.000',
      duration: '30 Hari (1 Bulan)',
      quota: '-',
      priceLock: false,
      active: true,
    },
    {
      name: 'Paket Bulanan Regular',
      type: 'Regular',
      price: 'Rp 350.000',
      duration: '30 Hari (1 Bulan)',
      quota: '-',
      priceLock: false,
      active: true,
    },
    {
      name: 'Paket Harian',
      type: 'Insidentil',
      price: 'Rp 50.000',
      duration: '1 Hari',
      quota: '-',
      priceLock: false,
      active: true,
    },
  ];

  const filteredPackages = useMemo(() => {
    const q = packageSearch.toLowerCase();
    return packagesData.filter(
      (pkg) =>
        pkg.name.toLowerCase().includes(q) ||
        pkg.type.toLowerCase().includes(q) ||
        pkg.price.toLowerCase().includes(q)
    );
  }, [packageSearch, packagesData]);

  // Membership Transactions (Riwayat Membership) State
  const [membershipTxSearch, setMembershipTxSearch] = useState('');

  const membershipTransactionsData: MembershipTransactionItem[] = [
    {
      invoice: 'TM-20260629-ST204635-0360',
      date: '29 Jun 2026',
      member: 'Hendra Prasetyo',
      package: 'Promo Opening 3+1',
      total: 'Rp 600.000',
      method: 'Transfer',
      status: 'Lunas',
    },
    {
      invoice: 'TM-20260630-ST204635-0359',
      date: '30 Jun 2026',
      member: 'Eko Wahyudi',
      package: 'Presale 3+1',
      total: 'Rp 525.000',
      method: 'QRIS',
      status: 'Lunas',
    },
    {
      invoice: 'TM-20250929-ST204635-0358',
      date: '29 Sep 2025',
      member: 'Budi Santoso',
      package: 'Paket Tahunan',
      total: 'Rp 3.500.000',
      method: 'Tunai',
      status: 'Lunas',
    },
    {
      invoice: 'TM-20260831-ST204635-0357',
      date: '31 Agt 2026',
      member: 'Rian Pratama',
      package: 'Paket Bulanan Regular',
      total: 'Rp 350.000',
      method: 'Transfer',
      status: 'Lunas',
    },
    {
      invoice: 'TM-20260924-ST204635-0356',
      date: '24 Sep 2026',
      member: 'Ilham Firmansyah',
      package: 'Paket Harian',
      total: 'Rp 50.000',
      method: 'QRIS',
      status: 'Lunas',
    },
  ];

  const filteredMembershipTransactions = useMemo(() => {
    const q = membershipTxSearch.toLowerCase();
    return membershipTransactionsData.filter(
      (tx) =>
        tx.invoice.toLowerCase().includes(q) ||
        tx.member.toLowerCase().includes(q) ||
        tx.package.toLowerCase().includes(q) ||
        tx.total.toLowerCase().includes(q) ||
        tx.method.toLowerCase().includes(q)
    );
  }, [membershipTxSearch, membershipTransactionsData]);

  // Coaches Data
  const [coachSearch, setCoachSearch] = useState('');
  const coachesData: CoachItem[] = [
    {
      id: 'c-1',
      name: 'Coach Anton Pratama',
      type: 'Freelance',
      specialization: 'Boxing & Martial Arts Conditioning',
      phone: '081234567810',
      active: true,
    },
    {
      id: 'c-2',
      name: 'Coach Denny Hermawan',
      type: 'Freelance',
      specialization: 'Powerlifting & Rehab Movement',
      phone: '081234567840',
      active: false,
    },
    {
      id: 'c-3',
      name: 'Coach Kevin Wijaya',
      type: 'Freelance',
      specialization: 'Hypertrophy & Bodybuilding',
      phone: '081234567820',
      active: true,
    },
    {
      id: 'c-4',
      name: 'Coach Sarah Anastasya',
      type: 'Freelance',
      specialization: 'Weight Loss & Functional Movement',
      phone: '081234567830',
      active: true,
    },
  ];

  const filteredCoaches = useMemo(() => {
    const q = coachSearch.toLowerCase();
    return coachesData.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.specialization.toLowerCase().includes(q) ||
        c.phone.includes(q)
    );
  }, [coachSearch, coachesData]);

  // Add-on Data
  const [addonSearch, setAddonSearch] = useState('');
  const addonData: AddonItem[] = [
    {
      id: 'ad-1',
      name: 'Boxing 10 Sesi',
      category: 'Kelas',
      quota: '10 Sesi',
      price: 'Rp 500.000',
      active: true,
    },
    {
      id: 'ad-2',
      name: 'Muay Thai 5 Sesi',
      category: 'Kelas',
      quota: '5 Sesi',
      price: 'Rp 300.000',
      active: true,
    },
    {
      id: 'ad-3',
      name: 'Personal Trainer (PT) 12 Sesi',
      category: 'Personal Training (PT)',
      quota: '12 Sesi',
      price: 'Rp 1.200.000',
      active: true,
    },
    {
      id: 'ad-4',
      name: 'Personal Trainer (PT) 8 Sesi',
      category: 'Personal Training (PT)',
      quota: '8 Sesi',
      price: 'Rp 850.000',
      active: true,
    },
    {
      id: 'ad-5',
      name: 'Functional Fitness 6 Sesi',
      category: 'Kelas',
      quota: '6 Sesi',
      price: 'Rp 450.000',
      active: true,
    },
    {
      id: 'ad-6',
      name: 'Trial PT 3 Sesi (Nonaktif)',
      category: 'Kelas',
      quota: '3 Sesi',
      price: 'Rp 200.000',
      active: false,
    },
  ];

  const filteredAddons = useMemo(() => {
    const q = addonSearch.toLowerCase();
    return addonData.filter(
      (ad) =>
        ad.name.toLowerCase().includes(q) ||
        ad.category.toLowerCase().includes(q) ||
        ad.price.toLowerCase().includes(q)
    );
  }, [addonSearch, addonData]);

  // Add-on Transactions Data (Riwayat Add-on)
  const [addonTxSearch, setAddonTxSearch] = useState('');
  const addonTransactionsData: AddonTransactionItem[] = [
    {
      invoice: 'TM-20261114-ST204635-0390',
      date: '14 Nov 2026',
      member: 'Bagus Ramadhan',
      sessionPackage: 'Boxing 10 Sesi',
      coach: 'Coach Sarah Anastasya',
      total: 'Rp 500.000',
      method: 'Transfer',
      status: 'Lunas',
    },
    {
      invoice: 'TM-20261115-ST204635-0389',
      date: '15 Nov 2026',
      member: 'Rendra Kurnia',
      sessionPackage: 'Boxing 10 Sesi',
      coach: 'Coach Anton Pratama',
      total: 'Rp 500.000',
      method: 'QRIS',
      status: 'Lunas',
    },
    {
      invoice: 'TM-20261116-ST204635-0388',
      date: '16 Nov 2026',
      member: 'Farhan Alamsyah',
      sessionPackage: 'Boxing 10 Sesi',
      coach: 'Coach Sarah Anastasya',
      total: 'Rp 500.000',
      method: 'Tunai',
      status: 'Lunas',
    },
    {
      invoice: 'TM-20261117-ST204635-0387',
      date: '17 Nov 2026',
      member: 'Doni Haryanto',
      sessionPackage: 'Boxing 10 Sesi',
      coach: 'Coach Anton Pratama',
      total: 'Rp 500.000',
      method: 'Transfer',
      status: 'Lunas',
    },
  ];

  const filteredAddonTransactions = useMemo(() => {
    const q = addonTxSearch.toLowerCase();
    return addonTransactionsData.filter(
      (tx) =>
        tx.invoice.toLowerCase().includes(q) ||
        tx.member.toLowerCase().includes(q) ||
        tx.sessionPackage.toLowerCase().includes(q) ||
        tx.coach.toLowerCase().includes(q) ||
        tx.method.toLowerCase().includes(q)
    );
  }, [addonTxSearch, addonTransactionsData]);

  // POS Transactions Data (Riwayat Kasir)
  const [posTxSearch, setPosTxSearch] = useState('');
  const posTransactionsData: POSTransactionItem[] = [
    {
      invoice: 'POS-20261119-ST204635-0091',
      date: '19 Nov 2026',
      total: 'Rp 28.000',
      method: 'Tunai',
      status: 'Lunas',
    },
    {
      invoice: 'POS-20261119-ST204635-0031',
      date: '19 Nov 2026',
      total: 'Rp 26.000',
      method: 'Tunai',
      status: 'Lunas',
    },
    {
      invoice: 'POS-20261119-ST204635-0121',
      date: '19 Nov 2026',
      total: 'Rp 9.000',
      method: 'Tunai',
      status: 'Lunas',
    },
    {
      invoice: 'POS-20261119-ST204635-0061',
      date: '19 Nov 2026',
      total: 'Rp 60.000',
      method: 'Tunai',
      status: 'Lunas',
    },
    {
      invoice: 'POS-20261119-ST204635-0001',
      date: '19 Nov 2026',
      total: 'Rp 5.000',
      method: 'Tunai',
      status: 'Lunas',
    },
    {
      invoice: 'POS-20261118-ST204635-0092',
      date: '18 Nov 2026',
      total: 'Rp 10.000',
      method: 'QRIS',
      status: 'Lunas',
    },
    {
      invoice: 'POS-20261118-ST204635-0032',
      date: '18 Nov 2026',
      total: 'Rp 140.000',
      method: 'QRIS',
      status: 'Lunas',
    },
    {
      invoice: 'POS-20261118-ST204635-0122',
      date: '18 Nov 2026',
      total: 'Rp 52.000',
      method: 'QRIS',
      status: 'Lunas',
    },
  ];

  const filteredPosTransactions = useMemo(() => {
    const q = posTxSearch.toLowerCase();
    return posTransactionsData.filter(
      (tx) =>
        tx.invoice.toLowerCase().includes(q) ||
        tx.total.toLowerCase().includes(q) ||
        tx.method.toLowerCase().includes(q)
    );
  }, [posTxSearch, posTransactionsData]);

  // Product List State (Produk)
  const [productListSearch, setProductListSearch] = useState('');
  const [productFilterTab, setProductFilterTab] = useState<'all' | 'low-stock' | 'inactive'>('all');
  const productListData: ProductListItem[] = [
    { id: 'prd-1', name: 'Protein Bar Cokelat Almond', price: 'Rp 28.000', stockText: '14 pcs', stockType: 'normal', status: 'Aktif' },
    { id: 'prd-2', name: 'Coca Cola Zero Kalori Kaleng', price: 'Rp 8.500', stockText: 'Habis', stockType: 'out', status: 'Aktif' },
    { id: 'prd-3', name: 'Lifting Straps Cotton', price: 'Rp 60.000', stockText: 'Sisa 3 pcs', stockType: 'low', status: 'Aktif' },
    { id: 'prd-4', name: 'Creatine Monohydrate 50g', price: 'Rp 70.000', stockText: 'Sisa 5 pcs', stockType: 'low', status: 'Aktif' },
    { id: 'prd-5', name: 'Whey Protein Isolate Sachet', price: 'Rp 26.000', stockText: '34 sct', stockType: 'normal', status: 'Aktif' },
    { id: 'prd-6', name: 'Pocari Sweat 500ml', price: 'Rp 9.000', stockText: '19 btl', stockType: 'normal', status: 'Aktif' },
    { id: 'prd-7', name: 'Air Mineral Aqua 600ml', price: 'Rp 5.000', stockText: '59 btl', stockType: 'normal', status: 'Aktif' },
  ];

  const filteredProductList = useMemo(() => {
    let list = productListData;
    if (productFilterTab === 'low-stock') {
      list = list.filter((p) => p.stockType === 'low' || p.stockType === 'out');
    } else if (productFilterTab === 'inactive') {
      list = list.filter((p) => p.status === 'Nonaktif');
    }
    const q = productListSearch.toLowerCase();
    if (q) {
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.price.toLowerCase().includes(q));
    }
    return list;
  }, [productListSearch, productFilterTab, productListData]);

  // Product Categories State (Kategori Produk)
  const [categorySearch, setCategorySearch] = useState('');
  const productCategoriesData: ProductCategoryItem[] = [
    { id: 'cat-1', name: 'Snack Sehat', productCount: 1 },
    { id: 'cat-2', name: 'Aksesoris', productCount: 1 },
    { id: 'cat-3', name: 'Suplemen', productCount: 2 },
    { id: 'cat-4', name: 'Minuman', productCount: 3 },
  ];

  const filteredCategories = useMemo(() => {
    const q = categorySearch.toLowerCase();
    return productCategoriesData.filter((c) => c.name.toLowerCase().includes(q));
  }, [categorySearch, productCategoriesData]);

  // Product Units State (Satuan)
  const [unitSearch, setUnitSearch] = useState('');
  const productUnitsData: ProductUnitItem[] = [
    { id: 'u-1', name: 'Kaleng', symbol: 'klg' },
    { id: 'u-2', name: 'Sachet', symbol: 'sct' },
    { id: 'u-3', name: 'Pcs', symbol: 'pcs' },
    { id: 'u-4', name: 'Botol', symbol: 'btl' },
  ];

  const filteredUnits = useMemo(() => {
    const q = unitSearch.toLowerCase();
    return productUnitsData.filter(
      (u) => u.name.toLowerCase().includes(q) || u.symbol.toLowerCase().includes(q)
    );
  }, [unitSearch, productUnitsData]);

  // Stock Opname State (Stok Opname)
  const [opnameSearch, setOpnameSearch] = useState('');
  const stockOpnameData: StockOpnameItem[] = [
    { id: 'opn-1', code: 'OPN-20261115-002', date: '15-11-2026', itemsCount: 1, status: 'Draft' },
    { id: 'opn-2', code: 'OPN-20261115-001', date: '11-11-2026', itemsCount: 2, status: 'Selesai' },
  ];

  const filteredStockOpname = useMemo(() => {
    const q = opnameSearch.toLowerCase();
    return stockOpnameData.filter(
      (o) =>
        o.code.toLowerCase().includes(q) ||
        o.date.toLowerCase().includes(q) ||
        o.status.toLowerCase().includes(q)
    );
  }, [opnameSearch, stockOpnameData]);

  // Laporan Transaksi State
  const [reportPeriod, setReportPeriod] = useState<'all' | 'today' | '7days' | 'month' | 'custom'>('today');
  const [reportSearch, setReportSearch] = useState('');
  const [reportSubTab, setReportSubTab] = useState<'summary' | 'membership' | 'addon' | 'pos'>('summary');

  // Laporan Presensi State
  const [presensiReportPeriod, setPresensiReportPeriod] = useState<'all' | 'today' | '7days' | 'month' | 'custom'>('today');
  const [presensiReportSearch, setPresensiReportSearch] = useState('');

  // Real POS products extracted from COAD
  const posProducts: ProductItem[] = [
    { id: 'p1', name: 'Air Mineral Aqua 600ml', price: 5000, formattedPrice: 'Rp 5.000', stock: 59, category: 'drinks' },
    { id: 'p2', name: 'Coca Cola Zero Kalori Kaleng', price: 8500, formattedPrice: 'Rp 8.500', stock: 0, category: 'drinks' },
    { id: 'p3', name: 'Creatine Monohydrate 50g', price: 70000, formattedPrice: 'Rp 70.000', stock: 5, category: 'supplements' },
    { id: 'p4', name: 'Lifting Straps Cotton', price: 60000, formattedPrice: 'Rp 60.000', stock: 3, category: 'accessories' },
    { id: 'p5', name: 'Pocari Sweat 500ml', price: 9000, formattedPrice: 'Rp 9.000', stock: 19, category: 'drinks' },
    { id: 'p6', name: 'Protein Bar Cokelat Almond', price: 28000, formattedPrice: 'Rp 28.000', stock: 14, category: 'snacks' },
    { id: 'p7', name: 'Whey Protein Isolate Sachet', price: 26000, formattedPrice: 'Rp 26.000', stock: 34, category: 'supplements' },
  ];

  const filteredProducts = useMemo(() => {
    return posProducts.filter((p) => {
      const matchCat = posCategory === 'all' || p.category === posCategory;
      const matchSearch = p.name.toLowerCase().includes(posSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [posCategory, posSearch, posProducts]);

  const addToCart = (product: ProductItem) => {
    if (product.stock === 0) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const nextQty = item.qty + delta;
            return nextQty > 0 ? { ...item, qty: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  }, [cart]);

  // Handle Scan Checkin
  const handlePerformCheckin = (manualInput?: string) => {
    const raw = (manualInput || checkinInput).trim();
    if (!raw) return;

    const lower = raw.toLowerCase();
    const matched = membersData.find(
      (m) =>
        m.code.toLowerCase() === lower ||
        m.name.toLowerCase().includes(lower) ||
        m.phone.includes(lower) ||
        m.code.toLowerCase().includes(lower)
    );

    const memberName = matched ? matched.name : raw;
    const memberCode = matched ? matched.code : 'M-MANUAL';
    const nowTime = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

    const newRecord: CheckinItem = {
      id: `chk-${Date.now()}`,
      time: nowTime,
      name: memberName,
      code: memberCode,
      status: 'Check-in Berhasil',
    };

    setCheckinRecords((prev) => [newRecord, ...prev]);
    setCheckinSuccessMsg(`Check-in Berhasil: ${memberName} (${memberCode})`);
    setCheckinInput('');
    setTimeout(() => setCheckinSuccessMsg(null), 3500);
  };

  const navBtnBase =
    'flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs whitespace-nowrap transition cursor-pointer text-left w-full';

  const navGroupCls =
    'hidden md:flex items-center justify-between px-3 mt-4 mb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase';

  return (
    <div
      className={
        embeddedInFrame
          ? 'w-full bg-white text-left transition-all relative select-none font-sans text-slate-800'
          : 'w-full max-w-6xl mx-auto rounded-xl md:rounded-2xl border border-slate-200/90 bg-white shadow-[0_25px_65px_-12px_rgba(15,23,42,0.12),0_0_0_1px_rgba(15,23,42,0.06)] overflow-hidden text-left transition-all relative select-none font-sans text-slate-800'
      }
    >
      
      {/* ═══ 1. TOP NAVBAR (100% MATCH COAD) ═══ */}
      <header className="flex items-center justify-between h-14 px-4 sm:px-6 bg-white border-b border-slate-200/80 z-20 relative">
        {/* Logo COAD */}
        <div className="flex items-center gap-3">
          <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <Image
              src="/brand/coad-logo-black.png"
              alt="Logo COAD"
              width={108}
              height={24}
              className="h-5 sm:h-6 w-auto object-contain"
              priority
              unoptimized
            />
          </div>
        </div>

        {/* Right Search, Notification & Profile */}
        <div className="flex items-center gap-3">
          {/* Quick Search */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-400 w-44 md:w-56 focus-within:border-slate-400 focus-within:bg-white transition">
            <svg className="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={memberSearch}
              onChange={(e) => {
                setMemberSearch(e.target.value);
                if (activeTab !== 'members' && e.target.value) {
                  setActiveTab('members');
                }
              }}
              placeholder={lang === 'en' ? 'Search' : 'Cari'}
              className="w-full bg-transparent border-none text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
            />
          </div>

          {/* Notification Bell with Badge 72 */}
          <button
            onClick={() => setShowNotifications((prev) => !prev)}
            className="relative p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition cursor-pointer"
            title={lang === 'en' ? 'Notifications' : 'Notifikasi'}
            aria-expanded={showNotifications}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[9px] font-bold flex items-center justify-center leading-none">
                {unreadCount}
              </span>
            )}
          </button>

          {/* User Avatar Circle AG */}
          <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold shadow-xs">
            AG
          </div>
        </div>
      </header>

      {/* ═══ NOTIFICATION POPUP (EXACT MATCH COAD) ═══ */}
      {showNotifications && (
        <div className="absolute top-14 right-3 sm:right-6 z-50 w-[350px] sm:w-[390px] max-w-[94vw] bg-white rounded-2xl border border-slate-200/90 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden animate-fadeIn text-left">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-white">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-slate-900">{lang === 'en' ? 'Notifications' : 'Notifikasi'}</h4>
              {unreadCount > 0 && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setUnreadCount(0)}
                className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 transition cursor-pointer"
              >
                {lang === 'en' ? 'Mark all as read' : 'Tandai semua sudah dibaca'}
              </button>
              <button
                onClick={() => setShowNotifications(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold cursor-pointer p-1"
                title={lang === 'en' ? 'Close notifications' : 'Tutup notifikasi'}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Notification List */}
          <div className="divide-y divide-slate-100 max-h-[350px] overflow-y-auto">
            {/* Item 1 */}
            <div
              onClick={() => {
                setShowNotifications(false);
                setActiveTab('members');
              }}
              className="p-3.5 hover:bg-slate-50 transition flex items-start gap-3 cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-amber-50 border border-amber-200 text-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900">{lang === 'en' ? 'Membership Expiring Soon (D-3)' : 'Membership Segera Berakhir (H-3)'}</p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {lang === 'en' ? 'Membership Siti Rahma (M-0232) will expire on 26-11-2026.' : 'Membership Siti Rahma (M-0232) akan berakhir pada 26-11-2026.'}
                </p>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 font-sans">
                  <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{lang === 'en' ? '9 hours ago' : '9 jam yang lalu'}</span>
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div
              onClick={() => {
                setShowNotifications(false);
                setActiveTab('members');
              }}
              className="p-3.5 hover:bg-slate-50 transition flex items-start gap-3 cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-amber-50 border border-amber-200 text-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900">{lang === 'en' ? 'Membership Expiring Soon (D-3)' : 'Membership Segera Berakhir (H-3)'}</p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {lang === 'en' ? 'Membership Aditya Putra (M-0218) will expire on 26-11-2026.' : 'Membership Aditya Putra (M-0218) akan berakhir pada 26-11-2026.'}
                </p>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 font-sans">
                  <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{lang === 'en' ? '9 hours ago' : '9 jam yang lalu'}</span>
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div
              onClick={() => {
                setShowNotifications(false);
                setActiveTab('members');
              }}
              className="p-3.5 hover:bg-slate-50 transition flex items-start gap-3 cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-amber-50 border border-amber-200 text-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900">{lang === 'en' ? 'Membership Expiring Soon (D-3)' : 'Membership Segera Berakhir (H-3)'}</p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {lang === 'en' ? 'Membership Reza Gunawan (M-0197) will expire on 26-11-2026.' : 'Membership Reza Gunawan (M-0197) akan berakhir pada 26-11-2026.'}
                </p>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 font-sans">
                  <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{lang === 'en' ? '9 hours ago' : '9 jam yang lalu'}</span>
                </p>
              </div>
            </div>

            {/* Item 4 */}
            <div
              onClick={() => {
                setShowNotifications(false);
                setActiveTab('members');
              }}
              className="p-3.5 hover:bg-slate-50 transition flex items-start gap-3 cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-red-50 border border-red-200 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900">{lang === 'en' ? 'Membership Expired' : 'Membership Telah Berakhir'}</p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {lang === 'en' ? 'Membership Tari Lestari (M-0228) expired on 22-11-2026.' : 'Membership Tari Lestari (M-0228) telah berakhir pada 22-11-2026.'}
                </p>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 font-sans">
                  <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{lang === 'en' ? '9 hours ago' : '9 jam yang lalu'}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 py-3 bg-slate-50/70 border-t border-slate-100 flex justify-end">
            <button
              onClick={() => setShowNotifications(false)}
              className="px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 transition cursor-pointer shadow-2xs"
            >
              {lang === 'en' ? 'Next' : 'Selanjutnya'}
            </button>
          </div>
        </div>
      )}

      {/* ═══ 2. MAIN LAYOUT: LIGHT SIDEBAR + LIGHT MAIN AREA ═══ */}
      <div className="flex flex-col md:flex-row min-w-0 bg-slate-50 min-h-[580px]">
        
        {/* SIDEBAR (Background #f8fafc / slate-50, Active item #0f172a slate-900) */}
        <aside className="w-full md:w-56 bg-slate-50 border-r border-slate-200/80 p-3 flex flex-col justify-between shrink-0">
          <nav className="flex md:flex-col gap-1 overflow-x-auto pb-1 md:pb-0 scrollbar-none" aria-label="Menu Utama COAD">
            
            {/* 1. Dashboard - heroicon-o-home */}
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`${navBtnBase} font-semibold ${
                activeTab === 'dashboard'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
              <span>Dashboard</span>
            </button>

            {/* 2. Check-in Presensi - heroicon-o-qr-code */}
            <button
              onClick={() => setActiveTab('checkin')}
              className={`${navBtnBase} font-semibold ${
                activeTab === 'checkin'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM16.5 13.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75ZM16.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 16.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75Z" />
              </svg>
              <span>{lang === 'en' ? 'Check-in Attendance' : 'Check-in Presensi'}</span>
            </button>

            {/* GROUP: MEMBERSHIP */}
            <div className={navGroupCls}>
              <span>MEMBERSHIP</span>
              <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
              </svg>
            </div>

            {/* 3. Data Member - heroicon-o-users */}
            <button
              onClick={() => setActiveTab('members')}
              className={`${navBtnBase} ${
                activeTab === 'members'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
              </svg>
              <span>{lang === 'en' ? 'Member Data' : 'Data Member'}</span>
            </button>

            {/* 4. Paket Membership - heroicon-o-archive-box */}
            <button
              onClick={() => setActiveTab('packages')}
              className={`${navBtnBase} ${
                activeTab === 'packages'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
              </svg>
              <span>{lang === 'en' ? 'Membership Plans' : 'Paket Membership'}</span>
            </button>

            {/* 5. Riwayat Membership - heroicon-o-credit-card */}
            <button
              onClick={() => setActiveTab('membership-transactions')}
              className={`${navBtnBase} ${
                activeTab === 'membership-transactions'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
              </svg>
              <span>{lang === 'en' ? 'Membership History' : 'Riwayat Membership'}</span>
            </button>

            {/* GROUP: PERSONAL TRAINER */}
            <div className={navGroupCls}>
              <span>PERSONAL TRAINER</span>
              <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
              </svg>
            </div>

            {/* 6. Data Coach - heroicon-o-identification */}
            <button
              onClick={() => setActiveTab('coaches')}
              className={`${navBtnBase} ${
                activeTab === 'coaches'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z" />
              </svg>
              <span>{lang === 'en' ? 'Coach Data' : 'Data Coach'}</span>
            </button>

            {/* 7. Add-on - heroicon-o-bookmark-square */}
            <button
              onClick={() => setActiveTab('addon')}
              className={`${navBtnBase} ${
                activeTab === 'addon'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25L7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9" />
              </svg>
              <span>Add-on</span>
            </button>

            {/* 8. Riwayat Add-on - heroicon-o-banknotes */}
            <button
              onClick={() => setActiveTab('addon-transactions')}
              className={`${navBtnBase} ${
                activeTab === 'addon-transactions'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
              </svg>
              <span>{lang === 'en' ? 'Add-on History' : 'Riwayat Add-on'}</span>
            </button>

            {/* GROUP: KASIR */}
            <div className={navGroupCls}>
              <span>{lang === 'en' ? 'CASHIER' : 'KASIR'}</span>
              <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
              </svg>
            </div>

            {/* 9. Kasir POS - heroicon-o-shopping-cart */}
            <button
              onClick={() => setActiveTab('pos')}
              className={`${navBtnBase} ${
                activeTab === 'pos'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
              </svg>
              <span>{lang === 'en' ? 'POS Cashier' : 'Kasir POS'}</span>
            </button>

            {/* 10. Riwayat Kasir - heroicon-o-receipt-percent */}
            <button
              onClick={() => setActiveTab('pos-transactions')}
              className={`${navBtnBase} ${
                activeTab === 'pos-transactions'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m9 14.25 6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185ZM9.75 9h.008v.008H9.75V9Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 4.5h.008v.008h-.008V13.5Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              <span>{lang === 'en' ? 'Cashier History' : 'Riwayat Kasir'}</span>
            </button>

            {/* GROUP: PRODUK */}
            <div className={navGroupCls}>
              <span>{lang === 'en' ? 'PRODUCTS' : 'PRODUK'}</span>
              <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
              </svg>
            </div>

            {/* 11. Produk - heroicon-o-cube */}
            <button
              onClick={() => setActiveTab('products')}
              className={`${navBtnBase} ${
                activeTab === 'products'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
              </svg>
              <span>{lang === 'en' ? 'Products' : 'Produk'}</span>
            </button>

            {/* 12. Kategori Produk - heroicon-o-tag */}
            <button
              onClick={() => setActiveTab('product-categories')}
              className={`${navBtnBase} ${
                activeTab === 'product-categories'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
              </svg>
              <span>{lang === 'en' ? 'Product Categories' : 'Kategori Produk'}</span>
            </button>

            {/* 13. Satuan - heroicon-o-cube */}
            <button
              onClick={() => setActiveTab('product-units')}
              className={`${navBtnBase} ${
                activeTab === 'product-units'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
              </svg>
              <span>{lang === 'en' ? 'Units' : 'Satuan'}</span>
            </button>

            {/* 14. Stok Opname - heroicon-o-clipboard-document-list */}
            <button
              onClick={() => setActiveTab('stock-opname')}
              className={`${navBtnBase} ${
                activeTab === 'stock-opname'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
              </svg>
              <span>{lang === 'en' ? 'Stock Audit' : 'Stok Opname'}</span>
            </button>

            {/* GROUP: LAPORAN */}
            <div className={navGroupCls}>
              <span>{lang === 'en' ? 'REPORTS' : 'LAPORAN'}</span>
              <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
              </svg>
            </div>

            {/* 15. Laporan Transaksi - heroicon-o-chart-bar */}
            <button
              onClick={() => setActiveTab('transaction-reports')}
              className={`${navBtnBase} ${
                activeTab === 'transaction-reports'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
              </svg>
              <span>{lang === 'en' ? 'Transaction Reports' : 'Laporan Transaksi'}</span>
            </button>

            {/* 16. Laporan Presensi - Table Grid (1 header row + 3 split rows) */}
            <button
              onClick={() => setActiveTab('attendance-reports')}
              className={`${navBtnBase} ${
                activeTab === 'attendance-reports'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M3 7.5h18" />
                <path d="M3 12h18" />
                <path d="M3 16.5h18" />
                <path d="M12 7.5v13.5" />
              </svg>
              <span>{lang === 'en' ? 'Attendance Reports' : 'Laporan Presensi'}</span>
            </button>
          </nav>
        </aside>

        {/* ═══ MAIN CONTENT AREA ═══ */}
        <main className="flex-1 p-4 sm:p-6 flex flex-col gap-5 min-w-0 overflow-y-auto">

          {/* ═══════════ TAB 1: DASHBOARD (MATCHES SCREENSHOT 100%) ═══════════ */}
          {activeTab === 'dashboard' && (
            <>
              {/* Header: Title + Date Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Dashboard
                </h1>
                <div className="px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 shadow-2xs self-start sm:self-auto">
                  {lang === 'en' ? 'Monday, 23 November 2026' : 'Senin, 23 November 2026'}
                </div>
              </div>

              {/* Row 1: Two Big Wave Gradient Cards (Pemasukan + Check in hari ini) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* 1.1 Pemasukan Card (100% Exact Authentic COAD) */}
                {lang === 'en' ? (
                  <div className="relative rounded-2xl overflow-hidden shadow-xs border border-slate-200/50 bg-[#1dabe6] p-5 text-white flex flex-col justify-between min-h-[120px]">
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 496 120" fill="none" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0 80 C160 55, 320 115, 496 60 L496 120 L0 120 Z" fill="#ffffff" fillOpacity="0.14" />
                      <path d="M0 100 C180 75, 340 105, 496 85 L496 120 L0 120 Z" fill="#ffffff" fillOpacity="0.10" />
                    </svg>
                    <div className="relative z-10">
                      <p className="text-xs font-semibold text-white/90">Revenue</p>
                      <p className="text-3xl font-black text-white mt-1 tracking-tight">Rp 0</p>
                    </div>
                    <p className="relative z-10 text-xs text-white/80">No transactions yet</p>
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden shadow-xs border border-slate-200/50 bg-[#1dabe6]">
                    <Image
                      src="/brand/coad-card-pemasukan.png"
                      alt="Pemasukan: Rp 0, Belum ada transaksi"
                      width={496}
                      height={120}
                      className="w-full h-auto object-cover block"
                      priority
                      unoptimized
                    />
                  </div>
                )}

                {/* 1.2 Check in hari ini Card (100% Exact Authentic COAD) */}
                {lang === 'en' ? (
                  <div className="relative rounded-2xl overflow-hidden shadow-xs border border-slate-200/50 bg-[#2bc155] p-5 text-white flex flex-col justify-between min-h-[120px]">
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 497 120" fill="none" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0 80 C160 55, 320 115, 497 60 L497 120 L0 120 Z" fill="#ffffff" fillOpacity="0.14" />
                      <path d="M0 100 C180 75, 340 105, 497 85 L497 120 L0 120 Z" fill="#ffffff" fillOpacity="0.10" />
                    </svg>
                    <div className="relative z-10">
                      <p className="text-xs font-semibold text-white/90">Check-in Today</p>
                      <p className="text-3xl font-black text-white mt-1 tracking-tight">{checkinRecords.length}</p>
                    </div>
                    <p className="relative z-10 text-xs text-white/80">members checked-in</p>
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden shadow-xs border border-slate-200/50 bg-[#2bc155]">
                    <Image
                      src="/brand/coad-card-checkin.png"
                      alt={`Check in hari ini: ${checkinRecords.length}`}
                      width={497}
                      height={120}
                      className="w-full h-auto object-cover block"
                      priority
                      unoptimized
                    />
                    {/* Dynamic count overlay if count changes from 2 */}
                    {checkinRecords.length !== 2 && (
                      <div className="absolute top-[32px] sm:top-[34px] left-[16px] sm:left-[19px] bg-[#2bc155] text-white text-3xl font-extrabold pr-3 tracking-tight leading-none">
                        {checkinRecords.length}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Row 2: Member Aktif, Member Baru, Follow Up Member Expired (Spacious 1:1 match to COAD) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                
                {/* 2.1 Member Aktif (3 cols / 25%) */}
                <div className="md:col-span-3 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between min-h-[140px]">
                  <p className="text-xs font-semibold text-slate-500">{lang === 'en' ? 'Active Members' : 'Member Aktif'}</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">227</p>
                  <p className="text-xs text-slate-400 mt-2">{lang === 'en' ? 'of 315 total members' : 'dari 315 total member'}</p>
                </div>

                {/* 2.2 Member Baru Bulan Ini (3 cols / 25%) */}
                <div className="md:col-span-3 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between min-h-[140px]">
                  <p className="text-xs font-semibold text-slate-500">{lang === 'en' ? 'New Members This Month' : 'Member Baru Bulan Ini'}</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">315</p>
                  <p className="text-xs text-slate-400 mt-2">{lang === 'en' ? 'registered November 2026' : 'terdaftar November 2026'}</p>
                </div>

                {/* 2.3 Follow Up Member Expired (6 cols / 50% - Pure Tailwind CSS + SVG, Zero Glitch / Halo) */}
                <div className="md:col-span-6 relative overflow-hidden rounded-2xl bg-[#c4141c] p-5 sm:p-6 text-white shadow-2xs flex flex-col justify-between min-h-[160px]">
                  {/* Decorative Subtle Wave Background */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    viewBox="0 0 687 208"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M180 208C320 170 460 205 687 135V208H180Z"
                      fill="#a81016"
                      fillOpacity="0.45"
                    />
                    <path
                      d="M0 208C160 200 320 160 520 185C590 192 645 180 687 165V208H0Z"
                      fill="#8e0e13"
                      fillOpacity="0.25"
                    />
                    <path
                      d="M140 208C280 175 420 195 687 138"
                      stroke="white"
                      strokeOpacity="0.2"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Header: Title & Lihat semua link */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-white tracking-tight whitespace-nowrap">
                      {lang === 'en' ? 'Follow Up Expired Members' : 'Follow Up Member Expired'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('members')}
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-xs sm:text-sm font-medium text-white/90 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>{lang === 'en' ? 'View all' : 'Lihat semua'}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </button>
                  </div>

                  {/* Member Pills */}
                  <div className="relative z-10 flex flex-col gap-2.5 mt-3 sm:mt-4">
                    {/* Pill 1: Budi Santoso */}
                    <button
                      type="button"
                      onClick={() =>
                        handleOpenFollowUp({
                          code: 'M-0283',
                          name: 'Budi Santoso',
                          expiredDate: '28/09/2026',
                          phone: '081901000283',
                        })
                      }
                      className="w-full flex items-center justify-between px-4 sm:px-5 py-2.5 rounded-full border border-white/40 bg-transparent hover:bg-white text-white hover:text-[#c4141c] hover:border-white transition-all text-left cursor-pointer group shadow-2xs"
                    >
                      <span className="text-xs sm:text-sm font-semibold tracking-wide">
                        Budi Santoso
                      </span>
                      <span className="shrink-0 flex items-center justify-center">
                        {/* Normal: Speech bubble with 3 dots */}
                        <svg className="w-4 h-4 fill-current block group-hover:hidden" viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 0 1-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                        </svg>
                        {/* Hover: Chevron right arrow (matches user's screenshot exactly) */}
                        <svg className="w-4 h-4 text-current hidden group-hover:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </span>
                    </button>

                    {/* Pill 2: Rian Pratama */}
                    <button
                      type="button"
                      onClick={() =>
                        handleOpenFollowUp({
                          code: 'M-0282',
                          name: 'Rian Pratama',
                          expiredDate: '28/09/2026',
                          phone: '081901000282',
                        })
                      }
                      className="w-full flex items-center justify-between px-4 sm:px-5 py-2.5 rounded-full border border-white/40 bg-transparent hover:bg-white text-white hover:text-[#c4141c] hover:border-white transition-all text-left cursor-pointer group shadow-2xs"
                    >
                      <span className="text-xs sm:text-sm font-semibold tracking-wide">
                        Rian Pratama
                      </span>
                      <span className="shrink-0 flex items-center justify-center">
                        {/* Normal: Speech bubble with 3 dots */}
                        <svg className="w-4 h-4 fill-current block group-hover:hidden" viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 0 1-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                        </svg>
                        {/* Hover: Chevron right arrow (matches user's screenshot exactly) */}
                        <svg className="w-4 h-4 text-current hidden group-hover:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 3: Penjualan Membership, Penjualan Add-on, Penjualan Kasir */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* 3.1 Penjualan Membership */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">{lang === 'en' ? 'Membership Sales' : 'Penjualan Membership'}</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">Rp 0</p>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2">
                    <p className="text-xs text-slate-400">{lang === 'en' ? '0 packages sold' : '0 paket terjual'}</p>
                    <button
                      onClick={() => setActiveTab('packages')}
                      className="text-xs font-bold text-slate-900 hover:text-blue-600 cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'en' ? 'View details' : 'Lihat detail'}
                    </button>
                  </div>
                </div>

                {/* 3.2 Penjualan Add-on */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">{lang === 'en' ? 'Add-on Sales' : 'Penjualan Add-on'}</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">Rp 0</p>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2">
                    <p className="text-xs text-slate-400">{lang === 'en' ? '0 transactions' : '0 transaksi'}</p>
                    <button
                      onClick={() => setActiveTab('addon')}
                      className="text-xs font-bold text-slate-900 hover:text-blue-600 cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'en' ? 'View details' : 'Lihat detail'}
                    </button>
                  </div>
                </div>

                {/* 3.3 Penjualan Kasir */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">{lang === 'en' ? 'Cashier Sales' : 'Penjualan Kasir'}</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">Rp 0</p>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2">
                    <p className="text-xs text-slate-400">{lang === 'en' ? '0 transactions' : '0 transaksi'}</p>
                    <button
                      onClick={() => setActiveTab('pos')}
                      className="text-xs font-bold text-slate-900 hover:text-blue-600 cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'en' ? 'View details' : 'Lihat detail'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 4: Tren Pemasukan & Presensi Member Charts (100% Identik ke Sistem COAD) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                
                {/* 4.1 Tren Pemasukan (Line & Area Chart) */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">{lang === 'en' ? 'Revenue Trend' : 'Tren Pemasukan'}</h3>
                    <div className="relative">
                      <select
                        value={trendFilter}
                        onChange={(e) => setTrendFilter(e.target.value as TimeFilter)}
                        className="appearance-none text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg pl-3 pr-7 py-1.5 cursor-pointer hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900 shadow-2xs transition"
                      >
                        <option value="7days">{lang === 'en' ? 'Last 7 Days' : '7 Hari Terakhir'}</option>
                        <option value="30days">{lang === 'en' ? 'Last 30 Days' : '30 Hari Terakhir'}</option>
                      </select>
                      <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-400">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  {/* Interactive Legend Matching COAD */}
                  <div className="flex items-center justify-center gap-4 text-xs text-slate-600 my-2">
                    <button
                      type="button"
                      onClick={() => setShowMembership(!showMembership)}
                      className={`inline-flex items-center gap-1.5 transition cursor-pointer select-none ${
                        showMembership ? 'opacity-100' : 'opacity-40 line-through text-slate-400'
                      }`}
                      title={lang === 'en' ? 'Click to toggle Membership' : 'Klik untuk menyembunyikan / menampilkan Membership'}
                    >
                      <span className="w-3 h-3 rounded-[2px] border-2 border-[#4099ff] bg-transparent" />
                      <span>Membership</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowAddon(!showAddon)}
                      className={`inline-flex items-center gap-1.5 transition cursor-pointer select-none ${
                        showAddon ? 'opacity-100' : 'opacity-40 line-through text-slate-400'
                      }`}
                      title={lang === 'en' ? 'Click to toggle Add-on' : 'Klik untuk menyembunyikan / menampilkan Add-on'}
                    >
                      <span className="w-3 h-3 rounded-[2px] border-2 border-[#18bb85] bg-transparent" />
                      <span>Add-on</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowPos(!showPos)}
                      className={`inline-flex items-center gap-1.5 transition cursor-pointer select-none ${
                        showPos ? 'opacity-100' : 'opacity-40 line-through text-slate-400'
                      }`}
                      title={lang === 'en' ? 'Click to toggle POS (Cashier)' : 'Klik untuk menyembunyikan / menampilkan POS (Kasir)'}
                    >
                      <span className="w-3 h-3 rounded-[2px] border-2 border-[#64748b] bg-transparent" />
                      <span>{lang === 'en' ? 'POS (Cashier)' : 'POS (Kasir)'}</span>
                    </button>
                  </div>

                  {/* Chart Area */}
                  <div className="relative w-full overflow-hidden mt-1">
                    <svg
                      viewBox="0 0 540 215"
                      className="w-full h-auto block select-none"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <defs>
                        <linearGradient id="addonGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#18bb85" stopOpacity="0.22" />
                          <stop offset="85%" stopColor="#18bb85" stopOpacity="0.04" />
                          <stop offset="100%" stopColor="#18bb85" stopOpacity="0.0" />
                        </linearGradient>
                        <linearGradient id="membershipGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4099ff" stopOpacity="0.20" />
                          <stop offset="85%" stopColor="#4099ff" stopOpacity="0.04" />
                          <stop offset="100%" stopColor="#4099ff" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Gridlines & Y-Axis Labels */}
                      {[
                        { y: 15, label: 'Rp 8.000.000' },
                        { y: 35, label: 'Rp 7.000.000' },
                        { y: 55, label: 'Rp 6.000.000' },
                        { y: 75, label: 'Rp 5.000.000' },
                        { y: 95, label: 'Rp 4.000.000' },
                        { y: 115, label: 'Rp 3.000.000' },
                        { y: 135, label: 'Rp 2.000.000' },
                        { y: 155, label: 'Rp 1.000.000' },
                        { y: 175, label: 'Rp 0' },
                      ].map((grid) => (
                        <g key={grid.label}>
                          <line
                            x1="78"
                            y1={grid.y}
                            x2="525"
                            y2={grid.y}
                            stroke="#e2e8f0"
                            strokeWidth="0.8"
                          />
                          <text
                            x="72"
                            y={grid.y + 3.5}
                            textAnchor="end"
                            fill="#94a3b8"
                            fontSize="10"
                            fontFamily="system-ui, sans-serif"
                          >
                            {grid.label}
                          </text>
                        </g>
                      ))}

                      {/* Add-on Area & Smooth Bezier Line (Green) */}
                      {showAddon && (
                        <g>
                          <path
                            d="M 85 29 C 110 45, 130 70, 155 73 C 180 76, 200 66, 225 70 C 255 75, 275 174, 295 175 L 505 175 L 505 175 L 85 175 Z"
                            fill="url(#addonGradient)"
                          />
                          <path
                            d="M 85 29 C 110 45, 130 70, 155 73 C 180 76, 200 66, 225 70 C 255 75, 275 174, 295 175 L 505 175"
                            fill="none"
                            stroke="#18bb85"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* Data points dots */}
                          {[
                            { cx: 85, cy: 29 },
                            { cx: 155, cy: 73 },
                            { cx: 225, cy: 70 },
                            { cx: 295, cy: 175 },
                            { cx: 365, cy: 175 },
                            { cx: 435, cy: 175 },
                            { cx: 505, cy: 175 },
                          ].map((pt, i) => (
                            <circle
                              key={i}
                              cx={pt.cx}
                              cy={pt.cy}
                              r="3.5"
                              fill="#18bb85"
                              stroke="#ffffff"
                              strokeWidth="1.2"
                            />
                          ))}
                        </g>
                      )}

                      {/* Membership Area & Smooth Bezier Line (Blue) */}
                      {showMembership && (
                        <g>
                          <path
                            d="M 85 93 C 110 125, 130 158, 155 163 C 180 168, 200 170, 225 171 C 250 172, 275 174, 295 175 L 505 175 L 505 175 L 85 175 Z"
                            fill="url(#membershipGradient)"
                          />
                          <path
                            d="M 85 93 C 110 125, 130 158, 155 163 C 180 168, 200 170, 225 171 C 250 172, 275 174, 295 175 L 505 175"
                            fill="none"
                            stroke="#4099ff"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* Data points dots */}
                          {[
                            { cx: 85, cy: 93 },
                            { cx: 155, cy: 163 },
                            { cx: 225, cy: 171 },
                            { cx: 295, cy: 175 },
                            { cx: 365, cy: 175 },
                            { cx: 435, cy: 175 },
                            { cx: 505, cy: 175 },
                          ].map((pt, i) => (
                            <circle
                              key={i}
                              cx={pt.cx}
                              cy={pt.cy}
                              r="3.5"
                              fill="#4099ff"
                              stroke="#ffffff"
                              strokeWidth="1.2"
                            />
                          ))}
                        </g>
                      )}

                      {/* X-Axis Labels */}
                      {[
                        { x: 85, date: '17 Nov' },
                        { x: 155, date: '18 Nov' },
                        { x: 225, date: '19 Nov' },
                        { x: 295, date: '20 Nov' },
                        { x: 365, date: '21 Nov' },
                        { x: 435, date: '22 Nov' },
                        { x: 505, date: '23 Nov' },
                      ].map((item, idx) => (
                        <text
                          key={idx}
                          x={item.x}
                          y="198"
                          textAnchor="middle"
                          fill="#94a3b8"
                          fontSize="11"
                          fontFamily="system-ui, sans-serif"
                        >
                          {item.date}
                        </text>
                      ))}

                      {/* Interactive Invisible Hover Columns */}
                      {[
                        { x: 85, date: '17 Nov', add: 'Rp 7.300.000', mem: 'Rp 4.100.000' },
                        { x: 155, date: '18 Nov', add: 'Rp 5.100.000', mem: 'Rp 600.000' },
                        { x: 225, date: '19 Nov', add: 'Rp 5.250.000', mem: 'Rp 200.000' },
                        { x: 295, date: '20 Nov', add: 'Rp 0', mem: 'Rp 0' },
                        { x: 365, date: '21 Nov', add: 'Rp 0', mem: 'Rp 0' },
                        { x: 435, date: '22 Nov', add: 'Rp 0', mem: 'Rp 0' },
                        { x: 505, date: '23 Nov', add: 'Rp 0', mem: 'Rp 0' },
                      ].map((col, idx) => (
                        <rect
                          key={idx}
                          x={col.x - 30}
                          y="10"
                          width="60"
                          height="170"
                          fill="transparent"
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredTrendIdx(idx)}
                          onMouseLeave={() => setHoveredTrendIdx(null)}
                        />
                      ))}
                    </svg>

                    {/* Tooltip Popup */}
                    {hoveredTrendIdx !== null && (
                      <div
                        className="absolute top-2 pointer-events-none z-20 bg-slate-900/95 text-white text-[11px] p-2.5 rounded-lg shadow-xl backdrop-blur-xs transition-all border border-slate-700"
                        style={{
                          left: `${Math.min(Math.max((hoveredTrendIdx * 14.2) + 12, 10), 65)}%`,
                        }}
                      >
                        <p className="font-bold text-slate-300 border-b border-slate-700 pb-1 mb-1">
                          {[
                            '17 Nov 2026',
                            '18 Nov 2026',
                            '19 Nov 2026',
                            '20 Nov 2026',
                            '21 Nov 2026',
                            '22 Nov 2026',
                            '23 Nov 2026',
                          ][hoveredTrendIdx]}
                        </p>
                        {showAddon && (
                          <p className="text-emerald-400 font-medium">
                            Add-on: {[
                              'Rp 7.300.000',
                              'Rp 5.100.000',
                              'Rp 5.250.000',
                              'Rp 0',
                              'Rp 0',
                              'Rp 0',
                              'Rp 0',
                            ][hoveredTrendIdx]}
                          </p>
                        )}
                        {showMembership && (
                          <p className="text-blue-400 font-medium">
                            Membership: {[
                              'Rp 4.100.000',
                              'Rp 600.000',
                              'Rp 200.000',
                              'Rp 0',
                              'Rp 0',
                              'Rp 0',
                              'Rp 0',
                            ][hoveredTrendIdx]}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* 4.2 Presensi Member (Bar Chart) */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">{lang === 'en' ? 'Member Attendance' : 'Presensi Member'}</h3>
                    <div className="relative">
                      <select
                        value={presensiFilter}
                        onChange={(e) => setPresensiFilter(e.target.value as TimeFilter)}
                        className="appearance-none text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg pl-3 pr-7 py-1.5 cursor-pointer hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900 shadow-2xs transition"
                      >
                        <option value="7days">{lang === 'en' ? 'Last 7 Days' : '7 Hari Terakhir'}</option>
                        <option value="30days">{lang === 'en' ? 'Last 30 Days' : '30 Hari Terakhir'}</option>
                      </select>
                      <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-400">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  {/* Spacer to match header spacing of left card */}
                  <div className="h-6 my-2" />

                  {/* Chart Area */}
                  <div className="relative w-full overflow-hidden mt-1">
                    <svg
                      viewBox="0 0 540 215"
                      className="w-full h-auto block select-none"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      {/* Gridlines & Y-Axis Labels (0, 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88) */}
                      {[
                        { y: 15, label: '88' },
                        { y: 29.5, label: '80' },
                        { y: 44.1, label: '72' },
                        { y: 58.6, label: '64' },
                        { y: 73.2, label: '56' },
                        { y: 87.7, label: '48' },
                        { y: 102.3, label: '40' },
                        { y: 116.8, label: '32' },
                        { y: 131.4, label: '24' },
                        { y: 145.9, label: '16' },
                        { y: 160.5, label: '8' },
                        { y: 175, label: '0' },
                      ].map((grid) => (
                        <g key={grid.label}>
                          <line
                            x1="40"
                            y1={grid.y}
                            x2="525"
                            y2={grid.y}
                            stroke="#e2e8f0"
                            strokeWidth="0.8"
                          />
                          <text
                            x="32"
                            y={grid.y + 3.5}
                            textAnchor="end"
                            fill="#94a3b8"
                            fontSize="10"
                            fontFamily="system-ui, sans-serif"
                          >
                            {grid.label}
                          </text>
                        </g>
                      ))}

                      {/* Bars: Dark Slate Blue #3d4b5e matching COAD */}
                      {/* 17 Nov: low bar (3 check-in) */}
                      <rect
                        x="59"
                        y="169.5"
                        width="32"
                        height="5.5"
                        rx="2"
                        fill="#3d4b5e"
                        className="transition-all hover:opacity-85"
                      />

                      {/* 19 Nov: high bar (80 check-in, reaches line 80!) */}
                      <rect
                        x="199"
                        y="29.5"
                        width="32"
                        height="145.5"
                        rx="3"
                        fill="#3d4b5e"
                        className="transition-all hover:opacity-85"
                      />

                      {/* 23 Nov: low bar (2 check-in, matches checkinRecords.length) */}
                      <rect
                        x="479"
                        y={checkinRecords.length > 2 ? `${175 - (checkinRecords.length / 88) * 160}` : "171.4"}
                        width="32"
                        height={checkinRecords.length > 2 ? `${(checkinRecords.length / 88) * 160}` : "3.6"}
                        rx="2"
                        fill="#3d4b5e"
                        className="transition-all hover:opacity-85"
                      />

                      {/* X-Axis Labels */}
                      {[
                        { x: 75, date: '17 Nov' },
                        { x: 145, date: '18 Nov' },
                        { x: 215, date: '19 Nov' },
                        { x: 285, date: '20 Nov' },
                        { x: 355, date: '21 Nov' },
                        { x: 425, date: '22 Nov' },
                        { x: 495, date: '23 Nov' },
                      ].map((item, idx) => (
                        <text
                          key={idx}
                          x={item.x}
                          y="198"
                          textAnchor="middle"
                          fill="#94a3b8"
                          fontSize="11"
                          fontFamily="system-ui, sans-serif"
                        >
                          {item.date}
                        </text>
                      ))}

                      {/* Interactive Invisible Hover Columns */}
                      {[
                        { x: 75, date: '17 Nov', count: 3 },
                        { x: 145, date: '18 Nov', count: 0 },
                        { x: 215, date: '19 Nov', count: 80 },
                        { x: 285, date: '20 Nov', count: 0 },
                        { x: 355, date: '21 Nov', count: 0 },
                        { x: 425, date: '22 Nov', count: 0 },
                        { x: 495, date: '23 Nov', count: checkinRecords.length },
                      ].map((col, idx) => (
                        <rect
                          key={idx}
                          x={col.x - 30}
                          y="15"
                          width="60"
                          height="165"
                          fill="transparent"
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredPresensiIdx(idx)}
                          onMouseLeave={() => setHoveredPresensiIdx(null)}
                        />
                      ))}
                    </svg>

                    {/* Tooltip Popup */}
                    {hoveredPresensiIdx !== null && (
                      <div
                        className="absolute top-2 pointer-events-none z-20 bg-slate-900/95 text-white text-[11px] p-2.5 rounded-lg shadow-xl backdrop-blur-xs transition-all border border-slate-700"
                        style={{
                          left: `${Math.min(Math.max((hoveredPresensiIdx * 14.2) + 8, 8), 68)}%`,
                        }}
                      >
                        <p className="font-bold text-slate-300 border-b border-slate-700 pb-1 mb-1">
                          {[
                            '17 Nov 2026',
                            '18 Nov 2026',
                            '19 Nov 2026',
                            '20 Nov 2026',
                            '21 Nov 2026',
                            '22 Nov 2026',
                            '23 Nov 2026 (Hari Ini)',
                          ][hoveredPresensiIdx]}
                        </p>
                        <p className="text-white font-medium">
                          Presensi:{' '}
                          <span className="font-bold text-blue-400">
                            {[3, 0, 80, 0, 0, 0, checkinRecords.length][hoveredPresensiIdx]} Orang
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ═══════════ TAB 2: CHECK-IN PRESENSI MEMBER (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'checkin' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Member Attendance Check-in' : 'Check-in Presensi Member'}
                </h1>
              </div>

              {/* Card 1: Scan QR atau Cari Member */}
              <div className="bg-white border border-slate-200/80 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-slate-100 text-slate-700" aria-hidden="true">
                      <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z" />
                      </svg>
                    </span>
                    <h2 className="text-sm font-semibold text-slate-800">
                      {lang === 'en' ? 'Scan QR or Search Member' : 'Scan QR atau Cari Member'}
                    </h2>
                  </div>
                  <span className="text-xs text-slate-500">
                    {lang === 'en' ? 'Input automatically focused for scanner' : 'Input otomatis fokus untuk scanner'}
                  </span>
                </div>

                <div className="relative">
                  <label htmlFor="checkin-scan-input" className="sr-only">
                    {lang === 'en' ? 'Scan member QR or search member' : 'Scan QR kartu member atau cari member'}
                  </label>
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400" aria-hidden="true">
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                  </div>
                  <input
                    id="checkin-scan-input"
                    type="text"
                    autoFocus
                    autoComplete="off"
                    value={checkinInput}
                    onChange={(e) => setCheckinInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handlePerformCheckin();
                      }
                    }}
                    placeholder={lang === 'en' ? 'Scan card QR, type name, code (M-0001), or phone...' : 'Scan QR kartu, ketik nama, kode (M-0001), atau HP...'}
                    className="w-full pl-11 pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50/50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-0 focus:border-slate-300 transition"
                  />
                </div>

                {checkinSuccessMsg && (
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
                    <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{checkinSuccessMsg}</span>
                  </div>
                )}
              </div>

              {/* Card 2: PRESENSI HARI INI */}
              <div className="bg-white border border-slate-200/80 rounded-xl p-4 sm:p-5 shadow-2xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-green-100 text-green-700" aria-hidden="true">
                      <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75" />
                      </svg>
                    </span>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      {lang === 'en' ? `Today's Attendance (${checkinRecords.length})` : `Presensi Hari Ini (${checkinRecords.length})`}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500">{lang === 'en' ? 'Realtime attendance verification' : 'Verifikasi kehadiran realtime'}</span>
                </div>

                <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto" role="region" aria-label="Daftar presensi hari ini" tabIndex={0}>
                  {checkinRecords.map((item) => (
                    <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 py-2.5 text-sm">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <span className="font-mono text-slate-500 text-xs tabular-nums">{item.time}</span>
                        <span className="font-medium text-slate-800">{item.name}</span>
                        <span className="text-xs text-slate-400 font-mono">({item.code})</span>
                      </div>
                      <span className="inline-flex items-center w-fit text-xs text-green-700 font-medium bg-green-100 px-2 py-0.5 rounded border border-green-300">
                        {item.status === 'Check-in Berhasil' && lang === 'en' ? 'Check-in Successful' : item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB 3: DATA MEMBER (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'members' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">{lang === 'en' ? 'Members' : 'Member'}</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Page Title & Tambah Member Button */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Members' : 'Member'}
                </h1>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                  <span className="text-base leading-none font-bold">+</span>
                  <span>{lang === 'en' ? 'Add Member' : 'Tambah Member'}</span>
                </button>
              </div>

              {/* Status Segmented Filter Tabs */}
              <div className="flex justify-center mt-2 sm:mt-3">
                <div className="inline-flex rounded-xl shadow-2xs border border-slate-200/90 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setMemberStatusTab('all')}
                    className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      memberStatusTab === 'all'
                        ? 'bg-[#0f172a] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>{lang === 'en' ? 'All' : 'Semua'}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        memberStatusTab === 'all'
                          ? 'bg-white text-slate-900'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      315
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMemberStatusTab('active')}
                    className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      memberStatusTab === 'active'
                        ? 'bg-[#0f172a] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>{lang === 'en' ? 'Active' : 'Aktif'}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        memberStatusTab === 'active'
                          ? 'bg-white text-slate-900'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      176
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMemberStatusTab('inactive')}
                    className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      memberStatusTab === 'inactive'
                        ? 'bg-[#0f172a] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>{lang === 'en' ? 'Inactive' : 'Tidak Aktif'}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        memberStatusTab === 'inactive'
                          ? 'bg-white text-slate-900'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      139
                    </span>
                  </button>
                </div>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search & Filter Toolbar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center gap-2">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={memberSearch}
                      onChange={(e) => setMemberSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search name, member code, or phone...' : 'Cari nama, kode member, atau no...'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>

                  {/* Funnel Filter Icon Button with badge 0 */}
                  <button
                    type="button"
                    className="relative p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition cursor-pointer"
                    title={lang === 'en' ? 'Filter Data' : 'Filter Data'}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                    </svg>
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-100 border border-slate-300 text-slate-600 text-[10px] font-bold flex items-center justify-center">
                      0
                    </span>
                  </button>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Code' : 'Kode'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Member Name' : 'Nama Member'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Phone / WhatsApp' : 'No. HP / WA'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Membership Status' : 'Status Membership'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Latest Package' : 'Paket Terakhir'}</th>
                        <th className="py-3 px-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredMembers.map((m) => (
                        <tr
                          key={m.code}
                          onClick={() => setSelectedMember(m)}
                          className="hover:bg-slate-50/70 transition cursor-pointer"
                        >
                          <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900 text-xs sm:text-sm">
                            {m.code}
                          </td>
                          <td className="py-3.5 px-4 font-medium text-slate-900 text-xs sm:text-sm">
                            {m.name}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-slate-700 text-xs sm:text-sm">
                            {m.phone}
                          </td>
                          <td className="py-3.5 px-4">
                            {m.statusType === 'active' ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                                <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{m.status}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600">
                                <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{m.status}</span>
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700 text-xs sm:text-sm">
                            {m.package}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedMember(m);
                              }}
                              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                              title="Aksi Member"
                            >
                              <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB 4: PAKET MEMBERSHIP (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'packages' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">{lang === 'en' ? 'Membership Plans' : 'Paket Membership'}</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title & Tambah Paket Membership Button */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Membership Plans' : 'Paket Membership'}
                </h1>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                  <span className="text-base leading-none font-bold">+</span>
                  <span>{lang === 'en' ? 'Add Membership Plan' : 'Tambah Paket Membership'}</span>
                </button>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search Bar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={packageSearch}
                      onChange={(e) => setPackageSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search plan name...' : 'Cari nama paket...'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Plan Name' : 'Nama Paket'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Type' : 'Tipe'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Price' : 'Harga'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Duration' : 'Durasi'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Quota' : 'Kuota'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Price Lock</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Active' : 'Aktif'}</th>
                        <th className="py-3 px-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredPackages.map((pkg) => (
                        <tr key={pkg.name} className="hover:bg-slate-50/70 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-medium text-slate-900 text-xs sm:text-sm">
                            {pkg.name}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                pkg.type === 'Insidentil'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {lang === 'en' && pkg.type === 'Insidentil' ? 'Incidental' : pkg.type}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-medium text-slate-800 text-xs sm:text-sm">
                            {pkg.price}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600">
                              {lang === 'en'
                                ? pkg.duration.replace('Hari', 'Days').replace('Bulan', 'Months')
                                : pkg.duration}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            {pkg.quota !== '-' ? (
                              <span className="text-red-600 font-semibold text-xs">{pkg.quota}</span>
                            ) : (
                              <span className="text-slate-300">-</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            {pkg.priceLock ? (
                              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                            ) : (
                              <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            {pkg.active ? (
                              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                            ) : (
                              <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer transition"
                            >
                              <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                              </svg>
                              <span>Edit</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: TRANSAKSI MEMBERSHIP (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'membership-transactions' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">{lang === 'en' ? 'Membership Transactions' : 'Transaksi Membership'}</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title & Tambah Transaksi Button */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Membership Transactions' : 'Transaksi Membership'}
                </h1>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                  <span className="text-base leading-none font-bold">+</span>
                  <span>{lang === 'en' ? 'Add Transaction' : 'Tambah Transaksi'}</span>
                </button>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search & Filter Toolbar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center gap-2">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={membershipTxSearch}
                      onChange={(e) => setMembershipTxSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search invoice, member name, plan...' : 'Cari invoice, nama member, pake...'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>

                  {/* Funnel Filter Icon Button with badge 0 */}
                  <button
                    type="button"
                    className="relative p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition cursor-pointer"
                    title={lang === 'en' ? 'Filter Transactions' : 'Filter Transaksi'}
                    aria-label={lang === 'en' ? 'Filter Transactions' : 'Filter Transaksi'}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                    </svg>
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-100 border border-slate-300 text-slate-600 text-[10px] font-bold flex items-center justify-center">
                      0
                    </span>
                  </button>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>Invoice</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Date' : 'Tanggal'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Member</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Plan' : 'Paket'}</th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>Total</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Method' : 'Metode'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Status</th>
                        <th className="py-3 px-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredMembershipTransactions.map((tx) => (
                        <tr key={tx.invoice} className="hover:bg-slate-50/75 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-mono text-xs text-slate-800">
                            {tx.invoice}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">
                            {tx.date}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-900 text-xs">
                            {tx.member}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-700">
                            {tx.package}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-900 text-xs font-mono">
                            {tx.total}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700">
                              {lang === 'en' && tx.method === 'Tunai' ? 'Cash' : tx.method}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                              <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                              <span>{lang === 'en' && tx.status === 'Lunas' ? 'Paid' : tx.status}</span>
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                              title={lang === 'en' ? 'Options' : 'Menu Opsi'}
                              aria-label={lang === 'en' ? 'Options' : 'Menu Opsi'}
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: DATA COACH / PT (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'coaches' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">Coach / PT</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title & Tambah Coach Button */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Coach / PT
                </h1>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                  <span className="text-base leading-none font-bold">+</span>
                  <span>{lang === 'en' ? 'Add Coach' : 'Tambah Coach'}</span>
                </button>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search & Filter Toolbar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center gap-2">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={coachSearch}
                      onChange={(e) => setCoachSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search' : 'Cari'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>

                  {/* Funnel Filter Icon Button with badge 0 */}
                  <button
                    type="button"
                    className="relative p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition cursor-pointer"
                    title={lang === 'en' ? 'Filter Coach' : 'Filter Coach'}
                    aria-label={lang === 'en' ? 'Filter Coach' : 'Filter Coach'}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                    </svg>
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-100 border border-slate-300 text-slate-600 text-[10px] font-bold flex items-center justify-center">
                      0
                    </span>
                  </button>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Coach / PT Name' : 'Nama Coach / PT'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Type' : 'Tipe'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Specialization' : 'Spesialisasi'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Contact / WhatsApp' : 'Kontak / WA'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Status</th>
                        <th className="py-3 px-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredCoaches.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/75 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900 text-xs">
                            {c.name}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200/80">
                              {c.type}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-700">
                            {c.specialization}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-700 font-mono">
                            {c.phone}
                          </td>
                          <td className="py-3.5 px-4">
                            {c.active ? (
                              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                            ) : (
                              <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                              title={lang === 'en' ? 'Options' : 'Menu Opsi'}
                              aria-label={lang === 'en' ? 'Options' : 'Menu Opsi'}
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Pagination */}
                <div className="p-3.5 sm:p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{lang === 'en' ? 'Showing 1 to 4 of 4 results' : 'Menampilkan 1 sampai 4 dari 4 hasil'}</span>
                  <div className="flex items-center gap-2">
                    <span>{lang === 'en' ? 'per page' : 'per halaman'}</span>
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700 font-medium">
                      <span>10</span>
                      <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: ADD-ON (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'addon' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">Add-on</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title & Buat Add-on Button */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Add-on
                </h1>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                  <span className="text-base leading-none font-bold">+</span>
                  <span>{lang === 'en' ? 'Create Add-on' : 'Buat Add-on'}</span>
                </button>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search Bar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={addonSearch}
                      onChange={(e) => setAddonSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search add-on package...' : 'Cari paket add-on...'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Program / Package Name' : 'Nama Program / Paket'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Category' : 'Kategori'}</th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Quota' : 'Kuota'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Price' : 'Harga'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Active' : 'Aktif'}</th>
                        <th className="py-3 px-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredAddons.map((ad) => (
                        <tr key={ad.id} className="hover:bg-slate-50/75 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900 text-xs">
                            {ad.name}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-medium ${
                                ad.category === 'Personal Training (PT)'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200/60'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {ad.category}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">
                            {lang === 'en' ? ad.quota.replace('Sesi', 'Sessions') : ad.quota}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-900 text-xs font-mono">
                            {ad.price}
                          </td>
                          <td className="py-3.5 px-4">
                            {ad.active ? (
                              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                            ) : (
                              <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer transition"
                            >
                              <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                              </svg>
                              <span>Edit</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Pagination */}
                <div className="p-3.5 sm:p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{lang === 'en' ? 'Showing 1 to 6 of 6 results' : 'Menampilkan 1 sampai 6 dari 6 hasil'}</span>
                  <div className="flex items-center gap-2">
                    <span>{lang === 'en' ? 'per page' : 'per halaman'}</span>
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700 font-medium">
                      <span>10</span>
                      <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: TRANSAKSI SESI / PT (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'addon-transactions' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">{lang === 'en' ? 'Session / PT Transactions' : 'Transaksi Sesi / PT'}</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Session / PT Transactions' : 'Transaksi Sesi / PT'}
                </h1>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search & Filter Toolbar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center gap-2">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={addonTxSearch}
                      onChange={(e) => setAddonTxSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search' : 'Cari'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>

                  {/* Funnel Filter Icon Button with badge 0 */}
                  <button
                    type="button"
                    className="relative p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition cursor-pointer"
                    title={lang === 'en' ? 'Filter Transactions' : 'Filter Transaksi'}
                    aria-label={lang === 'en' ? 'Filter Transactions' : 'Filter Transaksi'}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                    </svg>
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-100 border border-slate-300 text-slate-600 text-[10px] font-bold flex items-center justify-center">
                      0
                    </span>
                  </button>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>Invoice</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Date' : 'Tanggal'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Member</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Session Plan' : 'Paket Sesi'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Coach / PT</th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>Total</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Method' : 'Metode'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Status</th>
                        <th className="py-3 px-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredAddonTransactions.map((tx) => (
                        <tr key={tx.invoice} className="hover:bg-slate-50/75 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-mono text-xs text-slate-800">
                            {tx.invoice}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">
                            {tx.date}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-900 text-xs">
                            {tx.member}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-700">
                            {tx.sessionPackage}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-700">
                            {tx.coach}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-900 text-xs font-mono">
                            {tx.total}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700">
                              {lang === 'en' && tx.method === 'Tunai' ? 'Cash' : tx.method}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                              <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                              <span>{lang === 'en' && tx.status === 'Lunas' ? 'Paid' : tx.status}</span>
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                              title={lang === 'en' ? 'Options' : 'Menu Opsi'}
                              aria-label={lang === 'en' ? 'Options' : 'Menu Opsi'}
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: KASIR POS (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'pos' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                {lang === 'en' ? 'POS Cashier' : 'Kasir POS'}
              </h1>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Product Catalog (7 cols) */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Search Bar */}
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={posSearch}
                      onChange={(e) => setPosSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search products (F2)' : 'Cari produk (F2)'}
                      className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition shadow-2xs"
                    />
                  </div>

                  {/* Category Pills */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'all', label: lang === 'en' ? 'All products' : 'Semua produk' },
                      { id: 'accessories', label: lang === 'en' ? 'Accessories' : 'Aksesoris' },
                      { id: 'drinks', label: lang === 'en' ? 'Beverages' : 'Minuman' },
                      { id: 'snacks', label: lang === 'en' ? 'Healthy Snacks' : 'Snack Sehat' },
                      { id: 'supplements', label: lang === 'en' ? 'Supplements' : 'Suplemen' },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setPosCategory(cat.id as any)}
                        className={`text-xs px-4 py-2 rounded-lg font-medium transition cursor-pointer shadow-2xs ${
                          posCategory === cat.id
                            ? 'bg-slate-900 text-white font-semibold'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  {/* Products Grid (3 columns) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {filteredProducts.map((p) => {
                      const isOutOfStock = p.stock === 0;
                      const cartItem = cart.find((item) => item.product.id === p.id);
                      const isSelected = !!cartItem;

                      return (
                        <button
                          key={p.id}
                          type="button"
                          disabled={isOutOfStock}
                          onClick={() => addToCart(p)}
                          className={`text-left flex flex-col justify-between rounded-xl p-3.5 min-h-[110px] transition-all duration-150 relative cursor-pointer ${
                            isSelected
                              ? 'border-2 border-slate-900 bg-white shadow-xs'
                              : isOutOfStock
                              ? 'border border-slate-200 bg-white opacity-60 cursor-not-allowed'
                              : 'border border-slate-200 bg-white hover:border-slate-400 hover:shadow-xs'
                          }`}
                        >
                          {/* Selected Badge */}
                          {isSelected && (
                            <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                              {cartItem.qty}
                            </span>
                          )}

                          <div>
                            <p className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                              {p.name}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900 font-mono">
                              {p.formattedPrice}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                isOutOfStock
                                  ? 'bg-red-50 text-red-500 border border-red-100'
                                  : p.stock <= 5
                                  ? 'bg-amber-50 text-amber-600 border border-amber-100'
                                  : 'bg-slate-50 text-slate-500 border border-slate-100'
                              }`}
                            >
                              {p.stock}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Shopping Cart Panel (5 cols) */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-5 flex flex-col justify-between min-h-[380px]">
                  <div>
                    <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
                      <h3 className="text-sm font-bold text-slate-900">{lang === 'en' ? 'Payment Summary' : 'Ringkasan Pembayaran'}</h3>
                      {cart.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setCart([])}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-500 text-xs font-medium cursor-pointer transition"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                          </svg>
                          <span>{lang === 'en' ? 'Clear' : 'Kosongkan'}</span>
                        </button>
                      )}
                    </div>

                    <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto my-3 pr-1">
                      {cart.length === 0 ? (
                        <div className="py-12 text-center text-xs text-slate-400">
                          {lang === 'en' ? 'Cart is empty. Select products on the left to add items.' : 'Keranjang kosong. Pilih produk di samping untuk menambah item.'}
                        </div>
                      ) : (
                        cart.map((item) => (
                          <div key={item.product.id} className="py-3 text-xs space-y-2">
                            <div className="flex items-start justify-between">
                              <span className="font-bold text-slate-900 leading-snug">{item.product.name}</span>
                              <span className="font-bold text-slate-900 font-mono shrink-0 ml-2">
                                Rp {(item.product.price * item.qty).toLocaleString('id-ID')}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {lang === 'en' ? 'Bottle' : 'Botol'} - {item.product.formattedPrice}
                            </div>
                            <div className="flex items-center justify-between pt-1">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(item.product.id, -1)}
                                  className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="w-5 text-center font-mono font-bold text-xs text-slate-900">
                                  {item.qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(item.product.id, 1)}
                                  className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.product.id, -item.qty)}
                                className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                                title={lang === 'en' ? 'Remove Item' : 'Hapus Item'}
                                aria-label={lang === 'en' ? 'Remove Item' : 'Hapus Item'}
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Cart Total & Checkout */}
                  <div className="pt-4 border-t border-slate-100 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        {lang === 'en' ? 'TOTAL PAYMENT' : 'TOTAL PEMBAYARAN'}
                      </span>
                      <span className="text-xl font-bold text-slate-900 font-mono">
                        Rp {cartTotal.toLocaleString('id-ID')}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={cart.length === 0}
                      onClick={() => {
                        setTrxId(`POS-20261119-ST204635-${Math.floor(1000 + Math.random() * 9000)}`);
                        setReceiptModal(true);
                      }}
                      className={`w-full py-3 rounded-xl text-sm font-bold transition shadow-xs cursor-pointer flex items-center justify-center gap-2 ${
                        cart.length === 0
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          : 'bg-[#0f172a] hover:bg-black text-white active:scale-[0.98]'
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6H2.25m0 0v10.5m0-10.5h16.5m-16.5 0V3.75A.75.75 0 0 1 3 3h.75m0 0h16.5m0 0v.75A.75.75 0 0 1 21 4.5m0 0v10.5m0-10.5H4.5m16.5 10.5V18.75a60.07 60.07 0 0 1-15.797 2.101c-.727.198-1.453-.342-1.453-1.096V15m17.25 0H3.75" />
                      </svg>
                      <span>{lang === 'en' ? 'Pay' : 'Bayar'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: TRANSAKSI POS (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'pos-transactions' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">{lang === 'en' ? 'POS Transactions' : 'Transaksi POS'}</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'POS Transactions' : 'Transaksi POS'}
                </h1>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search Bar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={posTxSearch}
                      onChange={(e) => setPosTxSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search invoice number...' : 'Cari nomor invoice...'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>Invoice</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Date' : 'Tanggal'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>Total</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">{lang === 'en' ? 'Method' : 'Metode'}</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Status</th>
                        <th className="py-3 px-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredPosTransactions.map((tx) => (
                        <tr key={tx.invoice} className="hover:bg-slate-50/75 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-mono text-xs text-slate-800">
                            {tx.invoice}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">
                            {tx.date}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-900 text-xs font-mono">
                            {tx.total}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700">
                              {lang === 'en' && tx.method === 'Tunai' ? 'Cash' : tx.method}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                              <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                              <span>{lang === 'en' && tx.status === 'Lunas' ? 'Paid' : tx.status}</span>
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                              title={lang === 'en' ? 'Options' : 'Menu Opsi'}
                              aria-label={lang === 'en' ? 'Options' : 'Menu Opsi'}
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: PRODUK (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">{lang === 'en' ? 'Products' : 'Produk'}</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title & Tambah Produk Button */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Products' : 'Produk'}
                </h1>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                  <span className="text-base leading-none font-bold">+</span>
                  <span>{lang === 'en' ? 'Add Product' : 'Tambah Produk'}</span>
                </button>
              </div>

              {/* Segmented Filter Pills */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200/80 shadow-2xs w-fit">
                <button
                  type="button"
                  onClick={() => setProductFilterTab('all')}
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    productFilterTab === 'all'
                      ? 'bg-[#0f172a] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{lang === 'en' ? 'All' : 'Semua'}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      productFilterTab === 'all'
                        ? 'bg-white text-slate-900'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    7
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setProductFilterTab('low-stock')}
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    productFilterTab === 'low-stock'
                      ? 'bg-[#0f172a] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{lang === 'en' ? 'Low / Out of Stock' : 'Stok Menipis / Habis'}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      productFilterTab === 'low-stock'
                        ? 'bg-white text-slate-900'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    3
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setProductFilterTab('inactive')}
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    productFilterTab === 'inactive'
                      ? 'bg-[#0f172a] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{lang === 'en' ? 'Inactive' : 'Nonaktif'}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      productFilterTab === 'inactive'
                        ? 'bg-white text-slate-900'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    0
                  </span>
                </button>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search & Filter Toolbar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center gap-2">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={productListSearch}
                      onChange={(e) => setProductListSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search product name or SKU...' : 'Cari nama produk atau SKU...'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>

                  {/* Funnel Filter Icon Button with badge 0 */}
                  <button
                    type="button"
                    className="relative p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition cursor-pointer"
                    title={lang === 'en' ? 'Filter Products' : 'Filter Produk'}
                    aria-label={lang === 'en' ? 'Filter Products' : 'Filter Produk'}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                    </svg>
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-100 border border-slate-300 text-slate-600 text-[10px] font-bold flex items-center justify-center">
                      0
                    </span>
                  </button>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Product' : 'Produk'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Selling Price' : 'Harga Jual'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Stock' : 'Stok'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Status</th>
                        <th className="py-3 px-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredProductList.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/75 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900 text-xs">
                            {p.name}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-900 text-xs font-mono">
                            {p.price}
                          </td>
                          <td className="py-3.5 px-4">
                            {p.stockType === 'out' ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600">
                                <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                </svg>
                                <span>{lang === 'en' ? 'Out of stock' : p.stockText}</span>
                              </span>
                            ) : p.stockType === 'low' ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600">
                                <svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                                </svg>
                                <span>{lang === 'en' ? 'Low stock (3)' : p.stockText}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                                <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                </svg>
                                <span>{lang === 'en' ? p.stockText.replace('Tersedia', 'In stock') : p.stockText}</span>
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                              <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                              </svg>
                              <span>{lang === 'en' && p.status === 'Aktif' ? 'Active' : p.status}</span>
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                              title={lang === 'en' ? 'Options' : 'Menu Opsi'}
                              aria-label={lang === 'en' ? 'Options' : 'Menu Opsi'}
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: KATEGORI PRODUK (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'product-categories' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">{lang === 'en' ? 'Product Categories' : 'Kategori Produk'}</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title & Tambah Kategori Button */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Product Categories' : 'Kategori Produk'}
                </h1>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                  <span className="text-base leading-none font-bold">+</span>
                  <span>{lang === 'en' ? 'Add Category' : 'Tambah Kategori'}</span>
                </button>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search Bar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={categorySearch}
                      onChange={(e) => setCategorySearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search category...' : 'Cari kategori...'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Category Name' : 'Nama Kategori'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Total Products' : 'Jumlah Produk'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredCategories.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/75 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900 text-xs">
                            {lang === 'en'
                              ? c.name === 'Aksesoris' ? 'Accessories'
                                : c.name === 'Minuman' ? 'Beverages'
                                : c.name === 'Snack Sehat' ? 'Healthy Snacks'
                                : c.name === 'Suplemen' ? 'Supplements'
                                : c.name
                              : c.name}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <span className="inline-block px-2.5 py-0.5 rounded border border-slate-200 text-slate-600 font-medium text-xs">
                              {c.productCount}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Pagination */}
                <div className="p-3.5 sm:p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{lang === 'en' ? 'Showing 1 to 4 of 4 results' : 'Menampilkan 1 sampai 4 dari 4 hasil'}</span>
                  <div className="flex items-center gap-2">
                    <span>{lang === 'en' ? 'per page' : 'per halaman'}</span>
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700 font-medium">
                      <span>10</span>
                      <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: SATUAN (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'product-units' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">{lang === 'en' ? 'Units' : 'Satuan'}</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title & Tambah Satuan Button */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Product Units' : 'Satuan'}
                </h1>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                  <span className="text-base leading-none font-bold">+</span>
                  <span>{lang === 'en' ? 'Add Unit' : 'Tambah Satuan'}</span>
                </button>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search Bar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={unitSearch}
                      onChange={(e) => setUnitSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search unit...' : 'Cari satuan...'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Name' : 'Nama'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 text-center">
                          <div className="inline-flex items-center justify-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Symbol' : 'Simbol'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredUnits.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50/75 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900 text-xs">
                            {lang === 'en'
                              ? u.name === 'Botol' ? 'Bottle'
                                : u.name === 'Sachet' ? 'Sachet'
                                : u.name === 'Pcs' ? 'Pcs'
                                : u.name === 'Box' ? 'Box'
                                : u.name
                              : u.name}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <span className="inline-block px-2.5 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-600 font-mono text-xs">
                              {u.symbol}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Pagination */}
                <div className="p-3.5 sm:p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{lang === 'en' ? 'Showing 1 to 4 of 4 results' : 'Menampilkan 1 sampai 4 dari 4 hasil'}</span>
                  <div className="flex items-center gap-2">
                    <span>{lang === 'en' ? 'per page' : 'per halaman'}</span>
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700 font-medium">
                      <span>10</span>
                      <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: STOK OPNAME (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'stock-opname' && (
            <div className="space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="hover:text-slate-700 cursor-pointer">{lang === 'en' ? 'Stock Opname' : 'Stok Opname'}</span>
                <span className="text-slate-400">&gt;</span>
                <span className="text-slate-700 font-medium">{lang === 'en' ? 'List' : 'Daftar'}</span>
              </div>

              {/* Title & Tambah Stok Opname Button */}
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {lang === 'en' ? 'Stock Opname' : 'Stok Opname'}
                </h1>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                  <span className="text-base leading-none font-bold">+</span>
                  <span>{lang === 'en' ? 'Add Stock Opname' : 'Tambah Stok Opname'}</span>
                </button>
              </div>

              {/* Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                {/* Search Bar */}
                <div className="p-3.5 sm:p-4 flex justify-end items-center">
                  <div className="relative w-full max-w-xs">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={opnameSearch}
                      onChange={(e) => setOpnameSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Search opname number...' : 'Cari nomor opname...'}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-y border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Opname No.' : 'No. Opname'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4">
                          <div className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                            <span>{lang === 'en' ? 'Date' : 'Tanggal'}</span>
                            <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Item</th>
                        <th className="py-3 px-4 font-semibold text-slate-700">Status</th>
                        <th className="py-3 px-4 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredStockOpname.map((o) => (
                        <tr key={o.id} className="hover:bg-slate-50/75 transition">
                          <td className="py-3.5 px-4 sm:px-6 font-mono font-semibold text-xs text-slate-900">
                            {o.code}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">
                            {o.date}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-block px-2 py-0.5 rounded border border-slate-200 text-slate-600 text-xs font-medium">
                              {o.itemsCount}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            {o.status === 'Draft' ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600">
                                <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                                </svg>
                                <span>Draft</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                                <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                </svg>
                                <span>{lang === 'en' ? 'Completed' : 'Selesai'}</span>
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-3">
                              <button
                                type="button"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer transition"
                              >
                                <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                </svg>
                                <span>{lang === 'en' ? 'View' : 'Lihat'}</span>
                              </button>
                              <button
                                type="button"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer transition"
                              >
                                <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                </svg>
                                <span>Edit</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Pagination */}
                <div className="p-3.5 sm:p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{lang === 'en' ? 'Showing 1 to 2 of 2 results' : 'Menampilkan 1 sampai 2 dari 2 hasil'}</span>
                  <div className="flex items-center gap-2">
                    <span>{lang === 'en' ? 'per page' : 'per halaman'}</span>
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700 font-medium">
                      <span>10</span>
                      <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: LAPORAN TRANSAKSI (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'transaction-reports' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                {lang === 'en' ? 'Transaction Report' : 'Laporan Transaksi'}
              </h1>

              {/* Filter Panel */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs space-y-3">
                {/* Periode row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mr-1">
                      {lang === 'en' ? 'PERIOD:' : 'PERIODE:'}
                    </span>
                    <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 shadow-2xs">
                      {[
                        { id: 'all', label: lang === 'en' ? 'All' : 'Semua' },
                        { id: 'today', label: lang === 'en' ? 'Today' : 'Hari Ini' },
                        { id: '7days', label: lang === 'en' ? '7 Days' : '7 Hari' },
                        { id: 'month', label: lang === 'en' ? 'This Month' : 'Bulan Ini' },
                        { id: 'custom', label: lang === 'en' ? 'Custom' : 'Kustom' },
                      ].map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setReportPeriod(p.id as any)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                            reportPeriod === p.id
                              ? 'bg-[#0f172a] text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50/60 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold shadow-2xs transition cursor-pointer self-start sm:self-auto"
                  >
                    <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0h2.25m-2.25 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m2.25-3.75c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m0 0h-2.25m2.25 0c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125M12 18.375v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 18.375c0 .621.504 1.125 1.125 1.125m-2.25 0h2.25" />
                    </svg>
                    <span>Export Excel</span>
                  </button>
                </div>

                {/* Cari row */}
                <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
                  <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mr-5">
                    {lang === 'en' ? 'SEARCH:' : 'CARI:'}
                  </span>
                  <div className="relative w-full max-w-sm">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={reportSearch}
                      onChange={(e) => setReportSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'TRX No. / invoice / member...' : 'No. TRX / invoice / member...'}
                      className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>
                </div>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-xs font-medium text-slate-500">{lang === 'en' ? 'Total Revenue' : 'Total Pendapatan'}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1 font-mono">Rp 0</p>
                  <p className="text-xs text-slate-400 mt-2">{lang === 'en' ? '0 completed transactions' : '0 transaksi selesai'}</p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-xs font-medium text-slate-500">{lang === 'en' ? 'Cash Payment' : 'Pembayaran Tunai (Cash)'}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1 font-mono">Rp 0</p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-xs font-medium text-slate-500">{lang === 'en' ? 'QRIS Payment' : 'Pembayaran QRIS'}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1 font-mono">Rp 0</p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-xs font-medium text-slate-500">{lang === 'en' ? 'Bank Transfer' : 'Pembayaran Transfer'}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1 font-mono">Rp 0</p>
                </div>
              </div>

              {/* Segmented Sub-tabs */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200/80 shadow-2xs w-fit">
                {[
                  { id: 'summary', label: lang === 'en' ? 'Summary' : 'Ringkasan' },
                  { id: 'membership', label: 'Membership (0)' },
                  { id: 'addon', label: 'Add-on (0)' },
                  { id: 'pos', label: lang === 'en' ? 'POS Cashier (0)' : 'Kasir POS (0)' },
                ].map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setReportSubTab(st.id as any)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      reportSubTab === st.id
                        ? 'bg-[#0f172a] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              {/* Detail Breakdown Panels (Ringkasan) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Sumber Pendapatan */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-4">
                    {lang === 'en' ? 'REVENUE SOURCE' : 'SUMBER PENDAPATAN'}
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div>
                        <p className="text-xs font-bold text-slate-900">Membership</p>
                        <p className="text-[11px] text-slate-400">{lang === 'en' ? '0 package transactions' : '0 transaksi paket'}</p>
                      </div>
                      <span className="text-xs font-bold text-slate-900 font-mono">Rp 0</span>
                    </div>

                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div>
                        <p className="text-xs font-bold text-slate-900">Add-on</p>
                        <p className="text-[11px] text-slate-400">{lang === 'en' ? '0 transactions' : '0 transaksi'}</p>
                      </div>
                      <span className="text-xs font-bold text-slate-900 font-mono">Rp 0</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-900">{lang === 'en' ? 'POS Cashier' : 'Kasir POS'}</p>
                        <p className="text-[11px] text-slate-400">{lang === 'en' ? '0 sales transactions' : '0 transaksi penjualan'}</p>
                      </div>
                      <span className="text-xs font-bold text-slate-900 font-mono">Rp 0</span>
                    </div>
                  </div>
                </div>

                {/* Metode Pembayaran */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-4">
                    {lang === 'en' ? 'PAYMENT METHODS' : 'METODE PEMBAYARAN'}
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-900">{lang === 'en' ? 'Cash' : 'Tunai'}</span>
                      <span className="text-xs font-bold text-slate-900 font-mono">Rp 0</span>
                    </div>

                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-900">QRIS</span>
                      <span className="text-xs font-bold text-slate-900 font-mono">Rp 0</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{lang === 'en' ? 'Bank Transfer' : 'Transfer Bank'}</span>
                      <span className="text-xs font-bold text-slate-900 font-mono">Rp 0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ TAB: LAPORAN PRESENSI (100% IDENTIK KE COAD) ═══════════ */}
          {activeTab === 'attendance-reports' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                {lang === 'en' ? 'Attendance Report' : 'Laporan Presensi'}
              </h1>

              {/* Filter Panel */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs space-y-3">
                {/* Periode row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mr-1">
                      {lang === 'en' ? 'PERIOD:' : 'PERIODE:'}
                    </span>
                    <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 shadow-2xs">
                      {[
                        { id: 'all', label: lang === 'en' ? 'All' : 'Semua' },
                        { id: 'today', label: lang === 'en' ? 'Today' : 'Hari Ini' },
                        { id: '7days', label: lang === 'en' ? '7 Days' : '7 Hari' },
                        { id: 'month', label: lang === 'en' ? 'This Month' : 'Bulan Ini' },
                        { id: 'custom', label: lang === 'en' ? 'Custom' : 'Kustom' },
                      ].map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPresensiReportPeriod(p.id as any)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                            presensiReportPeriod === p.id
                              ? 'bg-[#0f172a] text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50/60 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold shadow-2xs transition cursor-pointer self-start sm:self-auto"
                  >
                    <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0h2.25m-2.25 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m2.25-3.75c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m0 0h-2.25m2.25 0c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125M12 18.375v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 18.375c0 .621.504 1.125 1.125 1.125m-2.25 0h2.25" />
                    </svg>
                    <span>Export Excel</span>
                  </button>
                </div>

                {/* Cari row */}
                <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
                  <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mr-5">
                    {lang === 'en' ? 'SEARCH:' : 'CARI:'}
                  </span>
                  <div className="relative w-full max-w-sm">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      value={presensiReportSearch}
                      onChange={(e) => setPresensiReportSearch(e.target.value)}
                      placeholder={lang === 'en' ? 'Member name / code...' : 'Nama / kode member...'}
                      className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-300 transition"
                    />
                  </div>
                </div>
              </div>

              {/* 3 Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    {lang === 'en' ? 'TOTAL VISITS' : 'TOTAL KUNJUNGAN'}
                  </p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1 font-mono">2</p>
                  <p className="text-xs text-slate-400 mt-1.5">{lang === 'en' ? 'Check-ins verified successfully' : 'Presensi berhasil diverifikasi'}</p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    {lang === 'en' ? 'ACTIVE ATTENDING MEMBERS' : 'MEMBER AKTIF DATANG'}
                  </p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1 font-mono">2</p>
                  <p className="text-xs text-slate-400 mt-1.5">{lang === 'en' ? 'Unique members attended workouts' : 'Individu unik hadir latihan'}</p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    {lang === 'en' ? 'AVERAGE VISITS / DAY' : 'RATA-RATA KUNJUNGAN / HARI'}
                  </p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1 font-mono">1</p>
                  <p className="text-xs text-slate-400 mt-1.5">{lang === 'en' ? 'Average daily gym activity' : 'Aktivitas rata-rata harian gym'}</p>
                </div>
              </div>

              {/* Leaderboard: TOP 5 MEMBER PALING RAJIN HADIR */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-5 space-y-3">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-500">🏆</span>
                    <span className="text-xs font-bold text-slate-900 tracking-wide">
                      {lang === 'en' ? 'TOP 5 MOST ACTIVE MEMBERS' : 'TOP 5 MEMBER PALING RAJIN HADIR'}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">{lang === 'en' ? 'Click member to filter' : 'Klik member untuk memfilter'}</span>
                </div>

                {/* Rank 1: Maya Putri */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 transition hover:bg-amber-100/70 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-400 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                      1
                    </div>
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span>Maya Putri</span>
                      <span className="text-sm">👑</span>
                    </span>
                  </div>
                  <div className="text-xs">
                    <span className="font-extrabold text-emerald-700 text-sm font-mono mr-1">1</span>
                    <span className="text-slate-600 font-medium">{lang === 'en' ? 'Visits' : 'Kunjungan'}</span>
                  </div>
                </div>

                {/* Rank 2: Dimas Setiawan */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-sky-50/70 border border-sky-200/80 transition hover:bg-sky-100/70 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-sky-400 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                      2
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      Dimas Setiawan
                    </span>
                  </div>
                  <div className="text-xs">
                    <span className="font-extrabold text-emerald-700 text-sm font-mono mr-1">1</span>
                    <span className="text-slate-600 font-medium">{lang === 'en' ? 'Visits' : 'Kunjungan'}</span>
                  </div>
                </div>
              </div>

              {/* Table Card: LOG RIWAYAT PRESENSI KEHADIRAN */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden mt-4">
                <div className="p-4 sm:p-5 flex items-center justify-between border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                    {lang === 'en' ? 'ATTENDANCE CHECK-IN LOG' : 'LOG RIWAYAT PRESENSI KEHADIRAN'}
                  </span>
                  <span className="text-xs text-slate-400">{lang === 'en' ? 'Total 2 records' : 'Total 2 data'}</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50/75 text-slate-700 border-b border-slate-200/80 text-xs font-semibold">
                      <tr>
                        <th className="py-3 px-4 sm:px-6">{lang === 'en' ? 'Date' : 'Tanggal'}</th>
                        <th className="py-3 px-4">{lang === 'en' ? 'Time' : 'Waktu'}</th>
                        <th className="py-3 px-4">Member</th>
                        <th className="py-3 px-4">{lang === 'en' ? 'Method' : 'Metode'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      <tr className="hover:bg-slate-50/75 transition">
                        <td className="py-3.5 px-4 sm:px-6 text-slate-800 text-xs">
                          23-11-2026
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 text-xs">
                          08:31 WIB
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-slate-900 text-xs leading-tight">Maya Putri</p>
                          <p className="text-[11px] text-slate-400 font-mono mt-0.5">M-0006</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-block px-2.5 py-0.5 rounded border border-slate-200 bg-slate-50/60 text-slate-600 text-[11px] font-medium">
                            Manual Input
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/75 transition">
                        <td className="py-3.5 px-4 sm:px-6 text-slate-800 text-xs">
                          23-11-2026
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 text-xs">
                          08:31 WIB
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-slate-900 text-xs leading-tight">Dimas Setiawan</p>
                          <p className="text-[11px] text-slate-400 font-mono mt-0.5">M-0100</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-block px-2.5 py-0.5 rounded border border-slate-200 bg-slate-50/60 text-slate-600 text-[11px] font-medium">
                            Manual Input
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Pagination */}
                <div className="p-3.5 sm:p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{lang === 'en' ? 'Showing 1 to 2 of 2 results' : 'Menampilkan 1 sampai 2 dari 2 hasil'}</span>
                  <div className="flex items-center gap-2">
                    <span>{lang === 'en' ? 'per page' : 'per halaman'}</span>
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700 font-medium">
                      <span>5</span>
                      <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ═══ MODAL 1: DETAIL MEMBER (REAL DATA COAD) ═══ */}
      {selectedMember && (
        <div className="absolute inset-0 z-40 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-5 shadow-2xl relative text-left">
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-3.5 right-3.5 text-slate-400 hover:text-slate-800 text-sm w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                {selectedMember.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">{selectedMember.name}</h3>
                <p className="text-xs text-blue-600 font-mono font-semibold">{selectedMember.code}</p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs py-3 border-y border-slate-100 text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-400">{lang === 'en' ? 'Latest Package:' : 'Paket Terakhir:'}</span>
                <span className="font-semibold text-slate-900">{selectedMember.package}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{lang === 'en' ? 'Membership Status:' : 'Status Keanggotaan:'}</span>
                <span className="font-semibold text-emerald-600">{lang === 'en' && selectedMember.status === 'Aktif' ? 'Active' : selectedMember.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{lang === 'en' ? 'WhatsApp Number:' : 'Nomor WhatsApp:'}</span>
                <span className="font-mono text-slate-800">{selectedMember.phone}</span>
              </div>
            </div>

            {/* Barcode preview */}
            <div className="mt-4 p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex flex-col items-center justify-center">
              <div className="h-7 w-40 bg-[repeating-linear-gradient(90deg,#0f172a,#0f172a_2px,#fff_2px,#fff_4px,#0f172a_4px,#0f172a_7px,#fff_7px,#fff_8px,#0f172a_8px,#0f172a_11px)]" />
              <p className="text-[10px] font-mono text-slate-700 font-bold tracking-widest mt-1">*{selectedMember.code}*</p>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => {
                  handlePerformCheckin(selectedMember.code);
                  setSelectedMember(null);
                  setActiveTab('checkin');
                }}
                className="flex-1 py-2 rounded-lg bg-slate-900 hover:bg-black text-white text-xs font-semibold cursor-pointer"
              >
                {lang === 'en' ? 'Simulate QR Check-in' : 'Simulasi Check-in QR'}
              </button>
              <button
                onClick={() => setSelectedMember(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'Tutup'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══ MODAL 2: STRUK KASIR POS ═══ */}
      {receiptModal && (
        <div className="absolute inset-0 z-40 bg-slate-900/50 backdrop-blur-2xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-sm rounded-2xl bg-white text-slate-900 p-5 shadow-2xl relative text-left font-mono">
            <button
              onClick={() => setReceiptModal(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-800 text-sm w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer font-sans"
            >
              ✕
            </button>

            <div className="text-center pb-3 border-b border-dashed border-slate-300">
              <p className="font-bold text-sm tracking-wider">MCL FIT CLUB</p>
              <p className="text-[10px] text-slate-500 font-sans">{lang === 'en' ? 'POS Cashier Receipt' : 'Struk Pembayaran POS Kasir'}</p>
              <p className="text-[10px] text-slate-400 mt-1">No: {trxId}</p>
            </div>

            <div className="py-3 text-xs divide-y divide-slate-100">
              {cart.map((item) => (
                <div key={item.product.id} className="py-1.5 flex justify-between">
                  <div>
                    <p className="font-semibold font-sans text-slate-800">{item.product.name}</p>
                    <p className="text-[10px] text-slate-400">{item.qty} x Rp {item.product.price.toLocaleString('id-ID')}</p>
                  </div>
                  <p className="font-semibold text-slate-900">
                    Rp {(item.product.price * item.qty).toLocaleString('id-ID')}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t-2 border-slate-900 space-y-1">
              <div className="flex justify-between font-bold text-sm">
                <span>TOTAL:</span>
                <span className="text-blue-600">Rp {cartTotal.toLocaleString('id-ID')}</span>
              </div>
              <p className="text-[10px] text-emerald-600 font-bold text-center font-sans mt-2">
                {lang === 'en' ? '✓ PAID • Synchronized to Reports' : '✓ LUNAS • Tersinkronisasi ke Laporan'}
              </p>
            </div>

            <button
              onClick={() => {
                setReceiptModal(false);
                setCart([]);
              }}
              className="mt-4 w-full py-2 rounded-lg bg-slate-900 hover:bg-black text-white text-xs font-semibold cursor-pointer font-sans"
            >
              {lang === 'en' ? 'Done / Close Receipt' : 'Selesai / Tutup Struk'}
            </button>
          </div>
        </div>
      )}

      {/* ═══ MODAL 3: FOLLOW-UP MEMBER EXPIRED (100% IDENTIK KE COAD) ═══ */}
      {followUpMember && (
        <div className="absolute inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-2xl relative text-left">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setFollowUpMember(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1 text-lg leading-none cursor-pointer transition"
              title={lang === 'en' ? 'Close dialog' : 'Tutup dialog'}
            >
              ✕
            </button>

            {/* Header */}
            <div>
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                Follow-up {followUpMember.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {lang === 'en' ? `Membership expired on ${followUpMember.expiredDate}` : `Membership berakhir pada ${followUpMember.expiredDate}`}
              </p>
            </div>

            {/* Form */}
            <div className="mt-5 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                  {lang === 'en' ? 'WhatsApp Message' : 'Pesan WhatsApp'}<span className="text-red-500">*</span>
                </label>
                <textarea
                  value={followUpMessage}
                  onChange={(e) => setFollowUpMessage(e.target.value)}
                  rows={4}
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-y transition font-sans"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                  {lang === 'en' ? 'Follow-up Notes (Optional)' : 'Catatan Follow-up (Opsional)'}
                </label>
                <textarea
                  value={followUpNotes}
                  onChange={(e) => setFollowUpNotes(e.target.value)}
                  placeholder={lang === 'en' ? 'Example: Contacted, plans to renew next week.' : 'Contoh: Sudah dihubungi, rencana perpanjang minggu depan.'}
                  rows={3}
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-y transition font-sans"
                />
              </div>
            </div>

            {/* Actions: Matching user's screenshot exactly */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleMarkFollowUpDone}
                className="px-4 py-2.5 rounded-lg bg-[#0f172a] hover:bg-black text-white text-xs sm:text-sm font-semibold transition cursor-pointer shadow-xs"
              >
                {lang === 'en' ? 'Mark as Followed Up' : 'Tandai Sudah Follow-up'}
              </button>
              <button
                type="button"
                onClick={handleOpenWhatsApp}
                className="px-4 py-2.5 rounded-lg bg-[#dcfce7] hover:bg-[#bbf7d0] text-[#15803d] border border-[#86efac]/60 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shadow-xs"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>{lang === 'en' ? 'Open WhatsApp' : 'Buka WhatsApp'}</span>
              </button>
              <button
                type="button"
                onClick={() => setFollowUpMember(null)}
                className="px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-medium transition cursor-pointer"
              >
                {lang === 'en' ? 'Cancel' : 'Batal'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {followUpToast && (
        <div className="absolute top-4 right-4 z-50 bg-[#0f172a] text-white px-4 py-2.5 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 animate-fadeIn border border-slate-700">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{followUpToast}</span>
        </div>
      )}


    </div>
  );
}

export default memo(DashboardMockup);
