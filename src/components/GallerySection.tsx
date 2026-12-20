import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ImageIcon } from 'lucide-react';
import FadeIn from './FadeInAnimation';

interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  /** File di folder public/, mis. '/foto_kanopi.webp'. Kalau file belum ada, tampil kotak placeholder. */
  image: string;
}

// TODO: foto 4–8 belum ada. Taruh di public/ dengan nama ini, lalu sesuaikan judul & caption.
const GALLERY: GalleryItem[] = [
  { id: 'pagar', title: 'Pagar & Railing', caption: 'Model minimalis hingga klasik', image: '/foto_pagar_3.jpeg' },
  { id: 'kanopi', title: 'Kanopi Spandek & Rooftop', caption: 'Rangka kokoh untuk hunian dan usaha', image: '/foto_kanopi.webp' },
  { id: 'bubut', title: 'Roll Pipa, Virkan & Bubut', caption: 'Presisi untuk proyek dan industri', image: '/foto_pagar_4.jpeg' },
  { id: 'balkon', title: 'Railing Balkon', caption: 'Aman dan rapi untuk lantai atas', image: '/foto_railing.png' },
  { id: 'tangga', title: 'Railing Tangga', caption: 'Disesuaikan dengan bentuk tangga', image: '/foto_tangga_2.jpeg' },
  { id: 'gerbang', title: 'Pintu Gerbang', caption: 'Model geser atau ayun', image: '/foto_pagar_5.jpeg' },
  { id: 'teralis', title: 'Teralis Jendela', caption: 'Pengaman yang tetap enak dilihat', image: '/foto_teralis.jpg' },
  { id: 'las', title: 'Pekerjaan Las', caption: 'Pembuatan sesuai kebutuhan', image: '/foto_las.png' },
];

const SPEED = 28; // piksel per detik
const MIN_COPIES = 3; // jumlah salinan minimum per baris (dihitung ulang sesuai lebar layar)
const OPEN_MS = 300; // durasi buka kartu
const HALF = Math.ceil(GALLERY.length / 2);

// Baris kedua: foto sama, urutan digeser setengah.
// Baris atas jalan ke kiri, baris bawah ke kanan.
const ROWS = [GALLERY, [...GALLERY.slice(HALF), ...GALLERY.slice(0, HALF)]];

/** Caption muncul dengan animasi CSS saat kartu dibuka (hanya kartu terbuka yang punya elemen ini). */
const GALLERY_CSS = `
@keyframes ajt-cap-in { from { opacity: 0; } to { opacity: 1; } }
.ajt-cap { animation: ajt-cap-in 250ms ease-out 100ms both; }
@media (prefers-reduced-motion: reduce) { .ajt-cap { animation: none; } }
`;

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/** Tampilan sederhana (baris bisa digeser manual, tanpa animasi jalan sendiri). */
const shouldUseSimpleLayout = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  const nav = navigator as NavigatorHints;
  return (
    nav.connection?.saveData === true ||
    (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) ||
    (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2)
  );
};

/** Perangkat kelas menengah ke bawah: animasi dibatasi ~30fps (kecepatan tetap sama, kerja separuhnya). */
const isLowPower = () => {
  const nav = navigator as NavigatorHints;
  return (
    (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4) ||
    (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4)
  );
};

const Photo: React.FC<{ item: GalleryItem }> = memo(({ item }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#4A7C9E] to-[#0B2239] text-white/80">
        <ImageIcon className="h-8 w-8" strokeWidth={1.25} />
        <span className="px-3 text-center text-xs">{item.title}</span>
      </span>
    );
  }
  return (
    <img
      src={item.image}
      alt=""
      draggable={false}
      // Salinan yang jauh dari layar tidak ikut diunduh/di-decode sampai mendekat
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
});
Photo.displayName = 'Photo';

interface CardProps {
  item: GalleryItem;
  k: string; // "baris-indeks"
  row: number;
  isOpen: boolean;
  primary: boolean;
  pointerType: React.MutableRefObject<string>;
  onOpen: (key: string, row: number, el: HTMLElement) => void;
  onClose: () => void;
}

/**
 * Dibungkus memo + handler stabil: saat satu kartu dibuka/ditutup, hanya 2 kartu yang render ulang
 * (bukan semua 50–60 kartu seperti sebelumnya).
 */
const GalleryCard = memo(
  ({ item, k, row, isOpen, primary, pointerType, onOpen, onClose }: CardProps) => (
    <button
      type="button"
      tabIndex={primary ? 0 : -1}
      aria-hidden={!primary}
      aria-expanded={isOpen}
      aria-label={`${item.title}. ${item.caption}`}
      onPointerDown={(e) => (pointerType.current = e.pointerType)}
      onPointerMove={(e) => e.pointerType === 'mouse' && onOpen(k, row, e.currentTarget)}
      onClick={(e) => {
        if (pointerType.current !== 'mouse' && isOpen) onClose();
        else onOpen(k, row, e.currentTarget);
      }}
      onFocus={(e) => e.target.matches(':focus-visible') && onOpen(k, row, e.currentTarget)}
      className={`relative h-full shrink-0 overflow-hidden text-left transition-[width] duration-300 ease-out focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#38BDF8] ${
        isOpen ? 'w-[17.5rem] sm:w-[22.75rem] lg:w-[28rem]' : 'w-40 sm:w-52 lg:w-64'
      }`}
    >
      <Photo item={item} />
      {/* Overlay hanya dibuat untuk kartu yang terbuka (sebelumnya ada di semua kartu dengan opacity 0) */}
      {isOpen && (
        <span className="ajt-cap absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#05101C]/90 via-[#05101C]/25 to-transparent p-4 text-white">
          <span className="text-sm font-bold sm:text-lg">{item.title}</span>
          <span className="mt-0.5 text-xs text-white/85 sm:text-sm">{item.caption}</span>
        </span>
      )}
    </button>
  )
);
GalleryCard.displayName = 'GalleryCard';

// Fokus keyboard bisa menggeser viewport; kembalikan ke 0 lewat event scroll, bukan menulis scrollLeft tiap frame
const resetScroll = (e: React.UIEvent<HTMLDivElement>) => {
  if (e.currentTarget.scrollLeft !== 0) e.currentTarget.scrollLeft = 0;
};

interface GallerySectionProps {
  onOpenCatalog: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenCatalog }) => {
  const [active, setActive] = useState<string | null>(null); // "baris-indeks"
  const [simple, setSimple] = useState(shouldUseSimpleLayout);
  const [copies, setCopies] = useState(MIN_COPIES);

  const sectionRef = useRef<HTMLElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const viewRefs = useRef<(HTMLDivElement | null)[]>([]);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const offsets = useRef<number[]>([]);
  const anchor = useRef<{ row: number; el: HTMLElement; x: number; until: number } | null>(null);
  const activeRef = useRef<string | null>(null);
  const pointer = useRef('mouse');

  const close = useCallback(() => {
    if (activeRef.current === null) return;
    activeRef.current = null;
    anchor.current = null;
    setActive(null);
  }, []);

  const open = useCallback((key: string, row: number, el: HTMLElement) => {
    if (activeRef.current === key) return;
    const view = viewRefs.current[row];
    if (!view) return;
    anchor.current = {
      row,
      el,
      x: el.getBoundingClientRect().left - view.getBoundingClientRect().left,
      until: performance.now() + OPEN_MS + 150,
    };
    activeRef.current = key;
    setActive(key);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setSimple(shouldUseSimpleLayout());
    query.addEventListener('change', onChange);
    const outside = (e: PointerEvent) => {
      if (!galleryRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('pointerdown', outside);
    return () => {
      query.removeEventListener('change', onChange);
      document.removeEventListener('pointerdown', outside);
    };
  }, [close]);

  useEffect(() => {
    if (simple) return;

    // Ukuran dibaca sekali (mount/resize), bukan tiap frame: menghindari reflow paksa 60x per detik.
    let cardH = 0;
    let setW = 0; // lebar satu set foto
    let base = 0; // batas bawah rentang putaran (menyisakan ruang di kiri untuk kartu yang digeser)

    const measure = () => {
      const track = trackRefs.current[0];
      if (!track) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      cardH = track.offsetHeight;
      setW = GALLERY.length * (cardH + gap);
      base = setW * 0.25;
      const vw = viewRefs.current[0]?.clientWidth ?? window.innerWidth;
      // Salinan secukupnya untuk menutup layar: biasanya 3, bukan 4 (hanya layar sangat lebar yang butuh lebih)
      const needed = Math.max(MIN_COPIES, Math.ceil((1.25 * setW + vw + cardH) / setW));
      setCopies((c) => (c === needed ? c : needed));
    };

    const minFrame = isLowPower() ? 30 : 0;
    let frame = 0;
    let running = false;
    let last = 0;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const elapsed = now - last;
      if (elapsed < minFrame) return;
      last = now;
      const dt = Math.min(elapsed, 50) / 1000;
      if (!setW) return;

      for (let r = 0; r < ROWS.length; r++) {
        const track = trackRefs.current[r];
        const view = viewRefs.current[r];
        if (!track || !view) continue;

        const prev = offsets.current[r];
        let x = prev ?? base;
        const a = anchor.current;

        if (!activeRef.current) {
          x += SPEED * (r ? -1 : 1) * dt;
          x = base + ((((x - base) % setW) + setW) % setW);
        } else if (a && a.row === r && now < a.until) {
          // Tahan kartu yang dibuka di tempatnya, geser hanya jika terpotong tepi layar
          const openW = Math.min(cardH * 1.75, view.clientWidth - 16);
          const target = Math.max(8, Math.min(a.x, view.clientWidth - openW - 8));
          a.x += (target - a.x) * Math.min(1, dt * 10);
          x += a.el.getBoundingClientRect().left - view.getBoundingClientRect().left - a.x;
        }

        // Tulis ke DOM hanya bila posisi berubah (saat kartu dibuka & ditahan, tidak ada tulisan sama sekali)
        if (x !== prev) {
          offsets.current[r] = x;
          track.style.transform = `translate3d(${-x}px, 0, 0)`;
        }
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    measure();

    // Animasi berhenti total saat galeri di luar layar
    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined' && sectionRef.current) {
      io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
        rootMargin: '120px 0px',
      });
      io.observe(sectionRef.current);
    } else {
      start();
    }

    window.addEventListener('resize', measure);
    return () => {
      stop();
      io?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [simple]);

  return (
    <section
      ref={sectionRef}
      id="galeri"
      className="scroll-mt-20 overflow-hidden bg-white py-16 lg:py-24"
    >
      <style>{GALLERY_CSS}</style>

      {/* FadeIn hanya membungkus judul; baris foto yang bergerak tidak berada di dalam elemen ber-transform */}
      <FadeIn delay={200}>
        <div className="mx-auto mb-10 flex max-w-5xl flex-col items-start gap-6 px-4 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#4A7C9E]">Galeri Proyek</p>
            <h2 className="mt-1 max-w-xl text-3xl font-extrabold tracking-tight text-[#0B2239] sm:text-4xl">
              Hasil Pengerjaan Agung Jaya Teknik
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4F6B85]">
              Cuplikan pekerjaan kami. Lihat katalog untuk pilihan model dan spesifikasi lengkap.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCatalog}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0B2239] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4E7A]"
          >
            Lihat Katalog Lengkap
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </FadeIn>

      <div
        ref={galleryRef}
        className="space-y-2 sm:space-y-3"
        onPointerLeave={(e) => e.pointerType === 'mouse' && close()}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && close()}
        onKeyDown={(e) => e.key === 'Escape' && close()}
      >
        {ROWS.map((row, r) => (
          <div
            key={r}
            ref={(el) => {
              viewRefs.current[r] = el;
            }}
            onScroll={simple ? undefined : resetScroll}
            // layout+paint containment: perubahan lebar kartu tidak memicu hitung ulang tata letak halaman
            className={simple ? 'overflow-x-auto' : 'overflow-hidden [contain:layout_paint]'}
          >
            <div
              ref={(el) => {
                trackRefs.current[r] = el;
              }}
              className={`flex h-40 w-max gap-2 sm:h-52 sm:gap-3 lg:h-64 ${
                simple ? '' : 'will-change-transform'
              }`}
            >
              {Array.from({ length: simple ? 1 : copies }).flatMap((_, copy) =>
                row.map((item, i) => {
                  const key = `${r}-${copy * GALLERY.length + i}`;
                  return (
                    <GalleryCard
                      key={key}
                      item={item}
                      k={key}
                      row={r}
                      isOpen={active === key}
                      primary={simple || copy === 1} // salinan lain disembunyikan dari pembaca layar
                      pointerType={pointer}
                      onOpen={open}
                      onClose={close}
                    />
                  );
                })
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};