import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  LifeBuoy,
  ShieldAlert,
  Thermometer,
  Utensils,
} from "lucide-react";
import { DivisionId } from "../types/cruise";

interface DivisionSimulatorProps {
  divisionId: DivisionId;
}

export function DivisionSimulator({ divisionId }: DivisionSimulatorProps) {
  // 1. Safety & Deck: Muster Signal & Emergency Code Lab
  const [selectedSignal, setSelectedSignal] = useState<"general" | "mob" | "fire">("general");

  // 2. Galley: Temperature & Chlorine PPM Lab
  const [foodTempC, setFoodTempC] = useState<number>(62);
  const [sanitizerPpm, setSanitizerPpm] = useState<number>(75);

  // 3. Housekeeping: Chemical Color Code Lab
  const [selectedColor, setSelectedColor] = useState<"red" | "yellow" | "blue" | "green">("red");

  // 4. F&B Service: Sequence Stage
  const [fbStage, setFbStage] = useState<number>(0);

  // 5. Guest Service: LAST Stage
  const [lastStep, setLastStep] = useState<number>(0);

  if (divisionId === "safety-deck") {
    const signals = {
      general: {
        name: "General Emergency (Muster Drill)",
        pattern: [1, 1, 1, 1, 1, 1, 1, 3],
        patternText: "7 Tiupan Pendek + 1 Tiupan Panjang",
        action:
          "Kenakan pakaian lengan panjang & sepatu tertutup, ambil Lifejacket + Crew ID, dan lapor ke Muster Station sesuai Station Bill menggunakan tangga darurat.",
        forbidden: "Dilarang menggunakan lift (elevator) tamu atau kru.",
      },
      mob: {
        name: "Code Oscar (Man Overboard)",
        pattern: [3, 3, 3],
        patternText: "3 Tiupan Panjang + Pengumuman Port/Starboard",
        action:
          "Teriak 'Man Overboard!' lengkap dengan sisi kapal, lempar Lifebuoy terdekat ke air, dan pertahankan kontak mata terus-menerus ke arah korban.",
        forbidden: "Jangan melompat ke laut untuk menolong tanpa perintah & perlengkapan Rescue Boat.",
      },
      fire: {
        name: "Code Bravo (Fire / Smoke Alert)",
        pattern: [2, 2],
        patternText: "Pengumuman PA Zona Dek + Penutupan Fire Screen Door",
        action:
          "Aktifkan Break Glass Call Point, tutup pintu kedap api di sekitar sumber asap, dan siapkan akses bagi Fire Team kapal.",
        forbidden: "Jangan membuka pintu panas sebelum memeriksa suhu gagang pintu dengan punggung tangan.",
      },
    }[selectedSignal];

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Simulator Sinyal Alarm & Respons Darurat
            </h3>
            <p className="text-sm text-slate-600">
              Pilih jenis sinyal kapal untuk mempelajari pola bunyi dan tindakan wajib kru di lapangan.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
            SOLAS Standard Lab
          </span>
        </div>

        <div className="flex flex-wrap gap-2 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setSelectedSignal("general")}
            className={`min-h-[44px] flex-1 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              selectedSignal === "general"
                ? "bg-white text-[#0B1F3A] shadow-sm"
                : "text-slate-600 hover:text-[#0B1F3A]"
            }`}
          >
            General Emergency
          </button>
          <button
            type="button"
            onClick={() => setSelectedSignal("mob")}
            className={`min-h-[44px] flex-1 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              selectedSignal === "mob"
                ? "bg-white text-[#0B1F3A] shadow-sm"
                : "text-slate-600 hover:text-[#0B1F3A]"
            }`}
          >
            Code Oscar (MOB)
          </button>
          <button
            type="button"
            onClick={() => setSelectedSignal("fire")}
            className={`min-h-[44px] flex-1 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              selectedSignal === "fire"
                ? "bg-white text-[#0B1F3A] shadow-sm"
                : "text-slate-600 hover:text-[#0B1F3A]"
            }`}
          >
            Code Bravo (Fire)
          </button>
        </div>

        <div className="bg-[#0B1F3A] text-white rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              {selectedSignal === "fire" ? (
                <Flame className="w-5 h-5 text-amber-400 shrink-0" />
              ) : (
                <LifeBuoy className="w-5 h-5 text-sky-300 shrink-0" />
              )}
              <span className="font-display font-semibold text-base">{signals.name}</span>
            </div>
            <span className="font-mono text-xs text-sky-200 tabular-nums">
              {signals.patternText}
            </span>
          </div>

          {/* Visual Horn Blast Pattern */}
          <div className="flex items-end gap-2 h-12 py-2 border-y border-white/15" aria-label="Pola sinyal klakson kapal">
            {signals.pattern.map((len, idx) => (
              <div
                key={idx}
                className={`rounded-sm bg-sky-400 transition-all duration-200 ${
                  len === 1 ? "w-5 h-5" : len === 2 ? "w-12 h-6" : "w-16 h-8 bg-amber-400"
                }`}
                title={len === 1 ? "Tiupan Pendek (1 detik)" : "Tiupan Panjang (4–6 detik)"}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-white/10 rounded-lg p-3.5">
              <div className="text-xs font-medium text-sky-200 mb-1">Tindakan Wajib Kru</div>
              <p className="text-slate-100 leading-relaxed">{signals.action}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3.5">
              <div className="text-xs font-medium text-amber-300 mb-1">Larangan Kritis</div>
              <p className="text-slate-100 leading-relaxed">{signals.forbidden}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (divisionId === "galley-culinary") {
    const isColdSafe = foodTempC <= 5;
    const isHotSafe = foodTempC >= 57;
    const isCookedKill = foodTempC >= 74;
    const isDangerZone = foodTempC > 5 && foodTempC < 57;

    const isPpmSafe = sanitizerPpm >= 50 && sanitizerPpm <= 100;
    const isPpmLow = sanitizerPpm < 50;

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Simulator Suhu Pangan USPH & Uji Sanitizer Galley
            </h3>
            <p className="text-sm text-slate-600">
              Geser kontrol suhu dan konsentrasi klorin untuk melihat status kelayakan inspeksi USPH secara langsung.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">HACCP Interactive Lab</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Temperature Control */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="galley-temp-slider" className="text-sm font-semibold text-[#0B1F3A] flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-[#0284C7]" />
                Suhu Makanan Terukur
              </label>
              <span className="font-mono text-lg font-semibold text-[#0B1F3A] tabular-nums">
                {foodTempC}°C ({Math.round((foodTempC * 9) / 5 + 32)}°F)
              </span>
            </div>

            <input
              id="galley-temp-slider"
              type="range"
              min={-18}
              max={95}
              value={foodTempC}
              onChange={(e) => setFoodTempC(Number(e.target.value))}
              className="w-full accent-[#0284C7] h-2 cursor-pointer"
            />

            <div className="flex justify-between text-xs font-mono text-slate-500 tabular-nums">
              <span>-18°C Freezer</span>
              <span>5°C Chiller</span>
              <span>57°C Hot Hold</span>
              <span>74°C Poultry</span>
            </div>

            <div
              className={`rounded-lg p-3.5 border text-sm ${
                isDangerZone
                  ? "bg-red-50 border-red-200 text-red-900"
                  : "bg-emerald-50 border-emerald-200 text-emerald-900"
              }`}
            >
              <div className="flex items-center gap-2 font-semibold mb-1">
                {isDangerZone ? (
                  <>
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>ZONA BAHAYA (Danger Zone 5°C – 57°C)</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      {isColdSafe
                        ? "AMAN — Cold Holding / Penyimpanan Dingin"
                        : isCookedKill
                          ? "AMAN — Suhu Pemasakan Inti Memenuhi Standar"
                          : "AMAN — Hot Holding Penyajian Panas"}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs leading-relaxed opacity-90">
                {isDangerZone
                  ? "Bakteri berlipat ganda cepat di suhu ini. Jika melebihi 4 jam tanpa kontrol waktu berlabel, makanan WAJIB dibuang (Discard)."
                  : isColdSafe
                    ? "Pertahankan chiller <= 5°C dan catat di Temperature Log setiap 2–4 jam."
                    : "Pertahankan pemanas aktif >= 57°C di jalur Buffet maupun Pass Line Galley."}
              </p>
            </div>
          </div>

          {/* Sanitizer PPM Control */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="galley-ppm-slider" className="text-sm font-semibold text-[#0B1F3A] flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#0284C7]" />
                Konsentrasi Chlorine Sanitizer
              </label>
              <span className="font-mono text-lg font-semibold text-[#0B1F3A] tabular-nums">
                {sanitizerPpm} ppm
              </span>
            </div>

            <input
              id="galley-ppm-slider"
              type="range"
              min={0}
              max={200}
              step={5}
              value={sanitizerPpm}
              onChange={(e) => setSanitizerPpm(Number(e.target.value))}
              className="w-full accent-[#0284C7] h-2 cursor-pointer"
            />

            <div className="flex justify-between text-xs font-mono text-slate-500 tabular-nums">
              <span>0 ppm</span>
              <span>50 ppm (Min)</span>
              <span>100 ppm (Maks)</span>
              <span>200 ppm</span>
            </div>

            <div
              className={`rounded-lg p-3.5 border text-sm ${
                isPpmSafe
                  ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                  : "bg-amber-50 border-amber-200 text-amber-900"
              }`}
            >
              <div className="flex items-center gap-2 font-semibold mb-1">
                {isPpmSafe ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>MEMENUHI STANDAR USPH (50–100 ppm)</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>
                      {isPpmLow ? "TERLALU LEMAH (< 50 ppm)" : "TERLALU PEKAT (> 100 ppm)"}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs leading-relaxed opacity-90">
                {isPpmSafe
                  ? "Efektif membunuh patogen tanpa meninggalkan residu berlebih. Keringkan peralatan dengan metode Air-Dry."
                  : isPpmLow
                    ? "Bakteri tidak mati sempurna. Kuras bak ketiga, ganti air bersih, dan tambah takaran sanitizer sesuai dispenser."
                    : "Berisiko meninggalkan residu kimia beracun pada piring dan gelas. Encerkan ulang air di Three-Compartment Sink."}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (divisionId === "housekeeping") {
    const colorGuide = {
      red: {
        label: "Merah — Toilet & Urinal",
        swatch: "bg-red-600",
        surface: "Kloset, dudukan toilet, bagian luar mangkuk toilet, dan lantai sekitar toilet.",
        rule: "Dilarang keras menyentuh wastafel, cermin, atau meja tidur setelah memegang kain merah.",
      },
      yellow: {
        label: "Kuning — Wastafel & Shower",
        swatch: "bg-amber-400",
        surface: "Meja wastafel, keran air, dinding shower kaca, dan gagang shower.",
        rule: "Selalu bersihkan mulai dari area paling bersih (keran) menuju saluran pembuangan.",
      },
      blue: {
        label: "Biru — Kaca & Cermin",
        swatch: "bg-sky-600",
        surface: "Cermin rias kamar mandi, cermin lemari, serta kaca pintu balkon kabin.",
        rule: "Gunakan cairan glass cleaner tanpa amonia berlebih dan lap kering searah agar bebas garis.",
      },
      green: {
        label: "Hijau — Area Umum & Furnitur",
        swatch: "bg-emerald-600",
        surface: "Meja nakas, lemari pakaian, pegangan laci, dan permukaan area tidur.",
        rule: "Semprotkan cairan ke kain mikrofiber terlebih dahulu, bukan langsung ke barang elektronik tamu.",
      },
    }[selectedColor];

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Simulasi Color-Coding Kain Mikrofiber & Kimia Kabin
            </h3>
            <p className="text-sm text-slate-600">
              Pilih kode warna perlengkapan Housekeeping untuk memverifikasi zona pembersihan yang diizinkan.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">USPH Cross-Contamination Control</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(
            [
              { id: "red", title: "Merah", dot: "bg-red-600" },
              { id: "yellow", title: "Kuning", dot: "bg-amber-400" },
              { id: "blue", title: "Biru", dot: "bg-sky-600" },
              { id: "green", title: "Hijau", dot: "bg-emerald-600" },
            ] as const
          ).map((item) => {
            const active = selectedColor === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedColor(item.id)}
                className={`min-h-[44px] flex items-center justify-center gap-2.5 px-3 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span className={`w-3 h-3 rounded-sm ${item.dot}`} aria-hidden="true" />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-3">
            <span className={`w-4 h-4 rounded ${colorGuide.swatch}`} aria-hidden="true" />
            <h4 className="font-display font-semibold text-[#0B1F3A]">{colorGuide.label}</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-1">
            <div>
              <div className="text-xs font-medium text-slate-500 mb-1">Permukaan yang Diizinkan</div>
              <p className="text-slate-800 leading-relaxed">{colorGuide.surface}</p>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500 mb-1">Aturan Wajib USPH</div>
              <p className="text-slate-800 leading-relaxed">{colorGuide.rule}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (divisionId === "fb-service") {
    const stages = [
      {
        step: "01. Penyambutan & Allergen Check",
        side: "Kontak Mata & Senyum (< 60 detik)",
        detail:
          "Sambut tamu dengan hangat, bantu menarik kursi, dan langsung tanyakan apakah ada alergi makanan sebelum membagikan menu.",
      },
      {
        step: "02. Beverage & Bread Service",
        side: "Sisi KANAN untuk Minuman",
        detail:
          "Sajikan air es dan pesanan minuman bar/wine dari sisi kanan tamu; pastikan gelas dipegang hanya pada bagian tangkai (stem) atau dasar.",
      },
      {
        step: "03. Appetizer & Main Course",
        side: "Sisi KIRI untuk Makanan",
        detail:
          "Antar hidangan utama dari sisi kiri tamu (Ladies & Elders First), sebutkan nama hidangan dengan jelas saat meletakkan piring.",
      },
      {
        step: "04. Two-Bite Check & Crumbing",
        side: "2 Menit Setelah Sajian + Sebelum Dessert",
        detail:
          "Pastikan kepuasan rasa setelah dua suapan pertama; setelah piring utama diangkat dari kanan, bersihkan remah roti dengan crumber sebelum dessert.",
      },
    ];

    const current = stages[fbStage];

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Simulasi Sequence of Service Main Dining Room
            </h3>
            <p className="text-sm text-slate-600">
              Telusuri 4 tahapan inti pelayanan meja agar tidak tertukar sisi kiri/kanan saat dinner rush.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">MDR Flow Drill</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {stages.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setFbStage(idx)}
              className={`min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                fbStage === idx
                  ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <span className="block truncate">{s.step}</span>
            </button>
          ))}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-display font-semibold text-[#0B1F3A]">
              <Utensils className="w-4 h-4 text-[#0284C7]" />
              <span>{current.step}</span>
            </div>
            <span className="font-mono text-xs text-[#0284C7] font-medium">{current.side}</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{current.detail}</p>
        </div>
      </div>
    );
  }

  // Guest Service: LAST Method Interactive Builder
  const lastStages = [
    {
      letter: "L — Listen",
      phrase: "\"I am listening carefully, Mr. Carter. Please tell me everything that happened.\"",
      guide:
        "Jaga postur terbuka, catat nomor kabin serta detail waktu kejadian, dan jangan pernah memotong kalimat tamu yang sedang kesal.",
    },
    {
      letter: "A — Apologize",
      phrase: "\"I sincerely apologize for the inconvenience this has caused to your vacation.\"",
      guide:
        "Sampaikan empati yang tulus atas dampak yang dialami tamu tanpa defensif atau menyalahkan departemen kapal lain.",
    },
    {
      letter: "S — Solve",
      phrase: "\"I am calling Housekeeping Duty Supervisor right now and will update you within 20 minutes.\"",
      guide:
        "Berikan tindakan koreksi nyata dan kepastian waktu follow-up. Catat seluruh koordinasi di Guest Service Log.",
    },
    {
      letter: "T — Thank",
      phrase: "\"Thank you for bringing this to our attention so we can make the rest of your cruise wonderful.\"",
      guide:
        "Tutup percakapan dengan apresiasi agar tamu merasa didengar dan tetap percaya pada kualitas layanan kapal.",
    },
  ];

  const currentLast = lastStages[lastStep];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
            Simulator Penanganan Komplain Metode LAST
          </h3>
          <p className="text-sm text-slate-600">
            Klik setiap huruf metode LAST untuk melihat kalimat standar bahasa Inggris dan panduan sikap petugas Front Desk.
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500">Guest Recovery Protocol</span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {lastStages.map((item, idx) => (
          <button
            key={item.letter}
            type="button"
            onClick={() => setLastStep(idx)}
            className={`min-h-[44px] px-2 py-2 rounded-xl border text-center text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              lastStep === idx
                ? "bg-[#0284C7] text-white border-[#0284C7]"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {item.letter}
          </button>
        ))}
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
        <div className="text-xs font-mono text-slate-500">Frasa Rekomendasi Onboard</div>
        <p className="font-display text-base font-semibold text-[#0B1F3A]">{currentLast.phrase}</p>
        <p className="text-sm text-slate-700 leading-relaxed">{currentLast.guide}</p>
      </div>
    </div>
  );
}
