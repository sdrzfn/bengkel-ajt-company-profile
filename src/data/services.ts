import {
  MainServiceCard,
  TestimonialItem,
  CatalogItem,
  CatalogCategory,
} from '../types';

export const BUSINESS_INFO = {
  name: 'Agung Jaya Teknik',
  shortName: 'AJT',
  tagline: 'Bengkel Las & Bubut Presisi',
  whatsappNumber: '6281234567890',
  displayPhone: '+62 812-3456-7890',
  email: 'order@agungjayateknik.co.id',
  address:
    'Jl. Raya Industri Logam No. 48, Kec. Waru, Kab. Sidoarjo — Jawa Timur 61256',
  operationalHours: 'Senin – Sabtu: 08.00 – 17.00 WIB',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.179561534294!2d112.7263!3d-7.3338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMjAnMDEuNyJTIDExMsKwNDMnMzQuNyJF!5e0!3m2!1sid!2sid!4v1700000000000',
  socials: {
    instagram: 'https://instagram.com/agungjayateknik.las',
    facebook: 'https://facebook.com/agungjayateknik',
    tiktok: 'https://tiktok.com/@agungjayateknik',
  },
};

export const MAIN_SERVICES: MainServiceCard[] = [
  {
    id: 'pagar-railing-balkon',
    number: '01',
    title: 'Pagar, Railing Tangga & Balkon',
    subtitle: 'Besi Galvanis & Stainless Steel SUS 304',
    summary:
      'Fabrikasi pagar fasad, railing tangga, dan balkon dengan sambungan las rapi, struktur kokoh, serta pilihan finishing yang menyesuaikan karakter hunian maupun komersial.',
    iconName: 'shield',
    mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-11.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MDQ3MDU1LCJpYXQiOjE3OTczNTA4MDU1NTF9.znVJkRKXUyaiaCvzVH493X7qPdki-cNIN7raxzaGd6s&vercel-blob-signature=GyyxmvefzSuKEzRk3ncLnCvNlUr0UyGJVmpE92bgkbY',
    mediaType: 'video',
    subServices: [
      {
        id: 'pagar-minimalis',
        name: 'Pagar Besi & SS — Minimalis',
        material: 'Hollow Galvanis / Stainless Steel 304',
        description:
          'Garis desain tegas dan bersih untuk hunian modern, ruko, serta area komersial dengan ketahanan karat yang optimal.',
        tag: 'Terlaris',
        mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-11.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MDQ3MDU1LCJpYXQiOjE3OTczNTA4MDU1NTF9.znVJkRKXUyaiaCvzVH493X7qPdki-cNIN7raxzaGd6s&vercel-blob-signature=GyyxmvefzSuKEzRk3ncLnCvNlUr0UyGJVmpE92bgkbY',
        mediaType: 'video',
      },
      {
        id: 'pagar-laser',
        name: 'Pagar Besi & SS — Laser Cutting',
        material: 'Plat Besi 2mm–3mm CNC Laser / SS',
        description:
          'Motif artistik dan geometris presisi tinggi dengan pemotongan laser rapi serta rangka penguat yang kokoh.',
        tag: 'Custom Motif',
        mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-12.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MTQ5NTYwLCJpYXQiOjE3OTczNTA5MDgwNjl9.jioHzBnMolYObBinNiVVY0hImRreUkihvtAFNMKdLc4&vercel-blob-signature=kmdg7fdqSL5EUlCIiCbjLQdFoQVYNdc6tR7A2i5vCBw',
        mediaType: 'video',
      },
      {
        id: 'pagar-klasik',
        name: 'Pagar Besi & SS — Klasik & Klasik Modern',
        material: 'Besi Tempa / Virkan / Stainless Steel',
        description:
          'Perpaduan aksen klasik berwibawa dan proporsi modern yang selaras untuk rumah tinggal maupun bangunan bergaya elegan.',
        mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-8.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MzAzMDUyLCJpYXQiOjE3OTczNTEwNjE1NDd9.n0F-fhc8AmRMUlXDkzHCRfZjv_t0BJp9sShUCtX7Tz8&vercel-blob-signature=kaR16byXvdyd_Fbef44VrpoCjY1KQqwMqZUeiTpjTCM',
        mediaType: 'video',
      },
      {
        id: 'railing-tangga',
        name: 'Railing Tangga Besi & SS (Minimalis, Klasik, Klasik Modern)',
        material: 'Besi Hollow, Virkan & Stainless Steel',
        description:
          'Konstruksi pegangan tangga yang aman, ergonomis, dan presisi mengikuti kemiringan tangga lurus maupun putar.',
        mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-4.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MjQxOTA1LCJpYXQiOjE3OTczNTEwMDAzOTR9.qadtMQlfgxw8OYfu7QnVDMCslWosijQbzeDgx4Iawb8&vercel-blob-signature=wniC9Vl5ME76zIOqk6b39g6U5gZTODh8TUAb8tpbxG4',
        mediaType: 'video',
      },
      {
        id: 'balkon-minimalis',
        name: 'Balkon Besi & SS — Minimalis',
        material: 'Hollow Galvanis / Stainless Steel 304',
        description:
          'Pengaman balkon lantai atas dengan tampilan bersih, terbuka, dan tahan cuaca luar ruangan.',
        mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-3.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MjE3OTMxLCJpYXQiOjE3OTczNTA5NzY0MjR9.izU5MYz8nJrFZ-bkSAdADqzumUgk5spT-bQ8POoXARw&vercel-blob-signature=66wylokG6gty6Xox-sKlDBfccO1b1W9OtT2UEpQww-0',
        mediaType: 'video',
      },
      {
        id: 'balkon-klasik',
        name: 'Balkon Besi & SS — Klasik & Klasik Modern',
        material: 'Besi Tempa / Ornamen / Stainless Steel',
        description:
          'Sentuhan detail lengkung dan aksen dekoratif yang mempercantik fasad balkon sekaligus menjaga keamanan penghuni.',
        mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-13.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MTY3NjQ0LCJpYXQiOjE3OTczNTA5MjYxNjV9.piKd-MzrXgyonVWY2mdBYQ2Zr1BrTgY9ISzQYFOQYQE&vercel-blob-signature=CgIsVVbG7xmINeAlg9kI2fe_TpztpzKifhdGQ-4punI',
        mediaType: 'video',
      },
    ],
  },
  {
    id: 'roll-logam',
    number: '02',
    title: 'Jasa Roll Pipa & Besi Virkan',
    subtitle: 'Pipa Bulat • Pipa Kotak (Hollow) • Besi Virkan (Nako)',
    summary:
      'Pengerolan material logam presisi dengan radius lengkung simetris untuk kebutuhan rangka kanopi lengkung, kubah, teralis, maupun konstruksi khusus.',
    iconName: 'cog',
    mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-9.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MzI4ODk2LCJpYXQiOjE3OTczNTEwODczODh9.ZR-Kvhj53e8UhxMCR5kO8kSTZubYd1XLDr4H7wbgvck&vercel-blob-signature=HQA2-garNx_vepA0z9d-CTCy3ro5OTHexVjHt6h20IU',
    mediaType: 'video',
    subServices: [
      {
        id: 'roll-pipa',
        name: 'Jasa Roll Pipa Bulat & Pipa Kotak (Hollow)',
        material: 'Besi Hitam, Galvanis & Stainless Steel',
        description:
          'Pembentukan lengkung pipa bulat dan kotak secara halus dan konsisten tanpa penyok berlebih untuk berbagai kebutuhan struktur.',
        tag: 'Presisi Lengkung',
        mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-9.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MzI4ODk2LCJpYXQiOjE3OTczNTEwODczODh9.ZR-Kvhj53e8UhxMCR5kO8kSTZubYd1XLDr4H7wbgvck&vercel-blob-signature=HQA2-garNx_vepA0z9d-CTCy3ro5OTHexVjHt6h20IU',
        mediaType: 'video',
      },
      {
        id: 'roll-virkan',
        name: 'Jasa Roll Besi Virkan (Nako)',
        material: 'Besi Virkan / Nako Polos & Ulir',
        description:
          'Pengerolan besi virkan (nako) dengan akurasi radius yang rapi untuk ornamen, pengaman, dan komponen fabrikasi.',
        mediaSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-10.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MTIzMTczLCJpYXQiOjE3OTczNTA4ODE2NTV9.wE-FX939BiJW76TyJz51P3Pf2-vw4Uiiv3CFy1A-TlE&vercel-blob-signature=D9mgoZvWD2GUZAt-jOpmfO0xqWdjT4bkaUs_ckr4PEk',
        mediaType: 'video',
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    clientName: 'Bapak Hendra Wijaya',
    role: 'Pemilik Rumah',
    origin: 'CitraGarden, Sidoarjo',
    projectType: 'Pagar Laser Cutting & Kanopi Rooftop',
    quote:
      'Hasil las-lasannya sangat halus dan rapi, hampir tidak terlihat sambungannya.',
    rating: 5,
    photo: '/testimonials/testimonial_2.jpg',
  },
  {
    id: 't2',
    clientName: 'Ibu Ratna Kusuma',
    role: 'Pemilik Hunian',
    origin: 'Rungkut, Surabaya',
    projectType: 'Railing Tangga Stainless Klasik Modern',
    quote:
      'Tim Agung Jaya Teknik sangat komunikatif saat survei lokasi dan harganya transparan.',
    rating: 5,
    photo: '/testimonials/testimonial_3.jpg',
  },
  {
    id: 't3',
    clientName: 'Ir. Bambang Sutrisno',
    role: 'Kontraktor Sipil',
    origin: 'Waru, Sidoarjo',
    projectType: 'Jasa Roll Pipa Kotak & Bubut Bushing',
    quote:
      'Radius lengkungnya presisi dan toleransi bubutannya pas tanpa perlu kerja dua kali.',
    rating: 5,
    photo: '/testimonials/testimonial_1.jpg',
  },
];

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  'Semua',
  'Pagar Besi & SS',
  'Railing Tangga',
  'Kanopi',
  'Jasa Roll & Bubut',
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'cat-01',
    title: 'Pagar Besi Minimalis Garis Horizontal',
    category: 'Pagar Besi & SS',
    styleVariant: 'Minimalis',
    materialSpec: 'Besi Hollow Galvanis 40x60 & 20x40 (Tebal 1.6mm)',
    finishing: 'Epoxy Primer + Cat Duco Hitam Doff',
    estimatedLeadTime: '7 – 10 Hari Kerja',
    description:
      'Desain pagar dorong dan lipat minimalis dengan jarak kisi presisi untuk menjaga privasi sekaligus sirkulasi udara rumah.',
    highlights: [
      'Anti karat dengan lapisan epoxy penuh',
      'Roda rel siku heavy-duty senyap',
      'Kunci slot tanam berkualitas',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-11.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MDQ3MDU1LCJpYXQiOjE3OTczNTA4MDU1NTF9.znVJkRKXUyaiaCvzVH493X7qPdki-cNIN7raxzaGd6s&vercel-blob-signature=GyyxmvefzSuKEzRk3ncLnCvNlUr0UyGJVmpE92bgkbY',
  },
  {
    id: 'cat-02',
    title: 'Pagar Plat Laser Cutting Motif Geometris',
    category: 'Pagar Besi & SS',
    styleVariant: 'Laser Cutting',
    materialSpec: 'Frame Hollow 50x100 + Plat Besi 2.3mm CNC Laser',
    finishing: 'Powder Coating / Cat Semprot Industrial',
    estimatedLeadTime: '10 – 14 Hari Kerja',
    description:
      'Kombinasi rangka kokoh dengan panel plat pemotongan laser CNC berpresisi tinggi untuk fasad rumah mewah.',
    highlights: [
      'Bebas pilih puluhan motif katalog / custom',
      'Tepi potongan halus & bebas geram',
      'Tersedia opsi kombinasi stainless steel',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-12.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MTQ5NTYwLCJpYXQiOjE3OTczNTA5MDgwNjl9.jioHzBnMolYObBinNiVVY0hImRreUkihvtAFNMKdLc4&vercel-blob-signature=kmdg7fdqSL5EUlCIiCbjLQdFoQVYNdc6tR7A2i5vCBw',
  },
  {
    id: 'cat-03',
    title: 'Pagar Klasik Modern Ornamen Tempa',
    category: 'Pagar Besi & SS',
    styleVariant: 'Klasik Modern',
    materialSpec: 'Besi Nako 16mm & Ornamen Aluminium Cor',
    finishing: 'Hitam Glossy + Aksen Tembaga / Emas',
    estimatedLeadTime: '14 – 21 Hari Kerja',
    description:
      'Perpaduan garis vertikal tegas khas modern dengan mahkota lengkung klasik yang berwibawa.',
    highlights: [
      'Ornamen cor tebal tidak mudah patah',
      'Engsel bubut custom anti-turun',
      'Kokoh untuk bentang lebar',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-8.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MzAzMDUyLCJpYXQiOjE3OTczNTEwNjE1NDd9.n0F-fhc8AmRMUlXDkzHCRfZjv_t0BJp9sShUCtX7Tz8&vercel-blob-signature=kaR16byXvdyd_Fbef44VrpoCjY1KQqwMqZUeiTpjTCM',
  },
  {
    id: 'cat-04',
    title: 'Pagar Stainless Steel SUS 304 Minimalis',
    category: 'Pagar Besi & SS',
    styleVariant: 'Minimalis SS',
    materialSpec: 'Pipa Kotak Stainless Steel 304 (1.2mm - 1.5mm)',
    finishing: 'Mirror Kilap / Hairline Satin',
    estimatedLeadTime: '7 – 12 Hari Kerja',
    description:
      'Tahan korosi cuaca ekstrem tanpa perlu pengecatan ulang, ideal untuk hunian jangka panjang.',
    highlights: [
      'Pengelasan Argon TIG rapi & mengkilap',
      'Bebas perawatan cat selamanya',
      'Kesan bersih dan modern',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-3.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MjE3OTMxLCJpYXQiOjE3OTczNTA5NzY0MjR9.izU5MYz8nJrFZ-bkSAdADqzumUgk5spT-bQ8POoXARw&vercel-blob-signature=66wylokG6gty6Xox-sKlDBfccO1b1W9OtT2UEpQww-0',
  },
  {
    id: 'cat-05',
    title: 'Railing Tangga Besi Minimalis Industrial',
    category: 'Railing Tangga',
    styleVariant: 'Minimalis',
    materialSpec: 'Hollow Galvanis 40x40 & Handrail Kayu Kamper / Besi',
    finishing: 'Cat Duco Hitam Matte',
    estimatedLeadTime: '5 – 7 Hari Kerja',
    description:
      'Railing tangga dalam ruangan dengan garis jari-jari vertikal aman untuk anak-anak dan estetis.',
    highlights: [
      'Pemasangan dynabolt tertanam kuat',
      'Sambungan las gerinda halus rata',
      'Tinggi standar ergonomis 90 cm',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-4.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MjQxOTA1LCJpYXQiOjE3OTczNTEwMDAzOTR9.qadtMQlfgxw8OYfu7QnVDMCslWosijQbzeDgx4Iawb8&vercel-blob-signature=wniC9Vl5ME76zIOqk6b39g6U5gZTODh8TUAb8tpbxG4',
  },
  {
    id: 'cat-06',
    title: 'Railing Tangga Klasik & Klasik Modern',
    category: 'Railing Tangga',
    styleVariant: 'Klasik / Klasik Modern',
    materialSpec: 'Besi Virkan Roll & Ornamen Tempa',
    finishing: 'Cat Duco Putih Gading / Hitam Klasik',
    estimatedLeadTime: '10 – 14 Hari Kerja',
    description:
      'Mengikuti kontur tangga lurus maupun melingkar (spiral) dengan lengkungan besi tempa harmonis.',
    highlights: [
      'Bisa mengikuti tangga putar / melengkung',
      'Detail lekukan simetris',
      'Kesan mewah pada ruang utama',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-13.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MTY3NjQ0LCJpYXQiOjE3OTczNTA5MjYxNjV9.piKd-MzrXgyonVWY2mdBYQ2Zr1BrTgY9ISzQYFOQYQE&vercel-blob-signature=CgIsVVbG7xmINeAlg9kI2fe_TpztpzKifhdGQ-4punI',
  },
  {
    id: 'cat-07',
    title: 'Kanopi Carport Atap Rooftop uPVC',
    category: 'Kanopi',
    styleVariant: 'Atap Rooftop',
    materialSpec: 'Rangka Double Hollow 50x100 + Atap uPVC Rooftop 10mm',
    finishing: 'Cat Epoxy + Cat Akhir Abu-abu / Hitam',
    estimatedLeadTime: '4 – 6 Hari Kerja',
    description:
      'Kanopi premium berongga udara yang menolak panas hingga 70% dan meredam suara bising air hujan.',
    highlights: [
      'Tampilan bawah rapi seperti plafon',
      'Struktur tanpa tiang tengah (opsi kantilever)',
      'Talang air tersembunyi rapi',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-2.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MjA4ODQzLCJpYXQiOjE3OTczNTA5NjczNDd9.pfPJxG9H2lo64-nTP3LYkaWGCdzQtZblAFifHWwx30s&vercel-blob-signature=004IVcyk_RBDYz9af06krYk-OZ8P7bu6ZB8qKUDfUoA',
  },
  {
    id: 'cat-08',
    title: 'Kanopi Atap Spandek Pasir Rangka Galvanis',
    category: 'Kanopi',
    styleVariant: 'Atap Spandek',
    materialSpec: 'Rangka Hollow Galvanis 40x80 + Spandek Pasir 0.35mm',
    finishing: 'Cat Anti Karat Zinc Chromate + Top Coat',
    estimatedLeadTime: '3 – 5 Hari Kerja',
    description:
      'Pilihan tepat untuk carport, area jemur, maupun kanopi ruko dengan biaya efisien dan daya tahan tinggi.',
    highlights: [
      'Lapisan pasir meredam suara rintik hujan',
      'Pemasangan cepat & presisi',
      'Tahan karat dan angin kencang',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-1.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MDk2NDU5LCJpYXQiOjE3OTczNTA4NTQ5ODF9.xMbVFy_k-u4Mrj-nQRJ7kknDEF4n9r8x0aKxw1HXOj0&vercel-blob-signature=Z5KizkJ-NFWUDEYObGWf32UzWQnWmKOkdUXvy9t3Q5Y',
  },
  {
    id: 'cat-09',
    title: 'Jasa Roll Pipa Bulat & Pipa Kotak (Hollow)',
    category: 'Jasa Roll & Bubut',
    styleVariant: 'Roll Pipa Bulat & Kotak',
    materialSpec: 'Pipa Besi / SS Ø 0.5" – 4" & Hollow 20x20 – 100x100',
    finishing: 'Raw Material / Sesuai Permintaan Radius',
    estimatedLeadTime: '1 – 3 Hari Kerja',
    description:
      'Pengerolan presisi menggunakan mesin roll hidrolik/mekanik untuk rangka kanopi lengkung, kubah masjid, dan konstruksi.',
    highlights: [
      'Lengkungan mulus tanpa gelombang',
      'Bisa bawa bahan sendiri atau terima beres',
      'Akurasi radius sesuai mal gambar',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-9.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MzI4ODk2LCJpYXQiOjE3OTczNTEwODczODh9.ZR-Kvhj53e8UhxMCR5kO8kSTZubYd1XLDr4H7wbgvck&vercel-blob-signature=HQA2-garNx_vepA0z9d-CTCy3ro5OTHexVjHt6h20IU',
  },
  {
    id: 'cat-10',
    title: 'Jasa Roll Besi Virkan (Nako) & Jasa Bubut Custom',
    category: 'Jasa Roll & Bubut',
    styleVariant: 'Roll Virkan & Bubut Presisi',
    materialSpec: 'Besi Nako 10mm–25mm, Baja As S45C, Bronze, SS',
    finishing: 'Presisi Mikrometer / Siap Pasang',
    estimatedLeadTime: '1 – 4 Hari Kerja',
    description:
      'Pengerjaan roll besi virkan (nako) dan pembubutan as, bushing, flange, pulley, serta perbaikan part mesin industri.',
    highlights: [
      'Toleransi ukuran presisi tinggi',
      'Menerima satuan maupun partai bengkel/pabrik',
      'Konsultasi teknis langsung dengan operator',
    ],
    videoSrc: 'https://qztt9rbvhi1gx1i2.private.blob.vercel-storage.com/katalog-10.mp4?vercel-blob-delegation=eyJzdG9yZUlkIjoic3RvcmVfUVpUdDlSYlZoaTFHeDFJMiIsIm93bmVySWQiOiJ0ZWFtX2FMZHhUUDBUd0J4WUlZR0Rlb3poZGVERCIsInBhdGhuYW1lIjoiKiIsIm9wZXJhdGlvbnMiOlsiZ2V0IiwiaGVhZCJdLCJ2YWxpZFVudGlsIjoxNzk3Mzk0MTIzMTczLCJpYXQiOjE3OTczNTA4ODE2NTV9.wE-FX939BiJW76TyJz51P3Pf2-vw4Uiiv3CFy1A-TlE&vercel-blob-signature=D9mgoZvWD2GUZAt-jOpmfO0xqWdjT4bkaUs_ckr4PEk',
  },
];