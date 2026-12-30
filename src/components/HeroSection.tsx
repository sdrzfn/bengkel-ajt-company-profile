import React from 'react';
import { ArrowRight, MessageCircle, CheckCircle2, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/services';
import { AdvantagesStack } from './AdvantagesStack';

interface HeroSectionProps {
  onOpenCatalog: () => void;
  onScrollToServices: () => void;
}

const HERO_IMAGE = '/foto_kantor.webp';

const HIGHLIGHTS = [
  { value: '30+', label: 'Tahun Pengalaman' },
  { value: 'SNI', label: 'Standar Material' },
  { value: 'Gratis', label: 'Survei & Ukur' },
];

const SERVICE_AREAS = ['Surabaya', 'Sidoarjo', 'Gresik', 'Malang', 'Batu', 'Luar Pulau'];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenCatalog,
  onScrollToServices,
}) => {
  const heroWhatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Halo Agung Jaya Teknik! Saya tertarik konsultasi & estimasi harga pembuatan pagar / kanopi / jasa roll & bubut.'
  )}`;

  return (
    <>
      {/* FULL-BLEED HERO (rendered immediately without FadeIn delay for instant LCP) */}
      <section className="relative isolate overflow-hidden bg-[#0B2239]">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(11,34,57,0.9) 0%, rgba(11,34,57,0.62) 52%, rgba(11,34,57,0.25) 100%), url(${HERO_IMAGE})`,
          }}
          aria-hidden="true"
        />

        {/* Soft steel radial glow (no expensive blur filter) */}
        <div
          className="pointer-events-none absolute -right-24 top-1/4 -z-10 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(74,124,158,0.28),transparent)]"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[540px] lg:min-h-[640px] pt-16 pb-32 lg:pb-40 flex items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs sm:text-[13px] font-medium text-[#E2EEF8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8BB8D9]" aria-hidden="true" />
              Spesialis konstruksi besi, stainless steel &amp; bubut
            </p>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight">
              Konstruksi logam presisi untuk hunian dan industri
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#CBE0F0] leading-relaxed max-w-xl">
              Pagar besi &amp; stainless steel, railing tangga, kanopi spandek &amp; rooftop,
              serta jasa roll pipa, virkan &amp; bubut — dikerjakan langsung oleh tenaga ahli
              berpengalaman.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-[#EAF2F8] text-[#0B2239] text-[15px] font-bold px-7 py-3.5 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Konsultasi &amp; Survei Gratis
              </a>
              <button
                type="button"
                onClick={onOpenCatalog}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 hover:bg-white/10 text-white text-[15px] font-semibold px-7 py-3.5 transition-colors"
              >
                Lihat Katalog
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#CBE0F0]">
              {[
                'Gratis survei & ukur lokasi',
                'Material besi & SS standar SNI',
                'Garansi kerapian las',
              ].map((text) => (
                <li key={text} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8BB8D9]" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 1: CLEAN SCANNABLE PROFILE CARD */}
      <section
        id="profile-section"
        className="relative z-10 -mt-20 lg:-mt-24 pb-12 lg:pb-16 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-[#E3EDF5] shadow-xl shadow-[#0B2239]/10 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left: Identity + concise story */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 shrink-0 items-center justify-center rounded-xl border border-[#E3EDF5] bg-[#F8FAFC] px-3 py-1.5">
                    <img
                      src="/ajt-logo-no-bg.webp"
                      alt={`Logo ${BUSINESS_INFO.name}`}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0B2239] leading-tight">
                      {BUSINESS_INFO.name}
                    </h2>
                    <p className="text-sm font-medium text-[#4A7C9E]">
                      {BUSINESS_INFO.tagline}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#365573] max-w-2xl">
                  Melayani pembuatan pagar, railing, kanopi, serta jasa roll dan bubut selama
                  lebih dari 30 tahun. Didukung tenaga berpengalaman untuk proyek rumah tinggal,
                  perkantoran, apartemen, hingga fasilitas umum.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A7C9E] mr-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Area layanan:
                  </span>
                  {SERVICE_AREAS.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-[#EAF2F8] px-3 py-1 text-xs font-medium text-[#0B2239]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Key trust stats */}
              <div className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-4 lg:pt-2">
                {HIGHLIGHTS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#E3EDF5] bg-[#F8FAFC] p-4 sm:p-5 text-center"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2239]">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] sm:text-xs font-medium text-[#4F6B85] leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
                <p className="col-span-3 text-xs text-[#4F6B85] leading-relaxed lg:text-right pt-1">
                  Pengalaman pemasangan hingga ke Makassar &amp; Pulau Bawean.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: di luar FadeIn supaya efek sticky tidak terganggu */}
      <AdvantagesStack onScrollToServices={onScrollToServices} />
    </>
  );
};