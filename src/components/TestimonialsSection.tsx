import React, { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/services';
import { SectionHeading } from './SectionHeading';
import FadeIn from './FadeInAnimation';

// Circle starts on the avatar (bottom-left: card padding + half of 48px)
const BUBBLE_CLOSED =
  'opacity-0 [clip-path:circle(24px_at_48px_calc(100%_-_48px))] lg:[clip-path:circle(24px_at_52px_calc(100%_-_52px))]';
const BUBBLE_OPEN =
  'opacity-100 [clip-path:circle(150%_at_48px_calc(100%_-_48px))] lg:[clip-path:circle(150%_at_52px_calc(100%_-_52px))]';

export const TestimonialsSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string | number | null>(null);
  const pointerType = useRef('mouse');

  // Tapping anywhere outside a card closes the open one
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!(e.target as Element).closest('[data-testimonial-card]')) setActiveId(null);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  if (TESTIMONIALS.length === 0) return null;

  return (
    <section
      id="testimoni"
      className="relative overflow-hidden py-16 lg:py-24 bg-[#0B2239] scroll-mt-20"
    >
      {/* Subtle ambient glow using radial gradient instead of heavy blur-3xl */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[32rem] w-[48rem] rounded-full bg-[radial-gradient(closest-side,rgba(74,124,158,0.22),transparent)]"
      />

      <FadeIn delay={0}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="dark"
            label="Testimoni Pelanggan"
            title="Dipercaya Pemilik Rumah & Kontraktor"
            description="Kerapian sambungan las, presisi bubut, dan ketepatan waktu adalah prioritas kami di setiap proyek."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {TESTIMONIALS.map((item) => {
              const isActive = activeId === item.id;

              return (
                <article
                  key={item.id}
                  data-testimonial-card
                  tabIndex={0}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setActiveId(item.id);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === 'mouse') setActiveId(null);
                  }}
                  onPointerDown={(e) => {
                    pointerType.current = e.pointerType;
                  }}
                  onClick={() => {
                    // Touch/pen: tap to open, tap again to close
                    if (pointerType.current !== 'mouse') setActiveId(isActive ? null : item.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(isActive ? null : item.id);
                    }
                  }}
                  onBlur={() => setActiveId((id) => (id === item.id ? null : id))}
                  className="relative isolate overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8BB8D9] flex flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.06] hover:bg-white/[0.09] hover:border-[#8BB8D9]/40 p-6 lg:p-7 text-white transition-colors duration-300"
                >
                  {/* Photo that grows from the avatar bubble into the card background */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 -z-10 bg-[#0B2239] [transition:clip-path_700ms_cubic-bezier(0.65,0,0.35,1),opacity_250ms_ease] motion-reduce:[transition:none] ${isActive ? BUBBLE_OPEN : BUBBLE_CLOSED
                      }`}
                  >
                    <img
                      src={item.photo}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                    {/* Dark overlay keeps the text readable */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2239] via-[#0B2239]/75 to-[#0B2239]/35" />
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-0.5" aria-label={`Rating ${item.rating} dari 5`}>
                        {Array.from({ length: item.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                          />
                        ))}
                      </div>
                      <span className="rounded-full bg-[#4A7C9E]/25 px-2.5 py-0.5 text-[11px] font-medium text-[#CBE0F0] line-clamp-1 max-w-[60%]">
                        {item.projectType}
                      </span>
                    </div>

                    <p className="mt-5 text-[15px] leading-relaxed text-white/90">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3.5">
                    <img
                      src={item.photo}
                      alt={`${item.clientName} - ${item.role}`}
                      loading="lazy"
                      decoding="async"
                      className={`h-12 w-12 shrink-0 rounded-full object-cover object-top ring-2 ring-[#8BB8D9]/35 transition-opacity duration-300 ${isActive ? 'opacity-0' : 'opacity-100'
                        }`}
                    />
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-white truncate">
                        {item.clientName}
                      </div>
                      <div className="text-xs text-[#9BBED9] truncate">
                        {item.role} &bull; {item.origin}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};