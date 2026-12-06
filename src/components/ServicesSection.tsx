import React, { useState } from 'react';
import { Shield, Home, Cog, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { MAIN_SERVICES, BUSINESS_INFO } from '../data/services';
import { MainServiceCard } from '../types';
import { SectionHeading } from './SectionHeading';
import FadeIn from './FadeInAnimation';

const renderIcon = (iconName: MainServiceCard['iconName']) => {
  switch (iconName) {
    case 'shield':
      return <Shield className="w-6 h-6" />;
    case 'home':
      return <Home className="w-6 h-6" />;
    case 'cog':
      return <Cog className="w-6 h-6" />;
  }
};

export const ServicesSection: React.FC = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [clientNote, setClientNote] = useState('');

  const toggleServiceSelection = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  const scrollToGroup = (id: string) => {
    document
      .getElementById(`konsultasi-${id}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSendChecklistWA = () => {
    const chosenList =
      selectedServices.length > 0
        ? selectedServices.map((s, idx) => `${idx + 1}. ${s}`).join('\n')
        : '- Belum memilih item spesifik (ingin konsultasi umum)';

    const note = clientNote.trim()
      ? `\n\n*Catatan / Ukuran Perkiraan:*\n${clientNote.trim()}`
      : '';

    const message = `Halo *Agung Jaya Teknik*, saya ingin menanyakan estimasi harga & jadwal survei untuk layanan berikut:\n\n${chosenList}${note}\n\nMohon infonya, terima kasih.`;

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
    <FadeIn delay={200}>
      {/* 1. SERVICES OVERVIEW */}
      <section id="layanan" className="py-16 lg:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Layanan Kami"
            title="3 Layanan Utama Agung Jaya Teknik"
            description="Dari pagar dan railing, kanopi, hingga jasa roll dan bubut. Pilih varian yang Anda butuhkan di bagian konsultasi."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {MAIN_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col rounded-3xl border border-[#E3EDF5] bg-white p-6 lg:p-7 hover:border-[#4A7C9E] hover:shadow-lg hover:shadow-[#0B2239]/5 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#0B2239] text-white flex items-center justify-center">
                  {renderIcon(service.iconName)}
                </div>
                <p className="mt-5 text-xs font-medium text-[#4A7C9E]">
                  {service.subtitle}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#0B2239] leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4F6B85]">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[#1E3F5E]">
                  {service.subServices.slice(0, 4).map((sub) => (
                    <li key={sub.id} className="flex items-start gap-2">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#4A7C9E]" />
                      {sub.name}
                    </li>
                  ))}
                  {service.subServices.length > 4 && (
                    <li className="pl-6 text-xs font-medium text-[#6B8BA4]">
                      +{service.subServices.length - 4} varian lainnya
                    </li>
                  )}
                </ul>

                <button
                  type="button"
                  onClick={() => scrollToGroup(service.id)}
                  className="mt-6 pt-5 border-t border-[#EEF4F9] inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2239] group-hover:text-[#4A7C9E] transition-colors"
                >
                  Lihat {service.subServices.length} varian
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CONSULTATION CHECKLIST (reference: Konsultasi Layanan yang Anda Butuhkan) */}
      <section
        id="konsultasi"
        className="py-16 lg:py-24 bg-[#F6F9FC] border-y border-[#E3EDF5] scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Konsultasi"
            title="Konsultasi Layanan yang Anda Butuhkan"
            description="Pilih satu atau beberapa layanan yang ingin Anda tanyakan, lalu hubungi admin kami melalui WhatsApp untuk mendapatkan respon cepat."
          />

          <div className="space-y-8">
            {MAIN_SERVICES.map((service) => (
              <div key={service.id} id={`konsultasi-${service.id}`} className="scroll-mt-24">
                <div className="mb-3 flex items-baseline justify-between gap-4 px-1">
                  <h3 className="text-sm font-bold text-[#0B2239]">{service.title}</h3>
                  <span className="text-xs text-[#6B8BA4]">
                    {service.subServices.length} varian
                  </span>
                </div>

                <div className="space-y-2.5">
                  {service.subServices.map((sub) => {
                    const checked = selectedServices.includes(sub.name);
                    return (
                      <label
                        key={sub.id}
                        className={`flex items-start gap-4 rounded-xl border px-4 py-3.5 cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-[#4A7C9E] ${
                          checked
                            ? 'border-[#0B2239] bg-[#EAF2F8]'
                            : 'border-[#DCE8F2] bg-white hover:border-[#4A7C9E]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={() => toggleServiceSelection(sub.name)}
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? 'bg-[#0B2239] border-[#0B2239]'
                              : 'bg-white border-[#9DB7CC]'
                          }`}
                        >
                          {checked && (
                            <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                          )}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <span className="text-[15px] font-semibold text-[#0B2239]">
                              {sub.name}
                            </span>
                            {sub.tag && (
                              <span className="rounded-full bg-[#0B2239] px-2 py-0.5 text-[11px] font-semibold text-white">
                                {sub.tag}
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-relaxed text-[#4F6B85]">
                            {sub.description}
                          </span>
                          <span className="mt-2 inline-block sm:hidden rounded-full border border-[#D9E6F2] bg-[#F4F8FB] px-2.5 py-0.5 text-xs font-medium text-[#4A7C9E]">
                            {sub.material}
                          </span>
                        </span>

                        <span className="hidden sm:block shrink-0 rounded-full border border-[#D9E6F2] bg-[#F4F8FB] px-2.5 py-1 text-xs font-medium text-[#4A7C9E]">
                          {sub.material}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Note + big WhatsApp button */}
          <div className="mt-10">
            <input
              type="text"
              value={clientNote}
              onChange={(e) => setClientNote(e.target.value)}
              placeholder="Catatan ukuran atau lokasi, contoh: pagar lebar 4 m tinggi 1,8 m, Sidoarjo"
              aria-label="Catatan ukuran atau lokasi proyek"
              className="w-full rounded-xl border border-[#DCE8F2] bg-white px-4 py-3.5 text-sm text-[#0B2239] placeholder-[#7F9BB2] focus:outline-none focus:border-[#0B2239]"
            />

            <button
              type="button"
              onClick={handleSendChecklistWA}
              className="mt-3 w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#D93E14] hover:bg-[#BF3510] text-white text-base font-bold py-4 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Konsultasi via WhatsApp
              {selectedServices.length > 0 && (
                <span className="ml-1 rounded-full bg-white/20 px-2.5 py-0.5 text-sm font-semibold">
                  {selectedServices.length} dipilih
                </span>
              )}
            </button>

            <p className="mt-3 text-center text-xs text-[#6B8BA4]">
              {selectedServices.length === 0
                ? 'Belum memilih? Anda tetap bisa langsung konsultasi umum.'
                : 'Pesan WhatsApp akan terisi otomatis sesuai pilihan Anda.'}
            </p>
          </div>
        </div>
      </section>
      </FadeIn>
    </>
  );
};
