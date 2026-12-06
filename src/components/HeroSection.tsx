import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Award,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/services';
import FadeIn from './FadeInAnimation';

interface HeroSectionProps {
  onOpenCatalog: () => void;
  onScrollToServices: () => void;
}

/**
 * Put a real workshop photo at this path (public/images/hero-workshop.jpg).
 * If the file is missing, the dark steel gradient below is shown instead.
 */
const HERO_IMAGE = '/foto_kantor.jpeg';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenCatalog,
  onScrollToServices,
}) => {
  const heroWhatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Halo Agung Jaya Teknik! Saya tertarik konsultasi & estimasi harga pembuatan pagar / kanopi / jasa roll & bubut.'
  )}`;

  return (
    <>
      {/* FULL-BLEED HERO */}
      <FadeIn delay={0}>
        <section className="relative isolate overflow-hidden bg-[#0B2239]">
          <div
            className="absolute inset-0 -z-10 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(11,34,57,0.88) 0%, rgba(11,34,57,0.58) 50%, rgba(11,34,57,0.22) 100%), url(${HERO_IMAGE})`,
            }}
            aria-hidden="true"
          />

          {/* Soft steel glow */}
          <div
            className="absolute -right-24 top-1/4 -z-10 h-96 w-96 rounded-full bg-[#4A7C9E]/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[540px] lg:min-h-[640px] pt-16 pb-32 lg:pb-40 flex items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 rounded-sm border border-slate-400/30 bg-gradient-to-b from-white/15 to-white/5 px-3 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300/60 shadow-inner" />

                <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#E2EEF8]">
                  Spesialis konstruksi besi, stainless steel &amp; bubut
                </p>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300/60 shadow-inner" />
              </div>

              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight">
                Konstruksi logam presisi untuk hunian dan industri
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#CBE0F0] leading-relaxed max-w-xl">
                Pagar besi &amp; stainless steel, railing tangga, kanopi spandek &amp; rooftop,
                serta jasa roll pipa, virkan &amp; bubut, dikerjakan langsung oleh tenaga ahli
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

        {/* SECTION 1: PROFILE CARD */}
        <section
          id="profile-section"
          className="relative z-10 -mt-20 lg:-mt-24 pb-12 lg:pb-16 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl border border-[#E3EDF5] shadow-xl shadow-[#0B2239]/10 p-6 sm:p-8 lg:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-14 max-w-[180px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#0B2239]/15 bg-white px-3 py-2 shadow-sm">
                  <img
                    src="/ajt-logo-no-bg.png"
                    alt={`Logo ${BUSINESS_INFO.name}`}
                    className="h-full w-auto object-contain"
                  />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[#0B2239] leading-tight">
                    {BUSINESS_INFO.name}
                  </h2>
                  <p className="text-sm font-medium text-[#4A7C9E]">
                    {BUSINESS_INFO.tagline}
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#365573]">
                <p>
                  Selamat datang di Bengkel Agung Jaya Teknik, solusi terbaik untuk pagar
                  rumah impian Anda
                </p>
                <p>
                  Agung Jaya Teknik adalah bengkel las dan bubut terpercaya yang telah
                  melayani pelanggan selama lebih dari 30 tahun. Pengalaman panjang
                  tersebut tercermin dari banyaknya proyek yang telah kami selesaikan
                  dan tingginya tingkat kepuasan pelanggan kami.
                </p>
                <p>
                  Didukung tenaga kerja yang berpengalaman di bidangnya, kami menangani
                  beragam konstruksi besi untuk kebutuhan rumah tinggal, perkantoran,
                  apartemen, dan fasilitas umum. Kami berkomitmen menghadirkan produk
                  dan layanan berkualitas tinggi di setiap proyek.
                </p>
                <p>
                  Kami melayani pemesanan di wilayah Surabaya, Gresik, Sidoarjo, Malang,
                  Batu, serta berbagai daerah lain di Indonesia. Kami juga pernah
                  menangani proyek pemasangan hingga ke Makassar dan Pulau Bawean.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: KEUNGGULAN + CTA JELAJAHI */}
        <section className="py-12 lg:py-16 bg-[#F8FAFC] border-t border-[#E3EDF5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header Text */}
            <div className="max-w-2xl mx-auto text-center mb-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4A7C9E]">
                Keunggulan Kami
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B2239] tracking-tight">
                Standar pengerjaan rapi, kuat, dan presisi
              </h3>
            </div>

            {/* 3 Card dalam 1 Container */}
            <div className="rounded-3xl bg-white border border-[#E3EDF5] shadow-md shadow-[#0B2239]/5 overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E3EDF5]">
                {[
                  { icon: Award, title: 'Desain custom', sub: 'Minimalis hingga klasik' },
                  { icon: Ruler, title: 'Roll & bubut', sub: 'Presisi dan simetris' },
                  { icon: ShieldCheck, title: 'Tahan lama', sub: 'Finishing anti-karat' },
                ].map(({ icon: Icon, title, sub }) => (
                  <div key={title} className="p-6 sm:p-8 transition-colors hover:bg-[#F4F8FB]">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F4F8FB] border border-[#E3EDF5] text-[#0B2239]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="mt-4 text-base font-bold text-[#0B2239]">{title}</div>
                    <div className="mt-1 text-sm text-[#4F6B85]">{sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tombol Jelajahi di bawah 3 card */}
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={onScrollToServices}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B2239] hover:bg-[#163859] text-white text-sm font-semibold px-6 py-3 shadow-sm transition-colors"
              >
                Jelajahi 3 layanan utama
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

          </div>
        </section>
      </FadeIn>
    </>
  );
};
