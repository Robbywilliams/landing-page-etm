# ETM Indonesia — Landing Page Company Profile

> Dokumen konteks untuk AI coding assistant. Baca seluruh file ini sebelum menulis kode.
> Tip: ganti nama file menjadi `CLAUDE.md` (Claude Code) atau `AGENTS.md` (Cursor, Codex, dll.) agar terbaca otomatis.

## 1. Ringkasan proyek

Website landing page satu halaman (single page) sebagai company profile **ETM Indonesia**.

- **Tujuan:** memperkenalkan perusahaan, produk COAD, dan mengarahkan pengunjung untuk menghubungi ETM.
- **Target pengunjung:** pemilik bisnis dan organisasi di Indonesia (calon klien), terutama pengelola gym dan bisnis kebugaran.
- **Bahasa konten:** Bahasa Indonesia (siapkan struktur agar mudah ditambah bahasa Inggris).
- **Gaya desain:** modern, minimalis, tetap punya karakter.
- **Referensi gaya:** attio.com, folk.app, notion.com, raycast.com

## 2. Tentang perusahaan

- **Nama:** ETM Indonesia. **ETM = Easy to Manage.**
- **Tagline:** "Building Systems for Businesses That Are Easy to Manage."
- **Deskripsi:** perusahaan teknologi yang mengembangkan sistem manajemen terintegrasi agar bisnis dan organisasi berjalan lebih efisien, efektif, dan tidak rumit.
- **Fokus bisnis:** sistem manajemen bisnis dan operasional yang mendigitalkan, mengintegrasikan, dan menyederhanakan operasional berbagai industri.
- **Produk utama:** **COAD**, Gym Management System (status: sudah diluncurkan).
- **Visi:** menjadi mitra teknologi tepercaya yang membantu bisnis dan organisasi berjalan lancar lewat sistem yang mudah dikelola.
- **Misi:**
  1. Mengembangkan sistem manajemen yang praktis, ramah pengguna, dan andal.
  2. Menyederhanakan operasional bisnis lewat teknologi.
  3. Terus berinovasi berdasarkan kebutuhan nyata pengguna.
- **Target:** menjadi penyedia sistem manajemen yang mudah dikelola terdepan untuk industri kebugaran, lalu memperluas solusi ke sektor bisnis dan organisasi lain.
- **Keunggulan:**
  - Mudah digunakan: intuitif dan ramah pengguna untuk operasional harian.
  - Operasional efisien: merampingkan dan mengotomatiskan proses utama bisnis.
  - Skalabel dan fleksibel: menyesuaikan ukuran dan kebutuhan bisnis.
  - Andal dan aman: praktik terbaik untuk menjaga data bisnis tetap aman dan stabil.

## 3. Brand dan design tokens

### Warna

| Token | Hex | Pemakaian |
|---|---|---|
| `--brand` | `#6C3FF5` | Warna utama: tombol, aksen, kartu sorot |
| `--brand-2` | `#9A7CFF` | Aksen sekunder, garis, ikon di latar gelap |
| `--bg` | `#F5F5F8` | Latar bagian terang |
| `--ink` | `#14102B` | Teks utama di latar terang |
| `--mute` | `#5E5A73` | Teks sekunder |
| `--night` | `#150F33` | Latar bagian gelap (hero, produk, footer) |
| `--card` | `#FFFFFF` | Kartu di latar terang |
| `--line` | `#E3E0EE` | Border dan pemisah |

Dukung `prefers-color-scheme: dark` dengan token yang sama (bagian terang berganti ke latar `#0F0B22`, kartu `#1A1438`, garis `#2E2658`).

### Tipografi

- **Judul:** Bricolage Grotesque (700), letter-spacing negatif (sekitar `-0.03em`), line-height rapat (~1.05).
- **Isi:** Inter (400/500/600), line-height sekitar 1.6, panjang baris maksimal sekitar 60–70 karakter.
- Skala judul fluid dengan `clamp()`.

### Bentuk dan motif

- Motif khas: **tiga bar miring** dari simbol logo ETM. Dipakai sebagai dekorasi hero dan CTA akhir (gradasi ungu transparan, `clip-path` jajar genjang).
- Radius: kartu besar 22–32px, tombol 10px. Jangan menyamaratakan satu radius untuk semua elemen.
- Hindari: bayangan abu-abu seragam di semua kartu, label huruf kapital berjarak lebar di atas setiap judul, penomoran 01/02/03 yang bukan urutan sebenarnya, animasi masuk di setiap section.

## 4. Gaya desain per referensi

- **Raycast:** hero gelap dengan cahaya ungu, mockup produk yang muncul dari bawah hero.
- **Attio dan Folk:** section terang yang bersih, bento grid dengan ukuran kartu bervariasi.
- **Notion:** tipografi besar, ruang kosong lega, teks langsung ke inti.
- Satu momen animasi saja: tiga bar miring masuk bergantian saat halaman dibuka. Selebihnya hanya transisi hover/fokus yang halus. Hormati `prefers-reduced-motion`.

## 5. Struktur halaman (urutan section)

1. **Navbar** (sticky, gelap, blur): logo ETM putih, link `Tentang`, `Keunggulan`, `Produk`, `Visi & misi`, tombol `Hubungi kami`.
2. **Hero** (gelap):
   - H1: "Bisnis berjalan, sistemnya mudah dikelola."
   - Sub: "ETM Indonesia membangun sistem manajemen terintegrasi yang membuat operasional bisnis dan organisasi lebih efisien, efektif, dan tidak rumit."
   - CTA: `Konsultasi sekarang` (primer), `Lihat produk COAD` (sekunder).
   - Mockup dasbor COAD (dibuat dengan HTML/CSS, bukan gambar): sidebar `Dasbor, Member, Keuangan, Laporan, Pengaturan`, pendapatan `Rp 250.000.000`, grafik batang, `Member 1.284`, `Aktif 982`. Beri label "Ilustrasi tampilan, data contoh".
3. **Tentang** (terang): teks raksasa "ETM = Easy to Manage." dengan kata "Easy" berwarna brand, dan dua paragraf penjelasan nama dan perusahaan.
4. **Keunggulan** (terang, bento grid 6 kolom): kartu 1 lebar (4 kolom, warna brand), kartu 2 (2 kolom), kartu 3 dan 4 (masing-masing 3 kolom). Ikon garis tipis (stroke 1.6): petir, lingkaran konsentris, layer, perisai centang.
5. **Produk COAD** (kartu gelap besar, 2 kolom): badge `Sudah diluncurkan`, logo COAD putih, judul "Sistem manajemen gym, semua dalam satu tempat.", 3 poin (member dan keanggotaan, keuangan dan laporan, operasional harian), tombol `Tanya tentang COAD`, ikon aplikasi COAD di sisi kanan.
6. **Visi dan misi** (terang, 2 kolom): visi sebagai kalimat besar, misi sebagai 3 baris dengan garis pemisah dan tanda centang.
7. **CTA akhir** (gelap, rata tengah): "Target kami: bisnis Anda lebih mudah dikelola.", paragraf target, tombol `Hubungi ETM Indonesia`.
8. **Footer**: logo ETM putih dan "© 2026 ETM Indonesia".

Gunakan anchor `#tentang`, `#keunggulan`, `#produk`, `#visi`, `#kontak` dengan `scroll-behavior: smooth` dan `scroll-padding-top` setinggi navbar.

## 6. Aset

Salin dari zip `ETM_Indonesia_HD_Slides_and_Pure_Logos.zip` ke `public/brand/`:

| File | Pemakaian |
|---|---|
| `ETM_Indonesia_White_Transparent.png` | Logo di navbar dan footer (latar gelap) |
| `ETM_Indonesia_Black_Transparent.png` | Logo di latar terang |
| `ETM_Symbol_White_Transparent.png` / `ETM_Symbol_Black_Transparent.png` | Favicon, aksen |
| `COAD_White_Transparent.png` / `COAD_Black_Transparent.png` | Logo COAD |
| `COAD_App_Icon_Original_1024.png` | Ikon aplikasi di section produk |

Slide dalam folder `Slides/` hanya untuk referensi isi dan gaya, jangan dipakai sebagai gambar di website. Optimalkan semua gambar (WebP/AVIF, ukuran sesuai tampilan) dan beri `alt` yang jelas.

## 7. Tech stack

Belum ditetapkan oleh pemilik proyek. Usulan bawaan jika tidak ada instruksi lain:

- **Next.js (App Router) + TypeScript + Tailwind CSS**, deploy statis/SSG.
- Font lewat `next/font` (Bricolage Grotesque, Inter).
- Tanpa library UI berat; komponen ditulis sendiri.
- Tanpa backend pada tahap awal. Tombol kontak memakai `mailto:` atau link WhatsApp.

Jika pemilik proyek memilih stack lain (misalnya Laravel Blade), pertahankan token desain, struktur section, dan copy di dokumen ini.

## 8. Standar kualitas

- Responsif dari 360px sampai desktop lebar; tidak ada scroll horizontal di body.
- Fokus keyboard terlihat, kontras teks memenuhi WCAG AA, tombol dan link bisa dijangkau dengan keyboard.
- Hormati `prefers-reduced-motion` dan `prefers-color-scheme`.
- Gunakan tanda baca tipografis pada teks yang dibaca pengguna (’ dan “ ”).
- Skor Lighthouse target: Performance, Accessibility, SEO di atas 90.
- Isi `<title>`, meta description, Open Graph, dan favicon.

## 9. Konten yang masih placeholder

Jangan mengarang data. Tandai dengan `TODO` dan tanyakan ke pemilik proyek:

- Email, nomor WhatsApp, dan alamat kantor (sementara `hello@example.com`).
- Domain website dan link produk COAD.
- Foto tim atau kantor asli (foto gedung di slide hanya mockup, jangan dipakai).
- Testimoni, daftar klien, dan angka statistik nyata (angka di mockup dasbor hanyalah data contoh).
- Tautan media sosial.

## 10. Prototipe visual

Prototipe HTML tunggal sudah dibuat sebagai acuan tampilan: `etm-indonesia-landing.html`. Jika file ini ada di folder proyek, jadikan acuan visual untuk spasi, warna, dan hierarki, lalu porting ke stack yang dipilih, bukan menyalin mentah-mentah.

## 11. Aturan kerja untuk AI

- Berikan file lengkap yang siap salin-tempel, bukan potongan diff, kecuali diminta.
- Jangan menambah section, fitur, atau dependensi di luar dokumen ini tanpa konfirmasi.
- Jangan mengubah warna brand, nama produk, atau teks visi dan misi.
- Jika ada yang ambigu, tanyakan satu pertanyaan singkat, lalu lanjutkan dengan asumsi yang dinyatakan di awal jawaban.
