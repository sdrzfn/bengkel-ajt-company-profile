# Agung Jaya Teknik — Company Profile & Katalog Website

Website company profile dan katalog interaktif untuk **Agung Jaya Teknik (Bengkel Las & Bubut)** yang dibangun menggunakan **React 18 + Vite + TypeScript + Tailwind CSS**.

## Struktur Folder
- `src/types/index.ts` — Definisi tipe TypeScript untuk layanan, testimoni, dan item katalog.
- `src/data/services.ts` — Data profil bisnis, 3 layanan utama beserta varian sub-layanan, testimoni, dan 10 contoh katalog.
- `src/components/LogoAJT.tsx` — Komponen vektor logo resmi **AJT Bengkel Las & Bubut**.
- `src/components/Navbar.tsx` — Navigasi responsif antara halaman Beranda dan Contoh Katalog.
- `src/components/HeroSection.tsx` — Hero section dengan tombol CTA besar dan kotak *Profile Section* Agung Jaya Teknik.
- `src/components/ServicesSection.tsx` — 3 kartu layanan utama dengan sistem *dropdown* (accordion) dan checklist pemesanan langsung ke WhatsApp.
- `src/components/TestimonialsSection.tsx` — Bagian testimoni pelanggan dengan aksen biru dongker (`#0B2239`).
- `src/components/ContactGridSection.tsx` — Grid layout 2x1 sejajar untuk Lokasi Workshop dan Formulir Email sebelum footer.
- `src/components/CatalogPage.tsx` — Halaman contoh katalog dengan pencarian, filter kategori, dan modal spesifikasi teknis.
- `src/components/Footer.tsx` — Footer berisi sosial media, nomor telepon, dan alamat bengkel.

## Cara Menjalankan Proyek
```bash
npm install
npm run dev
```
