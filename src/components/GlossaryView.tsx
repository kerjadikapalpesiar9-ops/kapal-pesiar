import { useMemo, useState } from "react";
import { Search, ShieldAlert } from "lucide-react";
import { CRUISE_GLOSSARY, EMERGENCY_CODES } from "../data/cruiseCurriculum";
import { DivisionId } from "../types/cruise";

type FilterDivision = "all" | DivisionId | "general";

const FILTER_OPTIONS: { id: FilterDivision; label: string }[] = [
  { id: "all", label: "Semua Istilah" },
  { id: "safety-deck", label: "Safety & Deck" },
  { id: "housekeeping", label: "Housekeeping" },
  { id: "galley-culinary", label: "Galley & Culinary" },
  { id: "fb-service", label: "F&B Service" },
  { id: "guest-service", label: "Guest Service" },
  { id: "general", label: "Administrasi Kru" },
];

export function GlossaryView() {
  const [query, setQuery] = useState("");
  const [divisionFilter, setDivisionFilter] = useState<FilterDivision>("all");

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CRUISE_GLOSSARY.filter((item) => {
      const matchesDivision = divisionFilter === "all" || item.division === divisionFilter;
      const matchesQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.divisionLabel.toLowerCase().includes(q);
      return matchesDivision && matchesQuery;
    });
  }, [query, divisionFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
            Kamus Istilah Kru & Kode Darurat
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Referensi cepat terminologi bahasa Inggris operasional kapal pesiar beserta artinya dalam Bahasa Indonesia.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Muster Drill, Galley, USPH..."
            aria-label="Cari istilah kapal pesiar"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
          />
        </div>
      </div>

      {/* Emergency Codes Reference Table */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-red-600 shrink-0" />
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Kode Pengumuman Darurat Kapal (PA Broadcast Codes)
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 hidden sm:inline">
            Wajib Hafal Sebelum Sign On
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {EMERGENCY_CODES.map((ec) => (
            <div
              key={ec.code}
              className="p-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start"
            >
              <div className="md:col-span-2 font-mono text-sm font-semibold text-[#0B1F3A]">
                {ec.code}
              </div>
              <div className="md:col-span-3 text-sm font-medium text-slate-800">{ec.meaning}</div>
              <div className="md:col-span-3 text-xs sm:text-sm text-slate-500">
                {ec.alarmOrBroadcast}
              </div>
              <div className="md:col-span-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {ec.immediateAction}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {FILTER_OPTIONS.map((opt) => {
          const active = divisionFilter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDivisionFilter(opt.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? "bg-[#0B1F3A] text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Glossary Cards */}
      {filteredTerms.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
          <p className="font-display font-semibold text-[#0B1F3A]">
            Istilah tidak ditemukan
          </p>
          <p className="text-sm text-slate-600">
            Coba kata kunci lain atau pilih filter Semua Istilah.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-500 flex items-center gap-2">
                  <span>{item.divisionLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">{item.term}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.definition}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700">Contoh Onboard: </span>
                {item.usageExample}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
