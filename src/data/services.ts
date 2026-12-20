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
  whatsappNumber: '6282131605858',
  displayPhone: '+62 821-3160-5858',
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
    mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-11.mp4',
    mediaType: 'video',
    subServices: [
      {
        id: 'pagar-minimalis',
        name: 'Pagar Besi & SS — Minimalis',
        material: 'Hollow Galvanis / Stainless Steel 304',
        description:
          'Garis desain tegas dan bersih untuk hunian modern, ruko, serta area komersial dengan ketahanan karat yang optimal.',
        tag: 'Terlaris',
        mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-11.mp4',
        mediaType: 'video',
      },
      {
        id: 'pagar-laser',
        name: 'Pagar Besi & SS — Laser Cutting',
        material: 'Plat Besi 2mm–3mm CNC Laser / SS',
        description:
          'Motif artistik dan geometris presisi tinggi dengan pemotongan laser rapi serta rangka penguat yang kokoh.',
        tag: 'Custom Motif',
        mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-12.mp4',
        mediaType: 'video',
      },
      {
        id: 'pagar-klasik',
        name: 'Pagar Besi & SS — Klasik & Klasik Modern',
        material: 'Besi Tempa / Virkan / Stainless Steel',
        description:
          'Perpaduan aksen klasik berwibawa dan proporsi modern yang selaras untuk rumah tinggal maupun bangunan bergaya elegan.',
        mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-8.mp4',
        mediaType: 'video',
      },
      {
        id: 'railing-tangga',
        name: 'Railing Tangga Besi & SS (Minimalis, Klasik, Klasik Modern)',
        material: 'Besi Hollow, Virkan & Stainless Steel',
        description:
          'Konstruksi pegangan tangga yang aman, ergonomis, dan presisi mengikuti kemiringan tangga lurus maupun putar.',
        mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-4.mp4',
        mediaType: 'video',
      },
      {
        id: 'balkon-minimalis',
        name: 'Balkon Besi & SS — Minimalis',
        material: 'Hollow Galvanis / Stainless Steel 304',
        description:
          'Pengaman balkon lantai atas dengan tampilan bersih, terbuka, dan tahan cuaca luar ruangan.',
        mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-3.mp4',
        mediaType: 'video',
      },
      {
        id: 'balkon-klasik',
        name: 'Balkon Besi & SS — Klasik & Klasik Modern',
        material: 'Besi Tempa / Ornamen / Stainless Steel',
        description:
          'Sentuhan detail lengkung dan aksen dekoratif yang mempercantik fasad balkon sekaligus menjaga keamanan penghuni.',
        mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-13.mp4',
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
    mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-9.mp4',
    mediaType: 'video',
    subServices: [
      {
        id: 'roll-pipa',
        name: 'Jasa Roll Pipa Bulat & Pipa Kotak (Hollow)',
        material: 'Besi Hitam, Galvanis & Stainless Steel',
        description:
          'Pembentukan lengkung pipa bulat dan kotak secara halus dan konsisten tanpa penyok berlebih untuk berbagai kebutuhan struktur.',
        tag: 'Presisi Lengkung',
        mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-9.mp4',
        mediaType: 'video',
      },
      {
        id: 'roll-virkan',
        name: 'Jasa Roll Besi Virkan (Nako)',
        material: 'Besi Virkan / Nako Polos & Ulir',
        description:
          'Pengerolan besi virkan (nako) dengan akurasi radius yang rapi untuk ornamen, pengaman, dan komponen fabrikasi.',
        mediaSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-10.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-11.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-12.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-8.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-3.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-4.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-13.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-2.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-1.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-9.mp4',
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
    videoSrc: 'https://5ohnfanvd4dujw4m.public.blob.vercel-storage.com/katalog-10.mp4',
  },
];