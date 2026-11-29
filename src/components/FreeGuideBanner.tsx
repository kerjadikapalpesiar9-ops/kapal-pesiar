import { useState } from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import { FREE_GUIDE_URL, GUIDE_COVER_IMAGE_PATH } from "../data/cruiseCurriculum";

interface FreeGuideBannerProps {
  compact?: boolean;
}

export function FreeGuideBanner({ compact = false }: FreeGuideBannerProps) {
  const [coverError, setCoverError] = useState(false);

  if (compact) {
    return (
      <a
        href={FREE_GUIDE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group block bg-gradient-to-r from-[#081A33] via-[#0D2E54] to-[#0E5A7A] text-white rounded-2xl p-4 sm:p-5 border border-sky-400/20 hover:border-sky-300/40 transition-all duration-150 shadow-sm"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 sm:w-14 aspect-[3/4] rounded-lg overflow-hidden bg-[#0B1F3A] border border-white/15 shrink-0">
              {!coverError ? (
                <img
                  src={GUIDE_COVER_IMAGE_PATH}
                  alt="Cover Panduan Lengkap Kerja di Kapal Pesiar Gratis"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverError(true)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sky-300">
                  <BookOpen className="w-5 h-5" />
                </div>
              )}
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="text-xs font-mono text-amber-300 font-medium">
                Panduan Lengkap Gratis
              </div>
              <div className="font-display text-sm sm:text-base font-bold text-white truncate">
                Akses E-Guide Lengkap Kerja di Kapal Pesiar
              </div>
              <div className="text-xs text-sky-200 truncate">
                Klik di sini untuk langsung membuka panduan lengkap gratis
              </div>
            </div>
          </div>

          <span className="min-h-[40px] px-3.5 py-2 bg-[#0284C7] group-hover:bg-[#0EA5E9] text-white text-xs sm:text-sm font-semibold rounded-xl inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors">
            <span>Buka Gratis</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </div>
      </a>
    );
  }

  return (
    <section
      aria-label="Panduan Lengkap Kerja di Kapal Pesiar Gratis"
      className="bg-gradient-to-br from-[#081A33] via-[#0D2E54] to-[#0E5A7A] text-white rounded-3xl overflow-hidden border border-sky-400/25 shadow-lg shadow-[#0B1F3A]/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-6 sm:p-10 lg:p-12">
        {/* Book Cover Showcase (Clickable direct link) */}
        <div className="lg:col-span-4 flex justify-center">
          <a
            href={FREE_GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block w-48 sm:w-56 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-amber-300/35 hover:-translate-y-1 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            aria-label="Buka panduan lengkap gratis kerja di kapal pesiar"
          >
            {!coverError ? (
              <img
                src={GUIDE_COVER_IMAGE_PATH}
                alt="Cover Buku Panduan Lengkap Kerja di Kapal Pesiar"
                referrerPolicy="no-referrer"
                onError={() => setCoverError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#0B1F3A] flex flex-col items-center justify-center p-5 text-center gap-2">
                <BookOpen className="w-8 h-8 text-amber-300" />
                <span className="font-display font-bold text-sm text-white">
                  Panduan Lengkap Kerja di Kapal Pesiar
                </span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-center p-3"
            >
              <span className="text-xs font-medium text-white inline-flex items-center gap-1">
                <span>Buka Panduan</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </a>
        </div>

        {/* Guide Copy & Direct CTA */}
        <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
          <div className="space-y-2.5">
            <div className="text-xs font-mono text-amber-300 font-medium">
              E-Guide Resmi · 100% Gratis Untuk Calon & Kru Kapal
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight text-balance">
              <a
                href={FREE_GUIDE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 transition-colors underline-offset-4 hover:underline"
              >
                Panduan Lengkap Kerja di Kapal Pesiar — Gratis
              </a>
            </h2>
            <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Dapatkan panduan lengkap mulai dari persiapan dokumen{" "}
              <span className="font-medium text-white">STCW & C1/D Visa</span>, alur melamar tanpa
              perantara ilegal, tips lolos wawancara user, hingga bekal adaptasi minggu pertama saat{" "}
              <span className="font-medium text-white">Sign On</span>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
            <a
              href={FREE_GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] w-full sm:w-auto px-6 py-3 bg-amber-400 hover:bg-amber-300 text-[#081A33] text-sm font-bold rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-md shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Ambil Panduan Lengkap Gratis</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={FREE_GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-medium text-sky-200 hover:text-white underline underline-offset-4 transition-colors"
            >
              Klik untuk akses materi lengkap gratis
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
