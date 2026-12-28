import React, { useState } from 'react';
import { MapPin, Mail, Clock, Send, CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/services';
import { SectionHeading } from './SectionHeading';
import FadeIn from './FadeInAnimation';

const inputClass =
  'w-full rounded-xl border border-[#DCE8F2] bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0B2239] placeholder-[#7F9BB2] focus:outline-none focus:border-[#0B2239] focus:bg-white';

export const ContactGridSection: React.FC = () => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Permintaan Penawaran Harga (RAB)');
  const [messageBody, setMessageBody] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
      `[${subject}] dari ${senderName}`
    )}&body=${encodeURIComponent(
      `Nama: ${senderName}\nEmail Pengirim: ${senderEmail}\n\nDetail Kebutuhan:\n${messageBody}`
    )}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  return (
    <section id="kontak-lokasi" className="py-16 lg:py-24 bg-white scroll-mt-20">
      <FadeIn delay={0}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Kontak & Lokasi"
            title="Kunjungi Workshop atau Kirim Gambar Kerja"
            description="Datang langsung untuk melihat sampel material, atau kirim gambar kerja dan kebutuhan Anda lewat email."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Location */}
            <div className="rounded-3xl border border-[#E3EDF5] bg-[#F6F9FC] p-6 sm:p-8 flex flex-col">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-[#0B2239] text-white flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#0B2239]">Lokasi Workshop AJT</h3>
                  <p className="text-xs font-medium text-[#4A7C9E]">
                    Bengkel Las Konstruksi &amp; Mesin Bubut
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm font-medium leading-relaxed text-[#1E3F5E]">
                {BUSINESS_INFO.address}
              </p>
              <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-[#DCE8F2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B2239]">
                <Clock className="w-4 h-4 text-[#4A7C9E]" />
                {BUSINESS_INFO.operationalHours}
              </p>

              <div className="mt-5 flex-1 min-h-[220px] overflow-hidden rounded-2xl border border-[#DCE8F2] bg-white">
                <iframe
                  title="Lokasi Bengkel Agung Jaya Teknik"
                  src={BUSINESS_INFO.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 220 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#0B2239] hover:text-[#4A7C9E] transition-colors"
              >
                Buka di Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Email form */}
            <div className="rounded-3xl border border-[#E3EDF5] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-[#0B2239] text-white flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#0B2239]">Kirim Email &amp; Gambar Kerja</h3>
                  <p className="text-xs font-medium text-[#4A7C9E]">{BUSINESS_INFO.email}</p>
                </div>
              </div>

              <form onSubmit={handleEmailSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ajt-name" className="mb-1 block text-xs font-semibold text-[#0B2239]">
                      Nama / Perusahaan
                    </label>
                    <input
                      id="ajt-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Budi Santoso"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ajt-email" className="mb-1 block text-xs font-semibold text-[#0B2239]">
                      Email Anda
                    </label>
                    <input
                      id="ajt-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ajt-subject" className="mb-1 block text-xs font-semibold text-[#0B2239]">
                    Kategori Kebutuhan
                  </label>
                  <select
                    id="ajt-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={inputClass}
                  >
                    <option>Permintaan Penawaran Harga (RAB)</option>
                    <option>Pemesanan Pagar / Railing Tangga (Besi &amp; SS)</option>
                    <option>Pemesanan Kanopi Spandek / Rooftop</option>
                    <option>Order Jasa Roll Pipa / Virkan / Jasa Bubut</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ajt-message" className="mb-1 block text-xs font-semibold text-[#0B2239]">
                    Ukuran, Model, atau Lokasi Proyek
                  </label>
                  <textarea
                    id="ajt-message"
                    rows={4}
                    required
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Perkiraan ukuran (panjang x tinggi), pilihan bahan (besi galvanis / stainless), atau spesifikasi bubut."
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B2239] hover:bg-[#133353] text-white text-sm font-bold py-3.5 px-6 transition-colors"
                  >
                    <Send className="w-4 h-4 text-[#8BB8D9]" />
                    Kirim via Email
                  </button>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                      senderName || messageBody
                        ? `Halo ${BUSINESS_INFO.name}! Saya ${senderName || 'calon pelanggan'}.\nKategori: ${subject}\n\n${messageBody}`
                        : `Halo ${BUSINESS_INFO.name}! Saya ingin konsultasi & estimasi harga.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#D9E6F2] bg-[#F8FAFC] hover:bg-[#EAF2F8] text-[#0B2239] text-sm font-bold py-3.5 px-6 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#4A7C9E]" />
                    Chat WhatsApp
                  </a>
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-xl border border-[#B8CEE0] bg-[#EAF2F8] p-3 text-xs font-semibold text-[#0B2239]"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#4A7C9E]" />
                    Aplikasi email Anda telah dibuka untuk mengirim pesan ke Agung Jaya Teknik.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
};
