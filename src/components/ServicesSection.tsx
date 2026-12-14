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
const SLIDE_MS = 900; // lama animasi kartu -> background
const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)';

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;600&display=swap');
.svc-display { font-family: Oswald, 'Arial Narrow', sans-serif; }
.svc-stage { --cw: 150px; --ch: 210px; --gap: 14px; }
@media (min-width: 1024px) { .svc-stage { --cw: 200px; --ch: 300px; --gap: 24px; } }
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
    if (playing) video.play().catch(() => {});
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
  return <img src={item.mediaSrc} alt="" draggable={false} className="h-full w-full object-cover" />;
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
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 }
    );
    if (stageRef.current) observer.observe(stageRef.current);
    return () => {
      query.removeEventListener('change', update);
      observer.disconnect();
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

  useLayoutEffect(() => {
    const el = movingRef.current;
    if (!rect || !el) return;
    const small = {
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      borderRadius: '14px',
    };
    const full = { left: '0px', top: '0px', width: '100%', height: '100%', borderRadius: '0px' };
    const animation = el.animate(dir > 0 ? [small, full] : [full, small], {
      duration: SLIDE_MS,
      easing: EASE,
      fill: 'both',
    });
    animation.onfinish = () => {
      busy.current = false;
      setView((v) => ({ ...v, rect: null }));
    };
    return () => animation.cancel();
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

  const isCurrentSelected = selectedServices.includes(currentItem.name);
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
          <span className="text-sm text-white/85 sm:text-base">
            {item.groupTitle}
            {item.tag && (
              <span className="ml-3 rounded-full bg-[#38BDF8] px-2.5 py-0.5 text-[11px] font-bold text-[#05101C]">
                {item.tag}
              </span>
            )}
          </span>
        ))}
        <h3 className="svc-display my-2 text-4xl font-semibold uppercase leading-[1.08] text-white sm:text-5xl xl:text-7xl">
          {line(delay + 80, item.name)}
        </h3>
        {line(delay + 160, <span className="text-sm font-semibold text-[#BAE6FD]">{item.material}</span>)}
        {line(delay + 220, (
          <span className="mt-2 line-clamp-3 max-w-md text-sm leading-relaxed text-white/80">
            {item.description}
          </span>
        ))}
        {line(delay + 300, (
          <span className="flex flex-wrap items-center gap-3 pt-5">
            <button
              type="button"
              tabIndex={outgoing ? -1 : 0}
              onClick={() => handleConsultWA(item.name)}
              className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-3 text-sm font-bold text-[#05101C] transition-colors hover:bg-[#7DD3FC]"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi Layanan Ini
            </button>
            <button
              type="button"
              tabIndex={outgoing ? -1 : 0}
              aria-pressed={selected}
              onClick={() => toggleSelect(item.name)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition-colors ${
                selected ? 'border-[#38BDF8] bg-[#38BDF8]/25' : 'border-white/45 hover:bg-white/10'
              }`}
            >
              <Check className="h-4 w-4" />
              {selected ? 'Masuk Daftar Tanya' : 'Tambah ke Daftar'}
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
          className="svc-stage relative isolate flex min-h-[760px] w-full flex-col overflow-hidden lg:h-[100svh] lg:min-h-[680px]"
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
                className={`absolute left-0 top-0 h-full w-full overflow-hidden ${
                  moving ? '-z-20 shadow-2xl' : '-z-30'
                }`}
              >
                <Media item={item} playing={inView && !reduced} />
              </div>
            );
          })}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#05101C]/85 via-[#05101C]/35 to-transparent" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05101C]/70 via-transparent to-[#05101C]/50" />

          {/* Garis waktu autoplay di atas */}
          {autoplay && (
            <div
              key={seq}
              aria-hidden="true"
              onAnimationEnd={() => go(1)}
              className="svc-timer absolute inset-x-0 top-0 h-1 bg-[#38BDF8]"
              style={{ animationPlayState: running ? 'running' : 'paused' }}
            />
          )}

          <header className="px-5 pt-8 sm:px-10 lg:px-16">
            {/* <p className="text-sm text-[#BAE6FD]">Layanan Kami</p> */}
            <h2 className="text-lg font-bold sm:text-xl">Layanan Kami</h2>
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
                      className={`group absolute left-0 top-0 h-[var(--ch)] w-[var(--cw)] overflow-hidden rounded-[14px] text-left shadow-[0_24px_40px_-8px_rgba(0,0,0,0.6)] ${
                        hidden ? 'pointer-events-none' : ''
                      }`}
                    >
                      <span className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                        <Media item={item} />
                      </span>
                      <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#05101C]/90 via-[#05101C]/20 to-transparent p-4">
                        <span aria-hidden="true" className="mb-2 h-0.5 w-4 bg-white/80" />
                        <span className="line-clamp-1 text-[11px] text-white/75">{item.material}</span>
                        <span className="svc-display line-clamp-2 text-base font-semibold uppercase leading-tight lg:text-xl">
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
            <div aria-hidden="true" className="mx-2 h-0.5 flex-1 bg-white/25">
              <div
                className="h-full bg-[#38BDF8] transition-[width] duration-700"
                style={{ width: `${((active + 1) / total) * 100}%` }}
              />
            </div>
            <div className="svc-display text-4xl font-semibold tabular-nums sm:text-6xl" aria-label={`Layanan ${active + 1} dari ${total}`}>
              {String(active + 1).padStart(2, '0')}
            </div>
          </div>
        </div>

          {/* Quick Selection Bar jika user mencentang beberapa layanan sekaligus */}
          {selectedServices.length > 0 && (
            <div className="flex flex-col items-start justify-between gap-4 bg-[#0F2942] px-5 py-4 sm:flex-row sm:items-center sm:px-10 lg:px-16">
              <div className="text-sm text-[#BAE6FD]">
                <span className="font-bold text-white">
                  {selectedServices.length} layanan
                </span>{' '}
                dipilih untuk dikonsultasikan:{' '}
                <span className="text-white/80">
                  {selectedServices.join(', ')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleConsultWA()}
                className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] hover:bg-[#7DD3FC] px-4 py-2.5 text-sm font-bold text-[#05101C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Kirim Daftar ke WhatsApp
              </button>
            </div>
          )}
      </section>
    </FadeIn>
  );
};