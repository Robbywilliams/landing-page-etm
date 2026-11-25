/**
 * Konten Bahasa Indonesia untuk Landing Page ETM Indonesia.
 * Dibuat terpusat agar memudahkan pemeliharaan dan lokalisasi di masa depan.
 * Bebas dari karakter em dash (—) sesuai standar kualitas antislop R-02.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  icon: 'bolt' | 'concentric' | 'layers' | 'shield';
  cols: 'highlight' | 'compact' | 'half'; // 4 cols, 2 cols, 3 cols
}

export interface CoadFeature {
  title: string;
  description: string;
}

export interface MissionItem {
  id: number;
  text: string;
}

export const contentId = {
  nav: {
    items: [
      { label: 'Produk', href: '#produk' },
      { label: 'Fitur', href: '#fitur' },
      { label: 'Solusi', href: '#solusi' },
      { label: 'FAQ', href: '#faq' },
    ] as NavItem[],
    cta: {
      label: 'Hubungi kami',
      href: '#kontak',
    },
  },

  hero: {
    headline: 'Kendali penuh atas operasional bisnis Anda.',
    subheadline:
      'ETM Indonesia menghadirkan sistem terintegrasi untuk menyatukan aktivitas, data, dan alur kerja harian dalam satu tempat.',
    ctaPrimary: {
      label: 'Konsultasi sekarang',
      href: '#kontak',
    },
    ctaSecondary: {
      label: 'Lihat produk COAD',
      href: '#produk',
    },
    dashboard: {
      tagline: 'Gym Management System',
      disclaimer: 'Ilustrasi tampilan, data contoh',
      metrics: {
        revenueTitle: 'Pendapatan Bulan Ini',
        revenueValue: 'Rp 250.000.000',
        revenueGrowth: '+14% dibanding bulan lalu',
        totalMembersTitle: 'Total Member',
        totalMembersValue: '1.284',
        activeMembersTitle: 'Member Aktif',
        activeMembersValue: '982',
      },
      navItems: ['Dasbor', 'Member', 'Keuangan', 'Laporan', 'Pengaturan'],
      chartTitle: 'Aktivitas Kunjungan Mingguan',
    },
  },

  about: {
    sectionTag: 'TENTANG KAMI',
    headlineDisplay: 'ETM = Easy to Manage.',
    paragraph1:
      'ETM berakar dari keyakinan bahwa sistem perangkat lunak seharusnya mempermudah pekerjaan, bukan menambah beban kerumitan baru bagi tim Anda. Nama kami mencerminkan komitmen tersebut secara langsung: Easy to Manage.',
    paragraph2:
      'Sebagai perusahaan teknologi di Indonesia, kami merancang dan mengembangkan sistem manajemen bisnis terintegrasi. Kami mendigitalkan, mengintegrasikan, dan merampingkan alur operasional agar organisasi Anda dapat bertumbuh dengan fondasi sistem yang andal dan mudah dikendalikan.',
  },

  advantages: {
    sectionTag: 'KEUNGGULAN SISTEM',
    headline: 'Fondasi andal untuk kemudahan operasional.',
    subheadline:
      'Empat pilar utama yang menjadi standar rancang bangun di setiap produk dan sistem yang kami hadirkan.',
    items: [
      {
        id: 'easy',
        title: 'Mudah digunakan',
        description:
          'Antarmuka bersih, terarah, dan ramah pengguna. Staf operasional dapat menguasai sistem dengan cepat tanpa kendala teknis yang berbelit-belit.',
        icon: 'bolt',
        cols: 'highlight', // 4 kolom (card utama ungu brand)
      },
      {
        id: 'efficient',
        title: 'Operasional efisien',
        description:
          'Merampingkan dan mengotomatiskan rutinitas administratif agar tim fokus pada pelayanan pelanggan.',
        icon: 'concentric',
        cols: 'compact', // 2 kolom
      },
      {
        id: 'scalable',
        title: 'Skalabel dan fleksibel',
        description:
          'Struktur sistem adaptif yang siap mendampingi penambahan cabang, lonjakan anggota, dan dinamika kebutuhan organisasi.',
        icon: 'layers',
        cols: 'half', // 3 kolom
      },
      {
        id: 'reliable',
        title: 'Andal dan aman',
        description:
          'Menerapkan praktik terbaik arsitektur sistem dan enkripsi untuk memastikan kelancaran operasional serta kerahasiaan data.',
        icon: 'shield',
        cols: 'half', // 3 kolom
      },
    ] as AdvantageItem[],
  },

  coad: {
    badge: 'Sudah diluncurkan',
    title: 'Sistem manajemen gym, semua dalam satu tempat.',
    description:
      'COAD adalah Gym Management System yang dikembangkan oleh ETM Indonesia untuk menyederhanakan seluruh mata rantai operasional bisnis kebugaran.',
    features: [
      {
        title: 'Manajemen member dan keanggotaan',
        description:
          'Pengelolaan basis data member, pelacakan masa berlaku paket, kartu digital, dan pencatatan check-in yang tertib.',
      },
      {
        title: 'Keuangan dan pelaporan otomatis',
        description:
          'Pencatatan kas masuk, histori transaksi kasir, rekapitulasi penjualan paket, serta analisis pendapatan yang transparan.',
      },
      {
        title: 'Operasional harian terintegrasi',
        description:
          'Pengaturan jadwal kelas fitness, alokasi instruktur (personal trainer), dan inventaris fasilitas dalam satu dasbor.',
      },
    ] as CoadFeature[],
    cta: {
      label: 'Tanya tentang COAD',
      href: '#kontak',
    },
  },

  visionMission: {
    sectionTag: 'VISI & MISI',
    visionLabel: 'Visi Kami',
    visionText:
      'Menjadi mitra teknologi tepercaya yang membantu bisnis dan organisasi berjalan lancar lewat sistem yang mudah dikelola.',
    missionLabel: 'Misi Kami',
    missions: [
      {
        id: 1,
        text: 'Mengembangkan sistem manajemen yang praktis, ramah pengguna, dan andal.',
      },
      {
        id: 2,
        text: 'Menyederhanakan operasional bisnis lewat penerapan teknologi yang tepat guna.',
      },
      {
        id: 3,
        text: 'Terus berinovasi secara berkelanjutan berdasarkan kebutuhan nyata pengguna.',
      },
    ] as MissionItem[],
  },

  finalCta: {
    headline: 'Target kami: bisnis Anda lebih mudah dikelola.',
    paragraph:
      'Kami berkomitmen menjadi penyedia sistem manajemen terdepan untuk industri kebugaran melalui COAD, sekaligus memperluas solusi digital yang terintegrasi ke berbagai sektor bisnis dan organisasi di seluruh Indonesia.',
    cta: {
      label: 'Hubungi ETM Indonesia',
      href: '#kontak',
    },
  },

  footer: {
    copyright: '© 2026 ETM Indonesia. Hak cipta dilindungi.',
    tagline: 'Building Systems for Businesses That Are Easy to Manage.',
  },
};
