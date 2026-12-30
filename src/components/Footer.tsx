import React from 'react';
import { MessageCircle, Mail, Clock, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/services';
import { PageView } from '../types';
import FadeIn from './FadeInAnimation';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

const FOOTER_LINKS: { label: string; page: PageView; section?: string }[] = [
  { label: 'Beranda', page: 'home' },
  { label: 'Layanan', page: 'home', section: 'layanan' },
  { label: 'Galeri', page: 'home', section: 'galeri' },
  { label: 'Katalog', page: 'catalog' },
  { label: 'Testimoni', page: 'home', section: 'testimoni' },
  { label: 'Kontak', page: 'home', section: 'kontak-lokasi' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Halo Agung Jaya Teknik! Saya ingin konsultasi proyek.'
  )}`;

  const LOGO_AJT = '/ajt-logo-no-bg.webp'

  return (
    <footer>
      <FadeIn delay={200}>
        {/* CTA strip */}
        <div className="bg-[#EAF2F8] border-t border-[#D9E6F2]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 lg:py-16 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2239]">
              Punya Proyek Besi atau Bubut? Kami Siap Membantu
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#365573]">
              Ceritakan kebutuhan Anda, tim kami akan membantu mulai dari survei hingga pemasangan.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B2239] hover:bg-[#133353] text-white text-sm font-bold px-8 py-3.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Hubungi Kami Sekarang
            </a>
          </div>
        </div>

        {/* Dark footer */}
        <div className="bg-[#0B2239] text-[#CBE0F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
            {/* Kolom 1: Brand & Socials */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <div className="h-12 shrink-0 rounded-xl bg-white px-2.5 py-1.5 flex items-center justify-center">
                  <img
                    src={LOGO_AJT}
                    alt={`${BUSINESS_INFO.name} Logo`}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <span className="text-base font-bold text-white">{BUSINESS_INFO.name}</span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9BBED9]">
                {BUSINESS_INFO.tagline}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {Object.entries(BUSINESS_INFO.socials).map(([network, url]) => (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 bg-white/5 hover:bg-white/15 px-3 py-1 text-xs font-medium capitalize text-[#CBE0F0] hover:text-white transition-colors"
                  >
                    {network}
                  </a>
                ))}
              </div>
            </div>

            {/* Kolom 2: Ubah dari md:col-span-3 menjadi md:col-span-4 */}
            <nav className="md:col-span-4" aria-label="Tautan footer">
              <h3 className="text-sm font-semibold text-white">Navigasi</h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm max-w-xs">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.page, link.section)}
                      className="text-left text-[#9BBED9] hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Kolom 3: Tetap md:col-span-4 */}
            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-white">Kontak &amp; Lokasi</h3>
              <ul className="mt-4 space-y-3 text-sm text-[#9BBED9]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#8BB8D9]" />
                  {BUSINESS_INFO.address}
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#8BB8D9]" />
                  {BUSINESS_INFO.operationalHours}
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#8BB8D9]" />
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white transition-colors">
                    {BUSINESS_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-[#7FA3C0]">
              &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. Semua hak dilindungi.
            </div>
          </div>
        </div>
      </FadeIn>
    </footer>
  );
};
