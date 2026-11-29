import { useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  MessageSquareText,
  RotateCcw,
  Sliders,
  XCircle,
} from "lucide-react";
import { CruiseDivision, DivisionId } from "../types/cruise";
import { DivisionSimulator } from "./DivisionSimulator";
import { FreeGuideBanner } from "./FreeGuideBanner";

interface DivisionDetailViewProps {
  division: CruiseDivision;
  completedSteps: Record<string, boolean>;
  quizScores: Partial<Record<DivisionId, number>>;
  onToggleStep: (stepId: string) => void;
  onSaveQuizScore: (divisionId: DivisionId, score: number) => void;
  onBack: () => void;
  onAskAiForDivision: (divisionId: DivisionId) => void;
}

type DivisionTab = "sop" | "simulator" | "quiz";

export function DivisionDetailView({
  division,
  completedSteps,
  quizScores,
  onToggleStep,
  onSaveQuizScore,
  onBack,
  onAskAiForDivision,
}: DivisionDetailViewProps) {
  const [activeTab, setActiveTab] = useState<DivisionTab>("sop");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [imgError, setImgError] = useState(false);

  const totalSteps = division.modules.reduce((acc, m) => acc + m.steps.length, 0);
  const doneSteps = division.modules.reduce(
    (acc, m) => acc + m.steps.filter((s) => Boolean(completedSteps[s.id])).length,
    0,
  );
  const sopProgress = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  const answeredCount = division.quiz.filter((q) => selectedAnswers[q.id] !== undefined).length;
  const correctCount = division.quiz.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex,
  ).length;
  const savedScore = quizScores[division.id];

  function handleSubmitQuiz() {
    setQuizSubmitted(true);
    const pct = Math.round((correctCount / division.quiz.length) * 100);
    onSaveQuizScore(division.id, pct);
  }

  function handleResetQuiz() {
    setSelectedAnswers({});
    setQuizSubmitted(false);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Top Breadcrumb & Action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Divisi</span>
        </button>

        <button
          type="button"
          onClick={() => onAskAiForDivision(division.id)}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
        >
          <MessageSquareText className="w-4 h-4" />
          <span>Tanya Mentor AI Divisi Ini</span>
        </button>
      </div>

      {/* Division Hero Banner (2-col balanced split on desktop) */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="text-xs font-mono text-slate-500 flex flex-wrap items-center gap-2">
              <span>Divisi {division.code}</span>
              <span aria-hidden="true">·</span>
              <span>{division.keyStandards.join(" / ")}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight text-balance">
              {division.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {division.overview}
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="text-xs font-medium text-slate-500">
              Posisi Jabatan Terkait: <span className="text-slate-800">{division.roles.join(" · ")}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1">
              <div>
                <div className="text-xs text-slate-500">Progres SOP</div>
                <div className="font-mono text-xl font-semibold text-[#0B1F3A] tabular-nums">
                  {sopProgress}%{" "}
                  <span className="text-xs font-normal text-slate-500">
                    ({doneSteps}/{totalSteps})
                  </span>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Skor Uji Kompetensi</div>
                <div className="font-mono text-xl font-semibold text-[#0B1F3A] tabular-nums">
                  {savedScore !== undefined ? `${savedScore}%` : "Belum diuji"}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-xs text-slate-500">Modul Aktif</div>
                <div className="font-mono text-xl font-semibold text-[#0B1F3A] tabular-nums">
                  {division.modules.length} SOP
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] bg-slate-100">
          {!imgError ? (
            <img
              src={division.imagePath}
              alt={division.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          ) : (
            <div className="w-full h-full min-h-[220px] flex items-center justify-center bg-[#0B1F3A] text-white p-6 text-center font-display font-semibold">
              {division.title}
            </div>
          )}
        </div>
      </section>

      {/* Segmented Workspace Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab("sop")}
          className={`min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "sop"
              ? "bg-white text-[#0B1F3A] shadow-sm"
              : "text-slate-600 hover:text-[#0B1F3A]"
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>Pedoman SOP ({division.modules.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("simulator")}
          className={`min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "simulator"
              ? "bg-white text-[#0B1F3A] shadow-sm"
              : "text-slate-600 hover:text-[#0B1F3A]"
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Simulasi Interaktif</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("quiz")}
          className={`min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "quiz"
              ? "bg-white text-[#0B1F3A] shadow-sm"
              : "text-slate-600 hover:text-[#0B1F3A]"
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Uji Kompetensi ({division.quiz.length} Soal)</span>
        </button>
      </div>

      {/* Tab Content 1: SOP Modules */}
      {activeTab === "sop" && (
        <div className="space-y-6">
          {division.modules.map((mod) => {
            const modDoneCount = mod.steps.filter((s) => Boolean(completedSteps[s.id])).length;
            return (
              <article
                key={mod.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-5 border-b border-slate-100">
                  <div className="space-y-1.5">
                    <div className="text-xs font-mono text-slate-500 flex flex-wrap items-center gap-2">
                      <span>{mod.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.standardRef}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{mod.durationMinutes} menit baca</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                      {mod.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                      {mod.summary}
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 shrink-0">
                    <div className="text-xs text-slate-500">{mod.criticalMetricLabel}</div>
                    <div className="font-mono text-base font-semibold text-[#0284C7] tabular-nums mt-0.5">
                      {mod.criticalMetricValue}
                    </div>
                  </div>
                </div>

                {/* Interactive Checklist Steps */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                    <span>Checklist Langkah Kerja Standar</span>
                    <span className="font-mono tabular-nums">
                      {modDoneCount}/{mod.steps.length} Selesai
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                    {mod.steps.map((step, idx) => {
                      const checked = Boolean(completedSteps[step.id]);
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => onToggleStep(step.id)}
                          className={`w-full min-h-[56px] p-4 flex items-start gap-3.5 text-left transition-colors cursor-pointer ${
                            checked ? "bg-sky-50/50" : "bg-white hover:bg-slate-50"
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? "bg-[#0284C7] border-[#0284C7] text-white"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                          </span>
                          <div className="space-y-1">
                            <div
                              className={`text-sm font-semibold ${
                                checked ? "text-[#0B1F3A]" : "text-slate-900"
                              }`}
                            >
                              {String(idx + 1).padStart(2, "0")}. {step.label}
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Do & Don't Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>Wajib Dilakukan (Do)</span>
                    </div>
                    <ul className="space-y-2 text-sm text-emerald-950/90">
                      {mod.doList.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-red-50/50 border border-red-200/80 rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-red-900">
                      <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                      <span>Dilarang Keras (Don't)</span>
                    </div>
                    <ul className="space-y-2 text-sm text-red-950/90">
                      {mod.dontList.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Onboard English Phrases */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="text-xs font-semibold text-slate-700">
                    Frasa Komunikasi Bahasa Inggris Siap Pakai
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {mod.keyPhrases.map((phrase, idx) => (
                      <div key={idx} className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
                        <p className="text-sm font-semibold text-[#0B1F3A]">"{phrase.english}"</p>
                        <p className="text-xs text-slate-600">{phrase.indonesian}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Tab Content 2: Interactive Simulator */}
      {activeTab === "simulator" && (
        <div className="space-y-6">
          <DivisionSimulator divisionId={division.id} />

          <div className="bg-[#0B1F3A] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-lg font-semibold">
                Ingin Latihan Roleplay Skenario Nyata Bersama AI?
              </h3>
              <p className="text-sm text-slate-300">
                Uji kemampuan bahasa Inggris dan pengambilan keputusan SOP Anda pada simulator wawancara & penanganan tamu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onAskAiForDivision(division.id)}
              className="min-h-[44px] px-5 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Buka Simulasi AI
            </button>
          </div>
        </div>
      )}

      {/* Tab Content 3: Competency Quiz */}
      {activeTab === "quiz" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                Uji Kompetensi: {division.title}
              </h2>
              <p className="text-sm text-slate-600">
                Jawab seluruh {division.quiz.length} studi kasus operasional di bawah ini untuk mengukur kesiapan tugas Anda.
              </p>
            </div>
            {quizSubmitted && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-right">
                <div className="text-xs text-slate-500">Nilai Akhir</div>
                <div className="font-mono text-xl font-bold text-[#0284C7] tabular-nums">
                  {Math.round((correctCount / division.quiz.length) * 100)}% ({correctCount}/
                  {division.quiz.length})
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {division.quiz.map((q, qIdx) => {
              const userChoice = selectedAnswers[q.id];
              return (
                <div key={q.id} className="space-y-3 pb-5 border-b border-slate-100 last:border-none last:pb-0">
                  <p className="font-display text-base font-semibold text-[#0B1F3A]">
                    {String(qIdx + 1).padStart(2, "0")}. {q.question}
                  </p>

                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = userChoice === oIdx;
                      const isCorrect = q.correctIndex === oIdx;

                      let btnStyle =
                        "bg-white border-slate-200 text-slate-700 hover:bg-slate-50";

                      if (quizSubmitted) {
                        if (isCorrect) {
                          btnStyle =
                            "bg-emerald-50 border-emerald-500 text-emerald-950 font-medium";
                        } else if (isSelected && !isCorrect) {
                          btnStyle = "bg-red-50 border-red-400 text-red-900";
                        }
                      } else if (isSelected) {
                        btnStyle =
                          "bg-sky-50 border-[#0284C7] text-[#0B1F3A] font-medium";
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                          }
                          className={`min-h-[44px] w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 ${
                            quizSubmitted ? "cursor-default" : "cursor-pointer"
                          } ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {quizSubmitted && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {quizSubmitted && isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <span className="font-semibold text-[#0B1F3A]">Pembahasan SOP: </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              Terjawab: {answeredCount}/{division.quiz.length} soal
            </span>

            {!quizSubmitted ? (
              <button
                type="button"
                disabled={answeredCount < division.quiz.length}
                onClick={handleSubmitQuiz}
                className="min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-[#0B1F3A] hover:bg-[#132E52] disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Periksa Jawaban & Simpan Skor
              </button>
            ) : (
              <button
                type="button"
                onClick={handleResetQuiz}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Uji Kompetensi</span>
              </button>
            )}
          </div>
        </div>
      )}

      <FreeGuideBanner compact />
    </div>
  );
}
