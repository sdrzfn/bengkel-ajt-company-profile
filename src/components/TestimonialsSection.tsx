import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/services';
import { SectionHeading } from './SectionHeading';
import FadeIn from './FadeInAnimation';

export const TestimonialsSection: React.FC = () => {
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS.length;

  if (total === 0) return null;

  const wrap = (i: number) => (i + total) % total;
  const go = (delta: number) => setActive((cur) => wrap(cur + delta));

  const getSignedOffset = (index: number) => {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="testimoni"
      className="py-16 lg:py-24 bg-[#0B2239] scroll-mt-20 overflow-hidden"
    >
      <FadeIn delay={0}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="dark"
            label="Testimoni Pelanggan"
            title="Dipercaya Pemilik Rumah & Kontraktor"
            description="Kerapian sambungan las, presisi bubut, dan ketepatan waktu adalah prioritas kami di setiap proyek."
          />

          <div className="relative py-8">
            {/* Ambient blurry glow di belakang kartu tengah */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#38BDF8]/30 via-[#2A68A0]/40 to-[#F59E0B]/20 blur-3xl transition-all duration-700"
              aria-hidden="true"
            />

            <div className="relative mx-auto flex h-[400px] sm:h-[380px] w-full max-w-6xl items-center justify-center">
              {TESTIMONIALS.map((item, idx) => {
                const offset = getSignedOffset(idx);
                const isCenter = offset === 0;
                const isVisible = Math.abs(offset) <= 1;

                const translateX = offset * 106;
                const scale = isCenter ? 1 : 0.86;
                const opacity = isCenter ? 1 : isVisible ? 0.62 : 0;

                return (
                  <div
                    key={item.id}
                    onClick={() => !isCenter && setActive(idx)}
                    style={{
                      transform: `translate3d(${translateX}%, 0, 0) scale(${scale})`,
                      opacity,
                      perspective: '1200px',
                    }}
                    className={`group/card absolute transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                      isCenter
                        ? 'z-20 w-[92%] sm:w-[68%] md:w-[42%] h-[340px]'
                        : isVisible
                        ? 'z-10 hidden md:block md:w-[30%] h-[300px] cursor-pointer'
                        : 'z-0 pointer-events-none hidden md:block md:w-[30%] h-[300px]'
                    }`}
                  >
                    {/* Inner Flip Wrapper */}
                    <div
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative h-full w-full rounded-3xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:[transform:rotateY(180deg)]"
                    >
                      {/* SISI DEPAN (FRONT) */}
                      <article
                        style={{ backfaceVisibility: 'hidden' }}
                        className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-6 lg:p-8 text-white ${
                          isCenter
                            ? 'border border-[#7DD3FC]/45 bg-gradient-to-br from-[#2A68A0]/95 via-[#184673]/90 to-[#0B2239]/95 backdrop-blur-md shadow-[0_20px_50px_-12px_rgba(14,165,233,0.38)]'
                            : 'border border-white/10 bg-[#0F2942]/70 backdrop-blur-md'
                        }`}
                      >
                        <div className="relative z-10">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7DD3FC]/30 bg-[#0B2239]/60 px-3 py-1 text-xs font-medium text-[#BAE6FD]">
                            {isCenter && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                            )}
                            {item.projectType}
                          </span>

                          <p
                            className={`mt-4 leading-relaxed ${
                              isCenter
                                ? 'text-[15px] sm:text-base text-white/95'
                                : 'text-sm text-white/75 line-clamp-4'
                            }`}
                          >
                            &ldquo;{item.quote}&rdquo;
                          </p>
                        </div>

                        <div className="relative z-10 mt-6 pt-4 border-t border-white/10">
                          <div className="flex items-center gap-1">
                            {Array.from({ length: item.rating }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                              />
                            ))}
                          </div>
                          <div className="mt-2 font-semibold tracking-wide text-white">
                            {item.clientName}
                          </div>
                          <div className="text-xs text-[#BAE6FD]/80">
                            {item.role} • {item.origin}
                          </div>
                        </div>
                      </article>

                      {/* SISI BELAKANG (BACK — Foto + Bintang, Nama, Jabatan & Asal saja) */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0 h-full w-full overflow-hidden rounded-3xl border border-[#7DD3FC]/50 bg-[#0B2239] shadow-[0_20px_50px_-12px_rgba(56,189,248,0.45)]"
                      >
                        <img
                          src={item.photo}
                          alt={`${item.clientName} - ${item.role}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/card:scale-105"
                        />

                        {/* Gradient overlay agar identitas mudah dibaca */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#071728] via-[#0B2239]/55 to-transparent"
                        />

                        {/* Informasi di sisi belakang: Bintang, Nama, Jabatan, Asal (tanpa quote) */}
                        <div className="relative z-10 flex h-full flex-col justify-end p-6 lg:p-8 text-white">
                          <div className="flex items-center gap-1 mb-2">
                            {Array.from({ length: item.rating }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                              />
                            ))}
                          </div>
                          <div className="text-lg font-bold tracking-wide text-white">
                            {item.clientName}
                          </div>
                          <div className="text-sm font-medium text-[#BAE6FD]">
                            {item.role}
                          </div>
                          <div className="text-xs text-[#93C5FD]/85 mt-0.5">
                            {item.origin}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {total > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Testimoni sebelumnya"
                className="w-10 h-10 rounded-full border border-white/25 text-white hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`Lihat testimoni ${idx + 1}`}
                    aria-current={idx === active}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === active
                        ? 'w-6 bg-white'
                        : 'w-2 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Testimoni berikutnya"
                className="w-10 h-10 rounded-full border border-white/25 text-white hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </FadeIn>
    </section>
  );
};