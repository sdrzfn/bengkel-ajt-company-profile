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

interface CatalogCardProps {
  item: CatalogItem;
  onOpenDetail: (item: CatalogItem) => void;
  onOrderWA: (item: CatalogItem) => void;
  capturedPosters: Record<string, string>;
  onCapturePoster: (id: string, dataUrl: string) => void;
}

const CatalogCard: React.FC<CatalogCardProps> = ({
  item,
  onOpenDetail,
  onOrderWA,
  capturedPosters,
  onCapturePoster,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const posterUrl = capturedPosters[item.id] ?? item.posterSrc;

  // Mengambil 1 frame statis dari video secara otomatis (default di detik ke-1)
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
          // Fallback ke preload metadata normal jika canvas gagal diekstrak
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
      video.play().catch(() => {});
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
      className="group bg-white border border-[#E3EDF5] hover:border-[#4A7C9E] rounded-3xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg hover:shadow-[#0B2239]/5"
    >
      <div>
        <div className="h-48 w-full border-b border-[#D9E6F2] relative overflow-hidden bg-[#0B2239]">
          <video
            ref={videoRef}
            src={item.videoSrc}
            poster={posterUrl}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-[#0B2239]/20 transition-opacity duration-300 ${
              isHovered ? 'opacity-0' : 'opacity-100'
            }`}
          />

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-300 ${
              isHovered ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-white/90 text-[#0B2239] backdrop-blur-sm flex items-center justify-center shadow-md">
              <Play className="w-4 h-4 fill-[#0B2239] ml-0.5" />
            </div>
          </div>

          <span className="absolute top-3 left-3 text-[11px] font-extrabold bg-[#0B2239]/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-md">
            {item.category}
          </span>
          <span className="absolute bottom-3 right-3 text-[11px] font-bold bg-white/95 text-[#0B2239] border border-[#D9E6F2] px-2.5 py-0.5 rounded">
            Varian: {item.styleVariant}
          </span>
        </div>

        <div className="p-6">
          <h2 className="text-lg font-extrabold text-[#0B2239] leading-snug">
            {item.title}
          </h2>
          <p className="text-xs font-semibold text-[#4A7C9E] mt-1">
            {item.materialSpec}
          </p>
          <p className="text-sm text-[#365573] mt-3 line-clamp-2 leading-relaxed">
            {item.description}
          </p>

          <ul className="mt-4 space-y-1.5">
            {item.highlights.map((hl, index) => (
              <li
                key={index}
                className="flex items-center gap-2 text-xs font-medium text-[#1E3F5E]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4A7C9E] shrink-0" />
                {hl}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-[#EAF2F8] flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onOpenDetail(item)}
          className="flex-1 py-2.5 px-3 rounded-full bg-[#EAF2F8] hover:bg-[#D9E6F2] text-[#0B2239] text-xs font-bold transition-colors"
        >
          Detail Spesifikasi
        </button>
        <button
          type="button"
          onClick={() => onOrderWA(item)}
          className="flex-1 py-2.5 px-3 rounded-full bg-[#0B2239] hover:bg-[#133353] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#8BB8D9]" />
          Tanya Harga
        </button>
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
      item.materialSpec.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchQuery;
  });

  const orderCatalogWA = (item: CatalogItem) => {
    const text = `Halo *Agung Jaya Teknik*, saya tertarik dengan item katalog berikut:

- *Nama Model:* ${item.title}
- *Kategori:* ${item.category} (${item.styleVariant})
- *Spesifikasi:* ${item.materialSpec}

Mohon informasi estimasi harga per meter / unit dan jadwal survei. Terima kasih.`;
    window.open(
      `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
        text
      )}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section className="min-h-screen bg-[#F6F9FC] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A7C9E] hover:text-[#0B2239] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>

        <FadeIn delay={0}>
          <div className="max-w-2xl mx-auto text-center mt-4 mb-8">
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#4A7C9E]">
              Katalog
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2239]">
              Contoh Pekerjaan &amp; Jasa
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#365573]">
              Referensi model pagar besi &amp; stainless steel, railing tangga, kanopi spandek/rooftop, serta jasa roll &amp; bubut dari <strong>Agung Jaya Teknik</strong>.
            </p>
          </div>
        </FadeIn>

        <div className="relative w-full max-w-md mx-auto">
          <Search className="w-4 h-4 text-[#4A7C9E] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari laser cutting, rooftop, roll..."
            aria-label="Cari item katalog"
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#DCE8F2] text-sm text-[#0B2239] focus:outline-none focus:border-[#0B2239]"
          />
        </div>

        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto py-6">
          {CATALOG_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#0B2239] text-white'
                    : 'bg-white text-[#0B2239] border border-[#DCE8F2] hover:bg-[#EAF2F8]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Catalog Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-[#D9E6F2] rounded-2xl p-12 text-center">
            <p className="text-base font-bold text-[#0B2239]">
              Tidak ada item katalog yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#EAF2F8] text-[#0B2239] font-bold text-sm"
            >
              Reset Filter Katalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <CatalogCard
                key={item.id}
                item={item}
                onOpenDetail={setActiveModalItem}
                onOrderWA={orderCatalogWA}
                capturedPosters={capturedPosters}
                onCapturePoster={handleCapturePoster}
              />
            ))}
          </div>
        )}
      </div>

      {/* Specification Detail Modal (Video otomatis berputar di dalam modal detail) */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0B2239]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full border border-[#E3EDF5] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-56 relative border-b border-[#D9E6F2] bg-[#0B2239]">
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
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white text-[#0B2239] flex items-center justify-center shadow"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#4A7C9E]">
                  {activeModalItem.category}, {activeModalItem.styleVariant}
                </span>
                <h3 className="text-2xl font-extrabold text-[#0B2239] mt-1">
                  {activeModalItem.title}
                </h3>
              </div>

              <p className="text-sm text-[#365573] leading-relaxed">
                {activeModalItem.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#EAF2F8] p-4 rounded-2xl border border-[#D9E6F2] text-xs">
                <div>
                  <div className="flex items-center gap-1 font-bold text-[#4A7C9E] mb-1">
                    <Layers className="w-3.5 h-3.5" />
                    Material Utama
                  </div>
                  <div className="font-bold text-[#0B2239]">
                    {activeModalItem.materialSpec}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 font-bold text-[#4A7C9E] mb-1">
                    <Paintbrush className="w-3.5 h-3.5" />
                    Finishing
                  </div>
                  <div className="font-bold text-[#0B2239]">
                    {activeModalItem.finishing}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 font-bold text-[#4A7C9E] mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    Estimasi Kerja
                  </div>
                  <div className="font-bold text-[#0B2239]">
                    {activeModalItem.estimatedLeadTime}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => orderCatalogWA(activeModalItem)}
                  className="flex-1 py-3.5 px-5 rounded-xl bg-[#0B2239] hover:bg-[#133353] text-white font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#8BB8D9]" />
                  Pesan / Konsultasi Model Ini
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModalItem(null)}
                  className="py-3.5 px-5 rounded-xl bg-[#EAF2F8] text-[#0B2239] font-bold text-sm"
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