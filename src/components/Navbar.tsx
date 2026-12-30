import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/services';
import { PageView } from '../types';

interface NavbarProps {
  activePage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

const LINKS: { label: string; page: PageView; section?: string }[] = [
  { label: 'Beranda', page: 'home' },
  { label: 'Profil', page: 'home', section: 'profile-section' },
  { label: 'Layanan', page: 'home', section: 'layanan' },
  { label: 'Galeri', page: 'home', section: 'galeri' },
  { label: 'Testimoni', page: 'home', section: 'testimoni' },
  { label: 'Kontak', page: 'home', section: 'kontak-lokasi' },
];

const OBSERVED_SECTIONS = ['profile-section', 'layanan', 'galeri', 'testimoni', 'kontak-lokasi'];

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (activePage !== 'home') {
      setActiveSection(null);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection(null);
        return;
      }
      let current: string | null = null;
      for (const id of OBSERVED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160 && rect.bottom > 160) {
          current = id;
        }
      }
      if (current) setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const ctaUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Halo Agung Jaya Teknik! Saya ingin konsultasi & estimasi harga.'
  )}`;

  const isActive = (link: (typeof LINKS)[number]) => {
    if (activePage !== 'home') return false;
    if (!link.section) return activeSection === null;
    return activeSection === link.section;
  };

  const go = (link: (typeof LINKS)[number]) => {
    setMenuOpen(false);
    if (link.page === 'home') {
      setActiveSection(link.section ?? null);
    }
    onNavigate(link.page, link.section);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E3EDF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
        {/* Logo */}
        <button
          type="button"
          onClick={() => {
            setActiveSection(null);
            onNavigate('home');
          }}
          className="flex items-center shrink-0 lg:justify-self-start rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2239]"
          aria-label="Agung Jaya Teknik, ke beranda"
        >
          <img
            src="/ajt-logo-no-bg.webp"
            alt="Agung Jaya Teknik - Las & Bubut"
            className="h-11 lg:h-12 w-auto object-contain"
          />
        </button>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center justify-center gap-4 xl:gap-8" aria-label="Navigasi utama">
          {LINKS.map((link) => {
            const active = isActive(link);
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => go(link)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm transition-colors ${active
                    ? 'text-[#0B2239] font-semibold'
                    : 'text-[#4F6B85] font-medium hover:text-[#0B2239]'
                  }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#4A7C9E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2 lg:justify-self-end">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onNavigate('catalog');
            }}
            aria-current={activePage === 'catalog' ? 'page' : undefined}
            className={`inline-flex h-10 items-center gap-1.5 rounded-full border border-[#4A7C9E] px-4 xl:px-5 text-sm font-semibold text-[#0B2239] transition-colors hover:bg-[#4A7C9E]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A7C9E] ${activePage === 'catalog' ? 'bg-[#4A7C9E]/15' : 'bg-transparent'
              }`}
          >
            Katalog
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0B2239] hover:bg-[#133353] text-white text-sm font-semibold h-10 px-4 xl:px-5 transition-colors"
          >
            Konsultasi
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            className="lg:hidden w-10 h-10 rounded-xl border border-[#D9E6F2] text-[#0B2239] flex items-center justify-center"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#E3EDF5] bg-white">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col" aria-label="Navigasi seluler">
            {LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => go(link)}
                className={`text-left py-3 text-[15px] border-b border-[#EEF4F9] last:border-0 ${isActive(link) ? 'font-semibold text-[#0B2239]' : 'text-[#4F6B85]'
                  }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 sm:hidden inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B2239] text-white text-sm font-semibold py-3"
            >
              Konsultasi
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};