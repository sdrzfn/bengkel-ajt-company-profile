import React, { useEffect, useRef, useState } from 'react';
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
  { id: 'balkon', title: 'Railing Balkon', caption: 'Aman dan rapi untuk lantai atas', image: '/galeri_balkon.jpg' },
  { id: 'tangga', title: 'Railing Tangga', caption: 'Disesuaikan dengan bentuk tangga', image: '/galeri_tangga.jpg' },
  { id: 'gerbang', title: 'Pintu Gerbang', caption: 'Model geser atau ayun', image: '/galeri_gerbang.jpg' },
  { id: 'teralis', title: 'Teralis Jendela', caption: 'Pengaman yang tetap enak dilihat', image: '/galeri_teralis.jpg' },
  { id: 'las', title: 'Pekerjaan Las', caption: 'Pembuatan sesuai kebutuhan', image: '/galeri_las.jpg' },
];

const SPEED = 28; // piksel per detik
const COPIES = 4; // salinan per baris supaya putaran tidak terputus
const HALF = Math.ceil(GALLERY.length / 2);

// Baris kedua: foto sama, urutan digeser setengah.
// Baris atas jalan ke kiri, baris bawah ke kanan.
const ROWS = [GALLERY, [...GALLERY.slice(HALF), ...GALLERY.slice(0, HALF)]];

const Photo: React.FC<{ item: GalleryItem }> = ({ item }) => {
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
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
};

interface GallerySectionProps {
  onOpenCatalog: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenCatalog }) => {
  const [active, setActive] = useState<string | null>(null); // "baris-indeks"
  const [reduced, setReduced] = useState(false);

  const galleryRef = useRef<HTMLDivElement | null>(null);
  const viewRefs = useRef<(HTMLDivElement | null)[]>([]);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const offsets = useRef<number[]>([]);
  const anchor = useRef<{ row: number; el: HTMLElement; x: number; until: number } | null>(null);
  const activeRef = useRef<string | null>(null);
  const pointer = useRef('mouse');

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    const outside = (e: PointerEvent) => {
      if (!galleryRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('pointerdown', outside);
    return () => {
      query.removeEventListener('change', update);
      document.removeEventListener('pointerdown', outside);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      ROWS.forEach((_, r) => {
        const track = trackRefs.current[r];
        const view = viewRefs.current[r];
        if (!track || !view) return;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const setWidth = GALLERY.length * (track.offsetHeight + gap);
        let x = offsets.current[r] ?? setWidth;
        view.scrollLeft = 0; // fokus keyboard tidak boleh menggeser viewport

        const a = anchor.current;
        if (!activeRef.current) {
          x += SPEED * (r ? -1 : 1) * dt;
          x = setWidth + ((((x - setWidth) % setWidth) + setWidth) % setWidth);
        } else if (a && a.row === r && now < a.until) {
          // Tahan kartu yang dibuka di tempatnya, geser hanya jika terpotong tepi layar
          const open = Math.min(track.offsetHeight * 1.75, view.clientWidth - 16);
          const target = Math.max(8, Math.min(a.x, view.clientWidth - open - 8));
          a.x += (target - a.x) * Math.min(1, dt * 10);
          x += a.el.getBoundingClientRect().left - view.getBoundingClientRect().left - a.x;
        }
        offsets.current[r] = x;
        track.style.transform = `translate3d(${-x}px, 0, 0)`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  const open = (key: string, row: number, el: HTMLElement) => {
    if (activeRef.current === key) return;
    const view = viewRefs.current[row];
    if (!view) return;
    anchor.current = {
      row,
      el,
      x: el.getBoundingClientRect().left - view.getBoundingClientRect().left,
      until: performance.now() + 800,
    };
    activeRef.current = key;
    setActive(key);
  };

  function close() {
    activeRef.current = null;
    anchor.current = null;
    setActive(null);
  }

  return (
    <section id="galeri" className="scroll-mt-20 overflow-hidden bg-white py-16 lg:py-24">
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
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0B2239] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4E7A]"
          >
            Lihat Katalog Lengkap
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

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
              className={reduced ? 'overflow-x-auto' : 'overflow-hidden'}
            >
              <div
                ref={(el) => {
                  trackRefs.current[r] = el;
                }}
                className="flex h-40 w-max gap-2 sm:h-52 sm:gap-3 lg:h-64"
              >
                {Array.from({ length: reduced ? 1 : COPIES }).flatMap((_, copy) =>
                  row.map((item, i) => {
                    const index = copy * GALLERY.length + i;
                    const key = `${r}-${index}`;
                    const isOpen = active === key;
                    const primary = reduced || copy === 1; // salinan lain disembunyikan dari pembaca layar
                    return (
                      <button
                        key={key}
                        type="button"
                        tabIndex={primary ? 0 : -1}
                        aria-hidden={!primary}
                        aria-expanded={isOpen}
                        aria-label={`${item.title}. ${item.caption}`}
                        onPointerDown={(e) => (pointer.current = e.pointerType)}
                        onPointerMove={(e) => e.pointerType === 'mouse' && open(key, r, e.currentTarget)}
                        onClick={(e) => {
                          if (pointer.current !== 'mouse' && isOpen) close();
                          else open(key, r, e.currentTarget);
                        }}
                        onFocus={(e) => e.target.matches(':focus-visible') && open(key, r, e.currentTarget)}
                        className={`relative h-full shrink-0 overflow-hidden text-left transition-[width] duration-500 ease-out focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#38BDF8] ${
                          isOpen ? 'w-[17.5rem] sm:w-[22.75rem] lg:w-[28rem]' : 'w-40 sm:w-52 lg:w-64'
                        }`}
                      >
                        <Photo item={item} />
                        <span
                          className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#05101C]/90 via-[#05101C]/25 to-transparent p-4 text-white transition-opacity duration-300 ${
                            isOpen ? 'opacity-100 delay-150' : 'opacity-0'
                          }`}
                        >
                          <span className="text-sm font-bold sm:text-lg">{item.title}</span>
                          <span className="mt-0.5 text-xs text-white/85 sm:text-sm">{item.caption}</span>
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
};