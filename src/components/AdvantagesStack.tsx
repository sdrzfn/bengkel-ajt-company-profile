import React, { memo, useEffect, useRef, useState } from 'react';
import { ArrowDown, Award, Ruler, ShieldCheck, ClipboardCheck, BadgeCheck, CheckCircle2 } from 'lucide-react';
// import { MAIN_SERVICES } from '../data/services';

const ITEMS = [
  {
    id: 'desain',
    icon: Award,
    color: '#0B2239',
    photo: '/foto_pagar_3.jpeg',
    title: 'Desain custom sesuai rumah Anda',
    desc: 'Model pagar, railing, dan kanopi dibuat mengikuti selera serta ukuran lokasi, dari minimalis hingga klasik.',
    points: ['Minimalis, modern, klasik', 'Ukuran mengikuti lokasi'],
  },
  {
    id: 'bubut',
    icon: Ruler,
    color: '#133353',
    photo: '/foto_pagar_4.jpeg',
    title: 'Roll & bubut yang presisi',
    desc: 'Jasa roll pipa, virkan, dan bubut untuk hasil lengkung serta komponen yang simetris.',
    points: ['Roll pipa & virkan', 'Bubut komponen logam'],
  },
  {
    id: 'tahan-lama',
    icon: ShieldCheck,
    color: '#1B496E',
    photo: '/foto_kanopi.webp',
    title: 'Kuat dan tahan lama',
    desc: 'Material besi dan stainless steel berstandar SNI dengan finishing anti-karat.',
    points: ['Material standar SNI', 'Finishing anti-karat'],
  },
  {
    id: 'survei',
    icon: ClipboardCheck,
    color: '#2A5C82',
    photo: '/foto_railing.png',
    title: 'Gratis survei & ukur lokasi',
    desc: 'Kami datang mengukur lebih dulu, sehingga desain dan estimasi harga sesuai kondisi di lapangan.',
    points: ['Konsultasi tanpa biaya', 'Estimasi sesuai ukuran'],
  },
  {
    id: 'garansi',
    icon: BadgeCheck,
    color: '#3A6B8C',
    photo: '/foto_las.png',
    title: 'Garansi kerapian las',
    desc: 'Dikerjakan tenaga berpengalaman dari bengkel yang sudah melayani pelanggan lebih dari 30 tahun.',
    points: ['Sambungan las rapi', 'Pengalaman 30+ tahun'],
  },
];

const LAST = ITEMS.length - 1;
const STEP_VH = 65; // panjang scroll per kartu; makin kecil, makin cepat kartu berganti

/**
 * Tinggi memakai svh (tinggi layar saat address bar tampil) supaya kartu tidak terpotong di browser HP.
 * Baris vh di atasnya adalah fallback untuk browser lama. Kartu lebih pendek di HP agar tidak ada ruang kosong.
 */
const STACK_CSS = `
.ajt-stage{height:calc(100vh - 5rem);height:calc(100svh - 5rem)}
.ajt-frame{height:min(30rem,calc(100vh - 9rem));height:min(30rem,calc(100svh - 9rem))}
@media (min-width:640px){.ajt-frame{height:min(34rem,calc(100vh - 9rem));height:min(34rem,calc(100svh - 9rem))}}
`;

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

/**
 * Pakai tampilan statis (kartu bertumpuk biasa, tanpa animasi scroll) bila:
 * - pengguna memilih "reduce motion", atau
 * - perangkat terdeteksi lemah (RAM <= 2GB, CPU <= 2 core) atau mode Hemat Data aktif.
 */
const shouldUseSimpleLayout = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  return (
    nav.connection?.saveData === true ||
    (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) ||
    (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2)
  );
};

interface CardProps {
  item: (typeof ITEMS)[number];
  index: number;
  simple: boolean;
  onScrollToServices: () => void;
  setRef: (el: HTMLElement | null) => void;
}

/** Dibungkus memo: kartu tidak render ulang saat scroll (animasi memakai style langsung, bukan state). */
const AdvantageCard = memo(({ item, index, simple, onScrollToServices, setRef }: CardProps) => {
  const { icon: Icon, color, photo, title, desc, points } = item;
  return (
    <article
      ref={setRef}
      className={`${
        simple ? '' : 'absolute inset-0 will-change-transform'
      } overflow-hidden rounded-3xl border border-white/15 text-white shadow-[0_12px_32px_rgba(11,34,57,0.22)]`}
      style={{
        backgroundColor: color,
        backgroundImage:
          'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.06) 100%)',
        zIndex: ITEMS.length - index,
      }}
    >
      <div
        className={`grid h-full grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-10 ${
          simple ? '' : 'will-change-[opacity]'
        }`}
      >
        <div className="md:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 text-white/75">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <Icon className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium tabular-nums">
                0{index + 1} / 0{ITEMS.length}
              </span>
            </div>

            <h4 className="mt-5 text-2xl sm:text-4xl font-bold leading-[1.12] tracking-tight">
              {title}
            </h4>
            <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-white/80">
              {desc}
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-white/90">
              {points.map((point) => (
                <li key={point} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#8BB8D9]" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={onScrollToServices}
              className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-white hover:bg-[#EAF2F8] px-5 py-2.5 text-xs font-bold text-[#0B2239] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Jelajahi semua layanan utama
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="hidden md:block md:col-span-5 relative overflow-hidden rounded-2xl bg-white/10">
          <img
            src={photo}
            alt={title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </article>
  );
});
AdvantageCard.displayName = 'AdvantageCard';

export const AdvantagesStack: React.FC<{ onScrollToServices: () => void }> = ({
  onScrollToServices,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [simple] = useState(shouldUseSimpleLayout);

  useEffect(() => {
    if (simple) return;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    let frame = 0;
    let inView = true;
    let decoded = false;
    let lastPos = -1;
    let lastActive = -1;

    // Ukuran dibaca SEKALI (saat mount/resize), bukan setiap frame scroll.
    // Membaca layout di tiap frame memicu reflow paksa dan membuat scroll patah-patah.
    let stickyTop = 0;
    let distance = 1;
    let trackTop = 0;

    const measure = () => {
      stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      distance = Math.max(1, track.offsetHeight - stage.offsetHeight);
      trackTop = track.getBoundingClientRect().top + window.scrollY;
    };

    const update = (force = false) => {
      frame = 0;
      const progress = clamp((stickyTop + window.scrollY - trackTop) / distance);
      const pos = progress * LAST;

      // Tidak ada perubahan berarti -> tidak menyentuh DOM sama sekali
      if (!force && Math.abs(pos - lastPos) < 0.002) return;
      lastPos = pos;

      const active = Math.round(pos);

      for (let i = 0; i < cardRefs.current.length; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        // kartu depan: terangkat ke atas sambil miring ke belakang
        const exit = i === LAST ? 0 : clamp((pos - i - 0.15) / 0.7);

        // Kartu yang sudah keluar layar: sembunyikan penuh, browser tidak perlu menggambarnya
        if (exit >= 1) {
          if (card.style.visibility !== 'hidden') card.style.visibility = 'hidden';
          continue;
        }
        if (card.style.visibility === 'hidden') card.style.visibility = '';

        // kartu belakang: mengintip di bawah kartu depan
        const depth = clamp(i - pos, 0, 3);

        if (exit > 0) {
          card.style.transformOrigin = 'center center';
          card.style.transform = `perspective(1100px) translate3d(0, ${-exit * 100}vh, 0) rotateX(${
            Math.min(exit * 2, 1) * 32
          }deg)`;
        } else {
          card.style.transformOrigin = 'center bottom';
          card.style.transform = `translate3d(0, ${depth * 14}px, 0) scale(${1 - depth * 0.04})`;
        }

        // isi kartu belakang disamarkan supaya teksnya tidak tampak menembus
        const content = card.firstElementChild as HTMLElement | null;
        if (content) {
          const opacity = depth > 0 ? String(clamp(1 - (i - pos) * 1.2)) : '';
          if (content.style.opacity !== opacity) content.style.opacity = opacity;
        }
      }

      // inert hanya diubah saat kartu aktif berganti, bukan tiap frame
      if (active !== lastActive) {
        lastActive = active;
        cardRefs.current.forEach((card, i) => card?.toggleAttribute('inert', i !== active));
      }
    };

    const schedule = () => {
      if (inView && !frame) frame = requestAnimationFrame(() => update());
    };

    // Hanya animasikan saat section terlihat; di luar itu scroll tidak memicu kerja apa pun
    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (!inView) return;
          schedule();
          if (!decoded && window.matchMedia('(min-width: 768px)').matches) {
            decoded = true;
            // Foto didekode lebih awal supaya tidak tersendat saat kartu berganti
            track.querySelectorAll('img').forEach((img) => {
              img.loading = 'eager';
              img.decode().catch(() => {});
            });
          }
        },
        { rootMargin: '600px 0px' }
      );
      io.observe(track);
    }

    // Ukur ulang bila tata letak berubah (resize, gambar di atas selesai dimuat, dsb.)
    let lastWidth = window.innerWidth;
    const remeasure = () => {
      measure();
      update(true);
    };
    const onResize = () => {
      // Di HP, resize juga terjadi saat address bar muncul/hilang; abaikan jika lebar tidak berubah
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      remeasure();
    };
    let ro: ResizeObserver | undefined;
    let resizeTimer = 0;
    if (typeof ResizeObserver !== 'undefined') {
      // Tinggi halaman sering berubah beruntun (gambar dimuat); ukur sekali setelah tenang
      ro = new ResizeObserver(() => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(remeasure, 150);
      });
      ro.observe(document.body);
    }

    measure();
    update(true);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('load', remeasure);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', remeasure);
    };
  }, [simple]);

  return (
    <section className="bg-[#F8FAFC] border-t border-[#E3EDF5]">
      <header className="px-4 pt-16 lg:pt-24 pb-6 text-center text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
        <h3>
          <span className="block text-[#8A9BAD]">Keunggulan kami.</span>
          <span className="block text-[#0B2239]">Rapi, kuat, dan presisi.</span>
        </h3>
      </header>

      {/* Tinggi track menentukan panjang scroll animasi */}
      <div ref={trackRef} style={simple ? undefined : { height: `${ITEMS.length * STEP_VH}vh` }}>
        <div
          ref={stageRef}
          className={
            simple
              ? 'space-y-4 px-4 py-6'
              : 'ajt-stage sticky top-20 flex items-center justify-center overflow-hidden px-4'
          }
        >
          <div
            className={
              simple
                ? 'mx-auto max-w-4xl space-y-4'
                : 'ajt-frame relative w-full max-w-4xl'
            }
          >
            {!simple && <style>{STACK_CSS}</style>}

            {/* Cahaya latar statis dari radial-gradient (pengganti blur-3xl yang sangat berat) */}
            {!simple && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-24 -top-20 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.35),transparent)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -right-24 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(129,140,248,0.3),transparent)]"
                />
              </>
            )}

            {ITEMS.map((item, i) => (
              <AdvantageCard
                key={item.id}
                item={item}
                index={i}
                simple={simple}
                onScrollToServices={onScrollToServices}
                setRef={(el) => {
                  cardRefs.current[i] = el;
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};