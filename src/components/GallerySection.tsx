import React from 'react';
import { Shield, Home, Cog, ArrowRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import FadeIn from './FadeInAnimation';

interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  /** Path to a real project photo, e.g. '/images/gallery-pagar.jpg'. Leave empty to show the placeholder tile. */
  image: string;
  icon: React.ReactNode;
}

// TODO: isi `image` dengan foto proyek asli (letakkan di public/images/).
const GALLERY: GalleryItem[] = [
  {
    id: 'pagar',
    title: 'Pagar & Railing',
    caption: 'Model minimalis hingga klasik',
    image: '/foto_pagar_3.jpeg',
    icon: <Shield className="w-14 h-14" strokeWidth={1.25} />,
  },
  {
    id: 'kanopi',
    title: 'Kanopi Spandek & Rooftop',
    caption: 'Rangka kokoh untuk hunian dan usaha',
    image: '/foto_kanopi.webp',
    icon: <Home className="w-14 h-14" strokeWidth={1.25} />,
  },
  {
    id: 'bubut',
    title: 'Roll Pipa, Virkan & Bubut',
    caption: 'Presisi untuk proyek dan industri',
    image: '/foto_pagar_4.jpeg',
    icon: <Cog className="w-14 h-14" strokeWidth={1.25} />,
  },
];

interface GallerySectionProps {
  onOpenCatalog: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenCatalog }) => {
  return (
    <section id="galeri" className="py-16 lg:py-24 bg-white scroll-mt-20">
      <FadeIn delay={200}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Galeri Proyek"
            title="Hasil Pengerjaan Agung Jaya Teknik"
            description="Cuplikan pekerjaan kami. Lihat katalog untuk pilihan model dan spesifikasi lengkap."
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-8 max-w-5xl mx-auto">
            {GALLERY.map((item) => (
              <figure key={item.id} className="group cursor-pointer">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#EAF2F8] border border-[#E3EDF5] shadow-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover scale-105 blur-[1.5px] transition-all duration-500 ease-out group-hover:scale-100 group-hover:blur-0"
                  />

                  {/* Lapisan Glassmorphism */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-white/35 via-[#EAF2F8]/25 to-[#0B2239]/15 backdrop-blur-[1px] transition-all duration-500 ease-out group-hover:opacity-0 group-hover:backdrop-blur-none"
                  />

                  {/* Border tipis */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/40 transition-opacity duration-500 group-hover:opacity-0"
                  />
                </div>

                <figcaption className="mt-4 text-center">
                  <div className="text-[15px] font-bold text-[#0B2239] transition-colors duration-300 group-hover:text-[#4A7C9E]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-sm text-[#4F6B85]">{item.caption}</div>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex items-center gap-2 rounded-full border border-[#0B2239] text-[#0B2239] hover:bg-[#0B2239] hover:text-white text-sm font-semibold px-7 py-3 transition-colors"
            >
              Lihat Katalog Lengkap
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </FadeIn>
    </section>
  );
};
