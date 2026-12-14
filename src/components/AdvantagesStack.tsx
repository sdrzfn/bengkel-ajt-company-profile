import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Award, Ruler, ShieldCheck, ClipboardCheck, BadgeCheck } from 'lucide-react';

/**
 * Foto opsional: taruh di public/images/keunggulan/ dengan nama <id>-1.jpg s/d <id>-3.jpg
 * (contoh: desain-1.jpg). Selama foto belum ada, kotak berisi ikon yang tampil.
 */
const ITEMS = [
  {
    id: 'desain',
    icon: Award,
    color: '#0B2545',
    title: 'Desain custom sesuai rumah Anda',
    desc: 'Model pagar, railing, dan kanopi bisa dibuat mengikuti selera serta ukuran lokasi, dari minimalis hingga klasik.',
    points: ['Minimalis, modern, klasik', 'Ukuran mengikuti lokasi'],
  },
  {
    id: 'bubut',
    icon: Ruler,
    color: '#13407A',
    title: 'Roll & bubut yang presisi',
    desc: 'Jasa roll pipa, virkan, dan bubut untuk hasil lengkung serta komponen yang simetris.',
    points: ['Roll pipa & virkan', 'Bubut komponen logam'],
  },
  {
    id: 'tahan-lama',
    icon: ShieldCheck,
    color: '#1A5FA8',
    title: 'Kuat dan tahan lama',
    desc: 'Material besi dan stainless steel berstandar SNI dengan finishing anti-karat.',
    points: ['Material standar SNI', 'Finishing anti-karat'],
  },
  {
    id: 'survei',
    icon: ClipboardCheck,
    color: '#1F6587',
    title: 'Gratis survei & ukur lokasi',
    desc: 'Kami datang mengukur lebih dulu, sehingga desain dan estimasi harga sesuai kondisi di lapangan.',
    points: ['Konsultasi tanpa biaya', 'Estimasi sesuai ukuran'],
  },
  {
    id: 'garansi',
    icon: BadgeCheck,
    color: '#3B4C8C',
    title: 'Garansi kerapian las',
    desc: 'Dikerjakan tenaga berpengalaman dari bengkel yang sudah melayani pelanggan lebih dari 30 tahun.',
    points: ['Sambungan las rapi', 'Pengalaman 30+ tahun'],
  },
];

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

export const AdvantagesStack: React.FC<{ onScrollToServices: () => void }> = ({
  onScrollToServices,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (reduced) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      const distance = track.offsetHeight - stage.offsetHeight;
      const progress = clamp((stickyTop - track.getBoundingClientRect().top) / distance);
      const pos = progress * (ITEMS.length - 1);
      const active = Math.round(pos);

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        // kartu depan: terangkat ke atas sambil miring ke belakang
        const exit = i === ITEMS.length - 1 ? 0 : clamp((pos - i - 0.15) / 0.7);
        // kartu belakang: mengintip di bawah kartu depan
        const depth = clamp(i - pos, 0, 3);

        card.style.transformOrigin = exit > 0 ? 'center center' : 'center bottom';
        card.style.transform = exit > 0
          ? `perspective(1100px) translate3d(0, ${-exit * 100}vh, 0) rotateX(${Math.min(exit * 2, 1) * 32}deg)`
          : `translate3d(0, ${depth * 14}px, 0) scale(${1 - depth * 0.04})`;
        // isi kartu belakang disamarkan supaya teksnya tidak tembus lewat kaca
        const content = card.firstElementChild as HTMLElement | null;
        if (content) content.style.opacity = String(clamp(1 - (i - pos) * 1.2));
        card.toggleAttribute('inert', i !== active);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  return (
    <section className="bg-[#F8FAFC] border-t border-[#E3EDF5]">
      <header className="px-4 pt-16 lg:pt-24 pb-6 text-center text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
        <h3>
          <span className="block text-[#8A9BAD]">Keunggulan kami.</span>
          <span className="block text-[#0B2239]">Rapi, kuat, dan presisi.</span>
        </h3>
      </header>

      {/* Tinggi track menentukan panjang scroll animasi */}
      <div ref={trackRef} style={reduced ? undefined : { height: `${ITEMS.length * 80}vh` }}>
        <div
          ref={stageRef}
          className={
            reduced
              ? 'space-y-4 px-4 py-6'
              : 'sticky top-20 flex h-[calc(100vh-5rem)] items-center justify-center overflow-hidden px-4'
          }
        >
          <div
            className={
              reduced
                ? 'mx-auto max-w-4xl space-y-4'
                : 'relative w-full max-w-4xl h-[min(34rem,calc(100vh-9rem))]'
            }
          >
            {/* cahaya lembut di belakang kartu agar efek kaca terlihat */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-10 h-64 w-64 rounded-full bg-sky-400/50 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-16 h-72 w-72 rounded-full bg-indigo-400/40 blur-3xl" />

            {ITEMS.map(({ id, icon: Icon, color, title, desc, points }, i) => (
              <article
                key={id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`${
                  reduced ? '' : 'absolute inset-0 will-change-transform'
                } overflow-hidden rounded-2xl border border-white/30 text-white backdrop-blur-xl backdrop-saturate-150 shadow-[0_12px_32px_rgba(11,37,69,0.18),inset_0_1px_0_rgba(255,255,255,0.35)]`}
                style={{
                  backgroundColor: `${color}E0`, // E0 = 88% pekat
                  backgroundImage:
                    'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.08) 100%)',
                  zIndex: ITEMS.length - i,
                }}
              >
                <div className="flex h-full flex-col p-6 sm:p-10">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="max-w-md text-2xl sm:text-4xl font-bold leading-[1.1] tracking-tight">
                    {title}
                  </h4>
                  <span className="text-sm sm:text-lg text-white/60 tabular-nums">(0{i + 1})</span>
                </div>
                <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/80">{desc}</p>

                <button
                  type="button"
                  onClick={onScrollToServices}
                  className="mt-5 inline-flex items-center gap-2 self-start sm:self-end rounded-md bg-white px-4 py-2.5 text-xs font-bold uppercase text-[#0B2239] transition-transform hover:translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Jelajahi 3 layanan utama
                  <ArrowDown className="h-4 w-4" />
                </button>

                <div className="mt-auto flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6 pt-4">
                  <ul className="shrink-0 sm:w-48 space-y-1.5 text-sm font-medium">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="flex gap-3 -mr-6 sm:-mr-10 overflow-hidden [@media(max-height:620px)]:hidden">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="relative flex h-24 w-28 sm:h-36 sm:w-44 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/15"
                      >
                        <Icon className="h-8 w-8 text-white/70" aria-hidden="true" />
                        <img
                          src={`/images/keunggulan/${id}-${n}.jpg`}
                          alt=""
                          loading="lazy"
                          onError={(e) => (e.currentTarget.style.display = 'none')}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};