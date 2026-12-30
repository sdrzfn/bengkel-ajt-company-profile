import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  MessageCircle,
  Pause,
  Play,
} from 'lucide-react';
import { MAIN_SERVICES, BUSINESS_INFO } from '../data/services';
import { SubServiceItem } from '../types';
import FadeIn from './FadeInAnimation';

interface ServiceSlideItem extends SubServiceItem {
  groupTitle: string;
  groupNumber: string;
}

const ALL_SERVICE_ITEMS: ServiceSlideItem[] = MAIN_SERVICES.flatMap((group) =>
  group.subServices.map((sub) => ({
    ...sub,
    groupTitle: group.title,
    groupNumber: group.number,
  }))
);

const AUTOPLAY_MS = 7000; // lama tiap slide
const SLIDE_MS = 900; // lama animasi kartu ke background
const CURVE = [0.6, 0, 0.2, 1] as const;
const EASE = `cubic-bezier(${CURVE.join(',')})`;

/** Nilai kurva cubic-bezier pada waktu t (0..1), untuk menyusun keyframe transform. */
const ease = (t: number) => {
  const [x1, y1, x2, y2] = CURVE;
  const at = (u: number, a: number, b: number) =>
    3 * a * u * (1 - u) ** 2 + 3 * b * u ** 2 * (1 - u) + u ** 3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (at(mid, x1, x2) < t) lo = mid;
    else hi = mid;
  }
  return at(lo, y1, y2);
};

const CSS = `
.svc-stage { --cw: 148px; --ch: 204px; --gap: 14px; }
@media (min-width: 1024px) { .svc-stage { --cw: 196px; --ch: 276px; --gap: 20px; } }
.svc-line { display: block; overflow: hidden; }
.svc-line > * { animation: svc-up .7s cubic-bezier(.22,1,.36,1) both; }
.svc-out { animation: svc-out .35s ease both; }
.svc-timer { transform-origin: left; animation: svc-timer ${AUTOPLAY_MS}ms linear both; }
@keyframes svc-up { from { transform: translateY(105%); opacity: 0; } }
@keyframes svc-out { to { opacity: 0; transform: translateY(-16px); } }
@keyframes svc-timer { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@media (prefers-reduced-motion: reduce) { .svc-line > *, .svc-out { animation: none; } .svc-out { opacity: 0; } }
`;

type Rect = { left: number; top: number; width: number; height: number };

const Media: React.FC<{ item: ServiceSlideItem; playing?: boolean }> = ({ item, playing }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.play().catch(() => { });
    else video.pause();
  }, [playing]);

  if (!item.mediaSrc) {
    return <div className="h-full w-full bg-gradient-to-br from-[#1D4E7A] to-[#061320]" />;
  }
  if (item.mediaType === 'video') {
    return (
      <video
        ref={videoRef}
        src={item.mediaSrc}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />
    );
  }
  return <img src={item.mediaSrc} alt="" draggable={false} loading="lazy" decoding="async" className="h-full w-full object-cover" />;
};

export const ServicesSection: React.FC = () => {
  const total = ALL_SERVICE_ITEMS.length;
  const wrap = (i: number) => (i + total) % total;

  const [view, setView] = useState({
    active: 0,
    prev: 0,
    dir: 1,
    rect: null as Rect | null, // posisi kartu asal / tujuan animasi
    seq: 0,
  });
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false); // kursor / fokus keyboard di teks
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [near, setNear] = useState(false); // media baru dimuat saat section mendekati layar

  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const movingRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const busy = useRef(false);
  const swipeX = useRef<number | null>(null);

  const { active, prev, dir, rect, seq } = view;
  const currentItem = ALL_SERVICE_ITEMS[active];

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    // Jeda 250ms: saat pengguna hanya scroll melewati section, video tidak sempat diputar
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (entry.isIntersecting) timer = window.setTimeout(() => setInView(true), 250);
        else setInView(false);
      },
      { threshold: 0.4 }
    );
    if (stageRef.current) observer.observe(stageRef.current);
    const preload = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        preload.disconnect();
      },
      { rootMargin: '400px 0px' }
    );
    if (stageRef.current) preload.observe(stageRef.current);
    return () => {
      query.removeEventListener('change', update);
      window.clearTimeout(timer);
      observer.disconnect();
      preload.disconnect();
    };
  }, []);

  const goTo = (next: number, direction: 1 | -1) => {
    if (busy.current || next === active) return;
    let from: Rect | null = null;
    const stage = stageRef.current?.getBoundingClientRect();
    const card = cardRefs.current[next];
    const track = trackRef.current?.getBoundingClientRect();
    if (!reduced && stage && card && track) {
      // Maju: kartu yang dipilih membesar. Mundur: background mengecil ke slot pertama.
      const box = direction > 0 ? card.getBoundingClientRect() : track;
      from = {
        left: box.left - stage.left,
        top: box.top - stage.top,
        width: card.offsetWidth,
        height: card.offsetHeight,
      };
      busy.current = true;
    }
    setView({ active: next, prev: active, dir: direction, rect: from, seq: seq + 1 });
  };
  const go = (delta: 1 | -1) => goTo(wrap(active + delta), delta);

  // Hanya transform yang dianimasikan (dikerjakan GPU, tanpa hitung ulang layout tiap frame).
  // Bingkai diskalakan dari ukuran kartu, isinya diskalakan balik agar gambar tidak gepeng.
  useLayoutEffect(() => {
    const el = movingRef.current;
    const inner = el?.firstElementChild as HTMLElement | null;
    const stage = stageRef.current;
    if (!rect || !el || !inner || !stage) return;

    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const outerFrames: Keyframe[] = [];
    const innerFrames: Keyframe[] = [];
    const STEPS = 40;

    for (let i = 0; i <= STEPS; i++) {
      const p = ease(i / STEPS);
      const k = dir > 0 ? p : 1 - p; // 0 = seukuran kartu, 1 = penuh
      const sx = rect.width / W + (1 - rect.width / W) * k;
      const sy = rect.height / H + (1 - rect.height / H) * k;
      const x = (rect.left + rect.width / 2 - W / 2) * (1 - k);
      const y = (rect.top + rect.height / 2 - H / 2) * (1 - k);
      const cover = Math.max(sx, sy);
      outerFrames.push({ transform: `translate3d(${x}px, ${y}px, 0) scale(${sx}, ${sy})` });
      innerFrames.push({ transform: `scale(${cover / sx}, ${cover / sy})` });
    }

    const timing: KeyframeAnimationOptions = { duration: SLIDE_MS, easing: 'linear', fill: 'both' };
    const outer = el.animate(outerFrames, timing);
    const counter = inner.animate(innerFrames, timing);
    outer.onfinish = () => {
      busy.current = false;
      setView((v) => ({ ...v, rect: null }));
    };
    return () => {
      outer.cancel();
      counter.cancel();
    };
  }, [seq]);

  const toggleSelect = (name: string) => {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleConsultWA = (itemName?: string) => {
    const itemsToSend =
      selectedServices.length > 0
        ? selectedServices
        : itemName
          ? [itemName]
          : [currentItem.name];

    const listText = itemsToSend.map((s, i) => `${i + 1}. ${s}`).join('\n');
    const message = `Halo *Agung Jaya Teknik*, saya ingin konsultasi & tanya estimasi layanan:\n\n${listText}\n\nMohon informasi lebih lanjut, terima kasih.`;

    window.open(
      `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
        message
      )}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const autoplay = !reduced && !paused;
  const running = autoplay && inView && !holding && !rect;

  // Layer background: satu saat diam, dua saat transisi
  const underIndex = rect && dir > 0 ? prev : active;
  const movingIndex = rect ? (dir > 0 ? active : prev) : null;
  const layers = movingIndex === null ? [underIndex] : [underIndex, movingIndex];

  const textBlock = (item: ServiceSlideItem, outgoing: boolean) => {
    const line = (delay: number, node: React.ReactNode) => (
      <span className="svc-line">
        <span className="block" style={{ animationDelay: outgoing ? '0ms' : `${delay}ms` }}>
          {node}
        </span>
      </span>
    );
    const delay = seq === 0 ? 0 : SLIDE_MS * 0.55;
    const selected = selectedServices.includes(item.name);
    return (
      <div
        key={`${item.id}-${outgoing ? 'out' : 'in'}`}
        className={`col-start-1 row-start-1 ${outgoing ? 'svc-out pointer-events-none invisible lg:visible' : ''}`}
        aria-hidden={outgoing || undefined}
      >
        {/* <span aria-hidden="true" className="mb-3 block h-1 w-8 rounded-full bg-[#38BDF8]" /> */}
        {line(delay, (
          <span className="inline-flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium text-[#CBE0F0]">
            <span>{item.groupTitle}</span>
            {item.tag && (
              <span className="rounded-full bg-[#8BB8D9]/20 border border-[#8BB8D9]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#E2EEF8]">
                {item.tag}
              </span>
            )}
          </span>
        ))}
        <h3 className="my-2.5 text-3xl font-bold tracking-tight leading-[1.1] text-white sm:text-4xl xl:text-5xl">
          {line(delay + 80, item.name)}
        </h3>
        {line(delay + 160, <span className="text-sm font-medium text-[#8BB8D9]">{item.material}</span>)}
        {line(delay + 220, (
          <span className="mt-2.5 line-clamp-3 max-w-md text-sm leading-relaxed text-white/80">
            {item.description}
          </span>
        ))}
        {line(delay + 300, (
          <span className="flex flex-wrap items-center gap-3 pt-6">
            <button
              type="button"
              tabIndex={outgoing ? -1 : 0}
              onClick={() => handleConsultWA(item.name)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0B2239] transition-colors hover:bg-[#EAF2F8]"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi Layanan
            </button>
            <button
              type="button"
              tabIndex={outgoing ? -1 : 0}
              aria-pressed={selected}
              onClick={() => toggleSelect(item.name)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition-colors ${selected
                  ? 'border-[#8BB8D9] bg-[#4A7C9E]/35 text-white'
                  : 'border-white/35 text-white hover:bg-white/10'
                }`}
            >
              <Check className="h-4 w-4" />
              {selected ? 'Ditambahkan' : 'Tambah ke Daftar'}
            </button>
          </span>
        ))}
      </div>
    );
  };

  const roundButton =
    'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/15';

  return (
    <FadeIn delay={150}>
      <section id="layanan" className="scroll-mt-20 overflow-hidden bg-[#0B2239] text-white">
        <style>{CSS}</style>

        {/* Stage full-bleed tanpa bingkai */}
        <div
          ref={stageRef}
          className="svc-stage [contain:layout_paint] relative isolate flex min-h-[760px] w-full flex-col overflow-hidden lg:h-[100svh] lg:min-h-[680px]"
          onTouchStart={(e) => (swipeX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (swipeX.current === null) return;
            const dx = e.changedTouches[0].clientX - swipeX.current;
            swipeX.current = null;
            if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
          }}
        >
          {layers.map((idx) => {
            const item = ALL_SERVICE_ITEMS[idx];
            const moving = idx === movingIndex;
            return (
              <div
                key={item.id}
                ref={moving ? movingRef : undefined}
                aria-hidden="true"
                className={`absolute left-0 top-0 h-full w-full overflow-hidden ${moving ? '-z-20 shadow-2xl' : '-z-30'
                  }`}
              >
                <div className="h-full w-full">
                  {/* Video baru diputar setelah transisi selesai */}
                  {near && <Media item={item} playing={inView && !reduced && !rect} />}
                </div>
              </div>
            );
          })}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#05101C]/85 via-[#05101C]/35 to-transparent" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05101C]/70 via-transparent to-[#05101C]/50" />

          {/* Garis waktu autoplay tipis di atas */}
          {autoplay && (
            <div
              key={seq}
              aria-hidden="true"
              onAnimationEnd={() => go(1)}
              className="svc-timer absolute inset-x-0 top-0 h-0.5 bg-[#8BB8D9]"
              style={{ animationPlayState: running ? 'running' : 'paused' }}
            />
          )}

          <header className="px-5 pt-8 sm:px-10 lg:px-16">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8BB8D9]">
              Layanan Kami
            </p>
          </header>

          <div className="flex flex-1 flex-col justify-end gap-4 lg:grid lg:grid-cols-12 lg:items-center lg:gap-0">
            <div
              className="grid px-5 pt-6 sm:px-10 lg:col-span-5 lg:pl-16 lg:pr-4 lg:pt-0"
              onPointerEnter={(e) => e.pointerType === 'mouse' && setHolding(true)}
              onPointerLeave={() => setHolding(false)}
              onFocus={(e) => e.target.matches(':focus-visible') && setHolding(true)}
              onBlur={() => setHolding(false)}
            >
              {rect && textBlock(ALL_SERVICE_ITEMS[prev], true)}
              {textBlock(currentItem, false)}
            </div>

            {/* Antrean kartu di foreground, keluar sampai tepi kanan */}
            <div className="min-w-0 overflow-hidden py-6 pl-5 sm:pl-10 lg:col-span-7 lg:self-end lg:py-10 lg:pl-6">
              <div ref={trackRef} className="relative h-[var(--ch)]">
                {ALL_SERVICE_ITEMS.map((item, idx) => {
                  const pos = wrap(idx - active - 1);
                  const oldPos = wrap(idx - prev - 1);
                  const jumps = dir > 0 ? pos > oldPos : pos < oldPos; // pindah ujung: jangan meluncur
                  const hidden = idx === active || (rect !== null && dir < 0 && pos === 0);
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => goTo(idx, 1)}
                      tabIndex={hidden || pos > 4 ? -1 : 0}
                      aria-label={`Lihat layanan ${item.name}`}
                      style={{
                        transform: `translateX(calc(${pos} * (var(--cw) + var(--gap))))`,
                        opacity: hidden ? 0 : 1,
                        transition: hidden || jumps || reduced ? 'none' : `transform ${SLIDE_MS}ms ${EASE}`,
                      }}
                      className={`group absolute left-0 top-0 h-[var(--ch)] w-[var(--cw)] overflow-hidden rounded-[14px] text-left shadow-[0_24px_40px_-8px_rgba(0,0,0,0.6)] ${hidden ? 'pointer-events-none' : ''
                        }`}
                    >
                      <span className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                        {/* Hanya kartu yang bisa terlihat yang memuat media */}
                        {near && (pos <= 6 || idx === active || idx === prev) && <Media item={item} />}
                      </span>
                      <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#05101C]/90 via-[#05101C]/20 to-transparent p-4">
                        <span className="text-[11px] font-medium tabular-nums text-[#8BB8D9]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug text-white lg:text-base">
                          {item.name}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Kontrol bawah: panah, garis progres, nomor besar */}
          <div className="flex items-center gap-3 px-5 pb-8 sm:px-10 lg:pl-[calc(41.666%+1.5rem)] lg:pr-16">
            <button type="button" onClick={() => go(-1)} aria-label="Layanan sebelumnya" className={roundButton}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Layanan berikutnya" className={roundButton}>
              <ChevronRight className="h-5 w-5" />
            </button>
            {!reduced && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Putar otomatis' : 'Jeda putar otomatis'}
                className="flex h-11 w-9 shrink-0 items-center justify-center text-white/70 hover:text-white"
              >
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}
            <div aria-hidden="true" className="mx-2 h-0.5 flex-1 bg-white/20">
              <div
                className="h-full origin-left bg-[#8BB8D9] transition-transform duration-500"
                style={{ transform: `scaleX(${(active + 1) / total})` }}
              />
            </div>
            <div className="text-2xl font-bold tabular-nums text-white/90 sm:text-3xl" aria-label={`Layanan ${active + 1} dari ${total}`}>
              {String(active + 1).padStart(2, '0')}
              <span className="text-sm font-medium text-white/45"> / {String(total).padStart(2, '0')}</span>
            </div>
          </div>
        </div>

        {/* Quick Selection Bar jika user mencentang beberapa layanan sekaligus */}
        {selectedServices.length > 0 && (
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 bg-[#133353] px-5 py-4 sm:flex-row sm:items-center sm:px-10 lg:px-16">
            <div className="text-sm text-[#CBE0F0]">
              <span className="font-bold text-white">
                {selectedServices.length} layanan
              </span>{' '}
              dipilih:{' '}
              <span className="text-white/85">
                {selectedServices.join(', ')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleConsultWA()}
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#EAF2F8] px-5 py-2.5 text-sm font-bold text-[#0B2239] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Kirim ke WhatsApp
            </button>
          </div>
        )}
      </section>
    </FadeIn>
  );
};