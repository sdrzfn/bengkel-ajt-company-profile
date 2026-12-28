import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/services';
import { SectionHeading } from './SectionHeading';
import FadeIn from './FadeInAnimation';

export const TestimonialsSection: React.FC = () => {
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
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.06] hover:bg-white/[0.09] hover:border-[#8BB8D9]/40 p-6 lg:p-7 text-white transition-colors duration-300"
              >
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
                    className="h-12 w-12 shrink-0 rounded-full object-cover object-top ring-2 ring-[#8BB8D9]/35"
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
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};