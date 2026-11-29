import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Compass, ExternalLink, MessageSquareText, ShieldCheck } from "lucide-react";
import { AiMentorPanel } from "./components/AiMentorPanel";
import { DivisionCard } from "./components/DivisionCard";
import { DivisionDetailView } from "./components/DivisionDetailView";
import { FreeGuideBanner } from "./components/FreeGuideBanner";
import { GlossaryView } from "./components/GlossaryView";
import { Header } from "./components/Header";
import { MobileNav } from "./components/MobileNav";
import { CRUISE_DIVISIONS, FREE_GUIDE_URL, HERO_IMAGE_PATH } from "./data/cruiseCurriculum";
import { AppSection, DivisionId } from "./types/cruise";

const STORAGE_STEPS_KEY = "cruisecrew_completed_steps_v1";
const STORAGE_QUIZ_KEY = "cruisecrew_quiz_scores_v1";

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>("home");
  const [selectedDivisionId, setSelectedDivisionId] = useState<DivisionId | null>(null);
  const [aiDivisionId, setAiDivisionId] = useState<DivisionId>("safety-deck");
  const [heroImgError, setHeroImgError] = useState(false);

  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STEPS_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [quizScores, setQuizScores] = useState<Partial<Record<DivisionId, number>>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_QUIZ_KEY);
      return saved ? (JSON.parse(saved) as Partial<Record<DivisionId, number>>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STEPS_KEY, JSON.stringify(completedSteps));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedSteps]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_QUIZ_KEY, JSON.stringify(quizScores));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizScores]);

  const totalSopModules = useMemo(
    () => CRUISE_DIVISIONS.reduce((acc, d) => acc + d.modules.length, 0),
    [],
  );

  const totalQuizQuestions = useMemo(
    () => CRUISE_DIVISIONS.reduce((acc, d) => acc + d.quiz.length, 0),
    [],
  );

  const totalStepsCount = useMemo(
    () =>
      CRUISE_DIVISIONS.reduce(
        (acc, d) => acc + d.modules.reduce((mAcc, m) => mAcc + m.steps.length, 0),
        0,
      ),
    [],
  );

  const completedStepsCount = useMemo(
    () =>
      CRUISE_DIVISIONS.reduce(
        (acc, d) =>
          acc +
          d.modules.reduce(
            (mAcc, m) => mAcc + m.steps.filter((s) => Boolean(completedSteps[s.id])).length,
            0,
          ),
        0,
      ),
    [completedSteps],
  );

  const overallReadinessPct = useMemo(() => {
    const stepWeight = totalStepsCount > 0 ? (completedStepsCount / totalStepsCount) * 60 : 0;
    const quizEntries = Object.values(quizScores).filter(
      (v): v is number => typeof v === "number",
    );
    const quizAvg =
      quizEntries.length > 0
        ? quizEntries.reduce((a, b) => a + b, 0) / CRUISE_DIVISIONS.length
        : 0;
    const quizWeight = (quizAvg / 100) * 40;
    return Math.round(stepWeight + quizWeight);
  }, [completedStepsCount, totalStepsCount, quizScores]);

  function handleNavigate(section: AppSection) {
    setActiveSection(section);
    if (section !== "divisions") {
      setSelectedDivisionId(null);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleOpenDivision(divisionId: DivisionId) {
    setSelectedDivisionId(divisionId);
    setActiveSection("divisions");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleOpenAiWithDivision(divisionId: DivisionId) {
    setAiDivisionId(divisionId);
    setActiveSection("ai-studio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleToggleStep(stepId: string) {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  }

  function handleSaveQuizScore(divisionId: DivisionId, score: number) {
    setQuizScores((prev) => ({
      ...prev,
      [divisionId]: score,
    }));
  }

  const activeDivision = selectedDivisionId
    ? CRUISE_DIVISIONS.find((d) => d.id === selectedDivisionId) ?? null
    : null;

  return (
    <div className="min-h-screen flex flex-col maritime-canvas text-[#0F172A]">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenAiMentor={() => handleOpenAiWithDivision(selectedDivisionId ?? "safety-deck")}
      />

      <main className="flex-1 pb-24 md:pb-12">
        {/* HOME VIEW */}
        {activeSection === "home" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10">
            {/* Hero 2-Column Split */}
            <section className="bg-white/95 backdrop-blur-sm border border-sky-200/80 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-6 bg-gradient-to-br from-white via-[#F6FAFF] to-[#EAF3FC]">
                <div className="space-y-4">
                  <div className="text-xs font-mono text-[#0284C7] font-semibold">
                    Akademi Pelatihan & Pedoman Kerja Kapal Pesiar
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0B1F3A] leading-[1.12] tracking-tight text-balance">
                    Siap Kerja di Kapal Pesiar Sesuai Standar Global
                  </h1>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    Pelajari pedoman kerja harian per divisi mulai dari{" "}
                    <span className="font-medium text-slate-800">Muster Drill</span>,{" "}
                    <span className="font-medium text-slate-800">Housekeeping</span>,{" "}
                    <span className="font-medium text-slate-800">Galley</span>, hingga{" "}
                    <span className="font-medium text-slate-800">Guest Service</span>, lengkap dengan
                    simulator SOP dan Mentor AI berbahasa Indonesia.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleNavigate("divisions")}
                    className="min-h-[44px] px-5 py-2.5 bg-[#0B1F3A] hover:bg-[#132E52] text-white text-sm font-medium rounded-xl inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Jelajahi 5 Divisi</span>
                  </button>

                  <a
                    href={FREE_GUIDE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-medium rounded-xl inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>Panduan Lengkap Gratis</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleOpenAiWithDivision("guest-service")}
                    className="min-h-[44px] px-4 py-2.5 bg-white hover:bg-sky-50 text-[#0B1F3A] border border-sky-200 text-sm font-medium rounded-xl inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MessageSquareText className="w-4 h-4 text-[#0284C7]" />
                    <span>Simulasi AI</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[320px] bg-[#0B1F3A]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Kapal pesiar modern berlayar di laut lepas saat matahari terbit"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="w-full h-full min-h-[240px] bg-gradient-to-br from-[#0B1F3A] to-[#0284C7] flex items-center justify-center text-white font-display font-semibold p-6">
                    CruiseCrew Academy
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4 text-white">
                  <div>
                    <div className="text-xs font-mono text-sky-200">
                      SOLAS · STCW · USPH Sanitation
                    </div>
                    <div className="font-display text-sm sm:text-base font-semibold mt-0.5">
                      Kurikulum Praktis Calon & Kru Aktif Indonesia
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Full-Width 4-Column Academy Metric Strip */}
            <section
              aria-label="Ringkasan kurikulum dan progres"
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
            >
              <div className="bg-white/90 backdrop-blur-sm border border-sky-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
                <div className="text-xs text-slate-500">Divisi Operasional</div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums mt-1">
                  {CRUISE_DIVISIONS.length}
                </div>
                <div className="text-xs text-slate-500 mt-1">Deck hingga Guest Service</div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm border border-sky-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
                <div className="text-xs text-slate-500">Pedoman Kerja SOP</div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums mt-1">
                  {totalSopModules} Modul
                </div>
                <div className="text-xs text-slate-500 mt-1">Checklist langkah per tugas</div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm border border-sky-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
                <div className="text-xs text-slate-500">Bank Soal Uji Kompetensi</div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tabular-nums mt-1">
                  {totalQuizQuestions} Soal
                </div>
                <div className="text-xs text-slate-500 mt-1">Studi kasus onboard nyata</div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm border border-sky-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
                <div className="text-xs text-slate-500">Kesiapan Belajar Anda</div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0284C7] tabular-nums mt-1">
                  {overallReadinessPct}%
                </div>
                <div className="text-xs text-slate-500 mt-1 tabular-nums">
                  {completedStepsCount}/{totalStepsCount} langkah SOP diceklis
                </div>
              </div>
            </section>

            {/* Featured Free Guide Cover Showcase */}
            <FreeGuideBanner />

            {/* Divisions Showcase (Asymmetric 2 + 3 Grid) */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-[#0B1F3A] tracking-tight">
                    Pedoman Kerja & Pelatihan Per Divisi
                  </h2>
                  <p className="text-sm text-slate-600">
                    Pilih divisi sesuai target posisi kontrak atau departemen tempat Anda bertugas saat ini.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigate("divisions")}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap self-start sm:self-auto cursor-pointer"
                >
                  <span>Lihat Semua Direktori</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {CRUISE_DIVISIONS.slice(0, 2).map((div) => (
                  <DivisionCard
                    key={div.id}
                    division={div}
                    completedSteps={completedSteps}
                    quizScore={quizScores[div.id]}
                    onSelect={() => handleOpenDivision(div.id)}
                  />
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {CRUISE_DIVISIONS.slice(2).map((div) => (
                  <DivisionCard
                    key={div.id}
                    division={div}
                    completedSteps={completedSteps}
                    quizScore={quizScores[div.id]}
                    onSelect={() => handleOpenDivision(div.id)}
                  />
                ))}
              </div>
            </section>

            {/* AI Training Banner */}
            <section className="bg-gradient-to-r from-[#0B1F3A] via-[#0F3159] to-[#0B4B75] text-white rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-sky-400/20">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-300">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Pelatihan Situasional Berbasis AI</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-balance">
                  Latih Wawancara User & Penanganan Tamu Sebelum Sign On
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  Gunakan Simulasi Roleplay AI untuk menguji cara Anda menghadapi tamu komplain,
                  inspeksi mendadak USPH di Galley, atau pertanyaan Hiring Manager kapal pesiar.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleOpenAiWithDivision("safety-deck")}
                  className="min-h-[44px] px-5 py-3 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                >
                  Mulai Simulasi AI
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate("glossary")}
                  className="min-h-[44px] px-5 py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                >
                  Buka Kamus Istilah
                </button>
              </div>
            </section>
          </div>
        )}

        {/* DIVISIONS DIRECTORY OR DETAIL WORKSPACE */}
        {activeSection === "divisions" && (
          <>
            {activeDivision ? (
              <DivisionDetailView
                division={activeDivision}
                completedSteps={completedSteps}
                quizScores={quizScores}
                onToggleStep={handleToggleStep}
                onSaveQuizScore={handleSaveQuizScore}
                onBack={() => setSelectedDivisionId(null)}
                onAskAiForDivision={handleOpenAiWithDivision}
              />
            ) : (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
                    Direktori Divisi Kapal Pesiar
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
                    Setiap divisi dilengkapi pedoman SOP langkah demi langkah, simulator parameter kerja interaktif, dan uji kompetensi.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {CRUISE_DIVISIONS.map((div) => (
                    <DivisionCard
                      key={div.id}
                      division={div}
                      completedSteps={completedSteps}
                      quizScore={quizScores[div.id]}
                      onSelect={() => handleOpenDivision(div.id)}
                    />
                  ))}
                </div>

                <FreeGuideBanner compact />
              </div>
            )}
          </>
        )}

        {/* AI STUDIO VIEW */}
        {activeSection === "ai-studio" && <AiMentorPanel initialDivisionId={aiDivisionId} />}

        {/* GLOSSARY VIEW */}
        {activeSection === "glossary" && <GlossaryView />}
      </main>

      <footer className="border-t border-sky-200/80 bg-white/85 backdrop-blur-sm pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <span className="font-medium text-[#0B1F3A]">
            CruiseCrew Academy · Pedoman Kerja & Pelatihan Kru Kapal Pesiar
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={FREE_GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0284C7] hover:text-[#0369A1] inline-flex items-center gap-1 underline underline-offset-4"
            >
              <span>Panduan Lengkap Gratis</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span className="hidden sm:inline text-slate-400" aria-hidden="true">
              ·
            </span>
            <span>SOLAS · STCW · USPH / VSP</span>
          </div>
        </div>
      </footer>

      <MobileNav activeSection={activeSection} onNavigate={handleNavigate} />
    </div>
  );
}
