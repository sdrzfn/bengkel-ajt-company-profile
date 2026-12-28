import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  MessageSquare,
  X,
  Clock,
  Layers,
  Paintbrush,
  Play,
  Info,
} from 'lucide-react';
import {
  CATALOG_ITEMS,
  CATALOG_CATEGORIES,
  BUSINESS_INFO,
} from '../data/services';
import { CatalogCategory, CatalogItem } from '../types';
import FadeIn from './FadeInAnimation';

interface CatalogPageProps {
  onBackHome: () => void;
}

interface BentoCatalogCardProps {
  item: CatalogItem;
  index: number;
  onOpenDetail: (item: CatalogItem) => void;
  onOrderWA: (item: CatalogItem) => void;
  capturedPosters: Record<string, string>;
  onCapturePoster: (id: string, dataUrl: string) => void;
}

// Pola span bento 12-kolom per blok 4 item (lebar-sempit, lalu sempit-lebar)
const getBentoSpanClass = (index: number) => {
  const mod = index % 4;
  switch (mod) {
    case 0:
      return 'md:col-span-7';
    case 1:
      return 'md:col-span-5';
    case 2:
      return 'md:col-span-5';
    default:
      return 'md:col-span-7';
  }
};

const BentoCatalogCard: React.FC<BentoCatalogCardProps> = ({
  item,
  index,
  onOpenDetail,
  onOrderWA,
  capturedPosters,
  onCapturePoster,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const posterUrl = capturedPosters[item.id] ?? item.posterSrc;
  const spanClass = getBentoSpanClass(index);

  useEffect(() => {
    if (posterUrl || !item.videoSrc) return;

    let cancelled = false;
    let rafId = 0;
    const tempVideo = document.createElement('video');
    tempVideo.muted = true;
    tempVideo.playsInline = true;
    tempVideo.preload = 'metadata';
    tempVideo.src = item.videoSrc;

    const handleLoadedMetadata = () => {
      if (cancelled) return;
      const targetTime =
        Number.isFinite(tempVideo.duration) && tempVideo.duration > 0
          ? Math.min(1, tempVideo.duration * 0.25)
          : 0.5;
      tempVideo.currentTime = targetTime;
    };

    const handleSeeked = () => {
      if (cancelled) return;
      rafId = window.requestAnimationFrame(() => {
        if (cancelled) return;
        try {
          const width = tempVideo.videoWidth;
          const height = tempVideo.videoHeight;
          if (!width || !height) return;

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(tempVideo, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
            onCapturePoster(item.id, dataUrl);
          }
        } catch {
          // Fallback ke metadata poster bawaan jika gagal
        }
      });
    };

    const handleError = () => {
      cancelled = true;
    };

    tempVideo.addEventListener('loadedmetadata', handleLoadedMetadata);
    tempVideo.addEventListener('seeked', handleSeeked);
    tempVideo.addEventListener('error', handleError);

    return () => {
      cancelled = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      tempVideo.removeEventListener('loadedmetadata', handleLoadedMetadata);
      tempVideo.removeEventListener('seeked', handleSeeked);
      tempVideo.removeEventListener('error', handleError);
      tempVideo.removeAttribute('src');
      tempVideo.load();
    };
  }, [item.id, item.videoSrc, posterUrl, onCapturePoster]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => { });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
  };

  return (
    <article
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpenDetail(item)}
      className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/12 hover:border-[#8BB8D9]/55 bg-[#133353] transition-all duration-500 hover:shadow-[0_20px_50px_-15px_rgba(74,124,158,0.28)] ${spanClass}`}
    >
      {/* Media Video Full-Bleed */}
      <video
        ref={videoRef}
        src={item.videoSrc}
        poster={posterUrl}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Gradient Overlay ala Referensi Bento */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061320]/95 via-[#0B2239]/45 to-[#061320]/25 transition-opacity duration-500 ${isHovered ? 'opacity-90' : 'opacity-100'
          }`}
      />

      {/* Top Row: Category & Play Badge */}
      <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/15 bg-[#0B2239]/75 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-[#CBE0F0]">
            {item.category}
          </span>
          <span className="hidden sm:inline-block rounded-full border border-white/10 bg-white/10 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white/85">
            {item.styleVariant}
          </span>
        </div>

        <span
          aria-hidden="true"
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0B2239]/75 text-white backdrop-blur-md transition-all duration-300 ${isHovered ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
            }`}
        >
          <Play className="h-3.5 w-3.5 fill-white ml-0.5" />
        </span>
      </div>

      {/* Bottom Content ala Referensi: Judul + Deskripsi Singkat + Aksi */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-5 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug">
          {item.title}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-white/75 line-clamp-2 max-w-2xl leading-relaxed">
          {item.description}
        </p>

        <div
          onClick={(e) => e.stopPropagation()}
          className="pointer-events-auto mt-3.5 flex items-center gap-2.5"
        >
          <button
            type="button"
            onClick={() => onOpenDetail(item)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
          >
            <Info className="h-3.5 w-3.5 text-[#8BB8D9]" />
            Spesifikasi
          </button>
          <button
            type="button"
            onClick={() => onOrderWA(item)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#EAF2F8] px-3.5 py-1.5 text-xs font-bold text-[#0B2239] transition-colors"
          >
            <MessageSquare className="h-3.5 w-3.5 text-[#0B2239]" />
            Tanya Harga
          </button>
        </div>
      </div>
    </article>
  );
};

export const CatalogPage: React.FC<CatalogPageProps> = ({ onBackHome }) => {
  const [selectedCategory, setSelectedCategory] =
    useState<CatalogCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalItem, setActiveModalItem] = useState<CatalogItem | null>(
    null
  );
  const [capturedPosters, setCapturedPosters] = useState<Record<string, string>>(
    {}
  );

  const handleCapturePoster = React.useCallback((id: string, dataUrl: string) => {
    setCapturedPosters((prev) => (prev[id] ? prev : { ...prev, [id]: dataUrl }));
  }, []);

  const filteredItems = CATALOG_ITEMS.filter((item) => {
    const matchCategory =
      selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.styleVariant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.materialSpec.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchQuery;
  });

  // Helper untuk mengubah data URL (hasil capture canvas) atau URL gambar menjadi File
  const getPosterFile = async (
    src: string,
    fileName: string
  ): Promise<File | null> => {
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      return new File([blob], fileName, { type: blob.type || 'image/jpeg' });
    } catch {
      return null;
    }
  };

  const orderCatalogWA = async (item: CatalogItem) => {
    const posterSource = capturedPosters[item.id] ?? item.posterSrc;
    const text = `Halo *${BUSINESS_INFO.name}*, saya tertarik dengan produk:

- *Nama:* ${item.title}
- *Kode:* ${item.id.toUpperCase()}
- *Kategori:* ${item.category} (${item.styleVariant})
- *Spesifikasi:* ${item.materialSpec}

Mohon informasi harga dan detail produk. Terima kasih.`;
    
    if (posterSource && typeof navigator !== 'undefined' && navigator.share) {
      const file = await getPosterFile(posterSource, `${item.id}.jpg`);
      if (
        file &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            files: [file],
            title: item.title,
            text,
          });
          return;
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
        }
      }
    }

    window.open(
      `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
        text
      )}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section className="min-h-screen bg-[#0B2239] text-white py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#8BB8D9] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>

        <FadeIn delay={0}>
          <div className="max-w-2xl mx-auto text-center mt-4 mb-8">
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#8BB8D9]">
              Katalog &amp; Portofolio
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Hasil Karya &amp; Layanan Kami
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#CBE0F0]">
              Arahkan kursor ke kartu untuk memutar cuplikan pengerjaan pagar besi &amp; stainless steel, railing tangga, kanopi, serta jasa roll &amp; bubut dari{' '}
              <strong className="text-white">Agung Jaya Teknik</strong>.
            </p>
          </div>
        </FadeIn>

        {/* Search & Category Filter Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-6">
          <div className="relative w-full md:max-w-xs shrink-0">
            <Search className="w-4 h-4 text-[#8BB8D9] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari laser cutting, rooftop, roll..."
              aria-label="Cari item katalog"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#8BB8D9]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {CATALOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${active
                    ? 'bg-white text-[#0B2239]'
                    : 'bg-white/[0.06] text-white/80 border border-white/12 hover:bg-white/15 hover:text-white'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#0F2942] border border-white/10 rounded-3xl p-12 text-center">
            <p className="text-base font-bold text-white">
              Tidak ada item katalog yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-white text-[#0B2239] font-bold text-sm hover:bg-[#EAF2F8] transition-colors"
            >
              Reset Filter Katalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[270px] sm:auto-rows-[300px] gap-4 lg:gap-5">
            {filteredItems.map((item, idx) => (
              <BentoCatalogCard
                key={item.id}
                item={item}
                index={idx}
                onOpenDetail={setActiveModalItem}
                onOrderWA={orderCatalogWA}
                capturedPosters={capturedPosters}
                onCapturePoster={handleCapturePoster}
              />
            ))}
          </div>
        )}
      </div>

      {/* Specification Detail Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 bg-[#040E18]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="bg-[#0F2942] text-white rounded-3xl max-w-xl w-full border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-56 relative border-b border-white/10 bg-[#061320]">
              <video
                src={activeModalItem.videoSrc}
                poster={
                  capturedPosters[activeModalItem.id] ??
                  activeModalItem.posterSrc
                }
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0B2239]/85 hover:bg-[#0B2239] text-white border border-white/15 flex items-center justify-center shadow"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#7DD3FC]">
                  {activeModalItem.category} • {activeModalItem.styleVariant}
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {activeModalItem.title}
                </h3>
              </div>

              <p className="text-sm text-white/80 leading-relaxed">
                {activeModalItem.description}
              </p>

              <ul className="space-y-1.5">
                {activeModalItem.highlights.map((hl, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-xs font-medium text-[#BAE6FD]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                    {hl}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#0B2239]/80 p-4 rounded-2xl border border-white/10 text-xs">
                <div>
                  <div className="flex items-center gap-1 font-bold text-[#7DD3FC] mb-1">
                    <Layers className="w-3.5 h-3.5" />
                    Material Utama
                  </div>
                  <div className="font-semibold text-white">
                    {activeModalItem.materialSpec}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 font-bold text-[#7DD3FC] mb-1">
                    <Paintbrush className="w-3.5 h-3.5" />
                    Finishing
                  </div>
                  <div className="font-semibold text-white">
                    {activeModalItem.finishing}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 font-bold text-[#7DD3FC] mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    Estimasi Kerja
                  </div>
                  <div className="font-semibold text-white">
                    {activeModalItem.estimatedLeadTime}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => orderCatalogWA(activeModalItem)}
                  className="flex-1 py-3.5 px-5 rounded-full bg-white hover:bg-[#EAF2F8] text-[#0B2239] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Pesan / Konsultasi Model Ini
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModalItem(null)}
                  className="py-3.5 px-5 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-sm transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};