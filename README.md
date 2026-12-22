# ETM Indonesia — Landing Page Company Profile

Website profil perusahaan (company profile) satu halaman untuk **ETM Indonesia (Easy to Manage)** dan produk **COAD (Gym Management System)**.

Dibangun menggunakan **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS**.

---

## Cara Menjalankan

### 1. Prasyarat
- Node.js versi 18.x atau 20.x ke atas
- npm (atau pnpm / yarn)

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Menjalankan Server Pengembangan (Dev)
```bash
npm run dev
```
Buka browser di [http://localhost:4000](http://localhost:4000).

Port 4000 dipakai agar tidak bentrok dengan aplikasi lain yang memakai port 3000. Contohnya bridge WhatsApp Hermes Agent, yang memakai port 3000 sampai 3999 dan mematikan proses lain di port 3000.

### 4. Build untuk Produksi
```bash
npm run build
npm run start
```

---

## Struktur Folder

```text
landing_page_etm/
├── public/
│   ├── brand/                      # Aset logo & ikon resmi ETM dan COAD
│   │   ├── etm-logo-white.png
│   │   ├── etm-logo-black.png
│   │   ├── etm-symbol-white.png
│   │   ├── etm-symbol-black.png
│   │   ├── coad-logo-white.png
│   │   ├── coad-logo-black.png
│   │   └── coad-app-icon.png
│   └── favicon.ico                 # Favicon web
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout, metadata SEO, Open Graph, fonts
│   │   ├── page.tsx                # Komposisi halaman utama
│   │   ├── globals.css             # Tokens CSS, reset affordance cursor & animasi
│   │   └── icon.png                # Favicon simbol ETM
│   ├── config/
│   │   └── site.ts                 # [PENTING] Konfigurasi situs & placeholder TODO pemilik
│   ├── content/
│   │   └── id.ts                   # [PENTING] Seluruh teks & copy konten Bahasa Indonesia
│   └── components/
│       ├── Navbar.tsx              # Sticky header dengan menu mobile responsif
│       ├── Hero.tsx                # Hero section dengan motif tiga bar beranimasi
│       ├── DashboardMockup.tsx     # Mockup dasbor aplikasi COAD (murni HTML/CSS)
│       ├── About.tsx               # Section Tentang ETM = Easy to Manage
│       ├── Advantages.tsx          # Bento grid 6 kolom keunggulan sistem
│       ├── CoadProduct.tsx         # Showcase produk COAD Gym OS
│       ├── VisionMission.tsx       # Visi & 3 butir misi perusahaan
│       ├── FinalCta.tsx            # CTA penutup & kartu info kontak
│       └── Footer.tsx              # Footer minimalis dengan copyright
├── tailwind.config.ts              # Konfigurasi token warna brand & font
├── next.config.js                  # Konfigurasi Next.js
└── package.json
```

---

## File yang Perlu Diisi oleh Pemilik Proyek

Terdapat dua file utama tempat Anda dapat menyesuaikan informasi perusahaan tanpa perlu mengubah struktur kode tampilan:

### 1. `src/config/site.ts`
Berisi data kontak dan konfigurasi bisnis yang bertanda `TODO`:
- `contact.email`: Alamat email resmi perusahaan (misal: `contact@etmindonesia.com`).
- `contact.whatsappNumber`: Nomor WhatsApp resmi tujuan konsultasi (format internasional: `+628...`).
- `contact.whatsappDisplay`: Tampilan nomor telepon yang terbaca oleh pengunjung.
- `contact.address`: Alamat kantor fisik (jalan, kota, provinsi).
- `url`: Domain produksi website resmi ETM Indonesia.
- `socials`: Tautan ke akun media sosial (LinkedIn, Instagram).

### 2. `src/content/id.ts`
Berisi seluruh teks bahasa Indonesia yang tampil di halaman website (headline, deskripsi, butir keunggulan, fitur COAD, visi & misi). File ini juga memudahkan jika di kemudian hari ingin menambahkan lokalisasi bahasa Inggris (`en.ts`).

---

## Standar & Fitur Kualitas
- **Desain Khusus Anti-Slop**: Menghindari gaya klise AI generik, dilengkapi motif tiga bar miring khas logo ETM.
- **Murni HTML/CSS**: Mockup dasbor COAD dibangun tanpa gambar statis atau dependensi UI berat.
- **Aksesibilitas & Kontras**: Memenuhi standar kontras WCAG AA (5,7:1 hingga 17:1), navigasi keyboard penuh, dan affordance kursor interaktif.
- **Responsif**: Adaptif dari layar ponsel 360px hingga layar desktop lebar tanpa pergeseran layout horizontal.
- **Dukungan Dark Mode**: Otomatis menyesuaikan preferensi sistem (`prefers-color-scheme: dark`).
- **Gerakan Ramah Pengguna**: Menghormati pengaturan `prefers-reduced-motion`.
