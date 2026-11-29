import { FormEvent, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquareText,
  Send,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { CRUISE_DIVISIONS } from "../data/cruiseCurriculum";
import { DivisionId, MentorChatMessage, RoleplayEvaluation } from "../types/cruise";

interface AiMentorPanelProps {
  initialDivisionId?: DivisionId;
}

type StudioMode = "mentor" | "roleplay";

export function AiMentorPanel({ initialDivisionId = "safety-deck" }: AiMentorPanelProps) {
  const [mode, setMode] = useState<StudioMode>("mentor");
  const [selectedDivId, setSelectedDivId] = useState<DivisionId>(initialDivisionId);
  const [crewLevel, setCrewLevel] = useState<"Calon Kru (First-Timer)" | "Kru Berpengalaman">(
    "Calon Kru (First-Timer)",
  );

  const currentDivision =
    CRUISE_DIVISIONS.find((d) => d.id === selectedDivId) ?? CRUISE_DIVISIONS[0];

  // Mentor Q&A state
  const [questionInput, setQuestionInput] = useState("");
  const [messages, setMessages] = useState<MentorChatMessage[]>([
    {
      id: "welcome-1",
      role: "assistant",
      content:
        "Selamat datang di Mentor AI CruiseCrew Academy. Pilih divisi kerja Anda di atas, lalu tanyakan prosedur SOP, standar inspeksi USPH/STCW, atau kalimat bahasa Inggris untuk situasi onboard.",
      timestamp: "Siap membantu",
    },
  ]);
  const [mentorLoading, setMentorLoading] = useState(false);
  const [mentorError, setMentorError] = useState<string | null>(null);

  // Roleplay state
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState<number>(0);
  const [roleplayInput, setRoleplayInput] = useState("");
  const [roleplayLoading, setRoleplayLoading] = useState(false);
  const [roleplayError, setRoleplayError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<RoleplayEvaluation | null>(null);

  const activeScenario =
    currentDivision.scenarios[selectedScenarioIdx] ?? currentDivision.scenarios[0];

  function handleSelectDivision(id: DivisionId) {
    setSelectedDivId(id);
    setSelectedScenarioIdx(0);
    setEvaluation(null);
    setRoleplayError(null);
  }

  async function submitMentorQuestion(promptText: string) {
    const trimmed = promptText.trim();
    if (!trimmed || mentorLoading) return;

    const userMsg: MentorChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setQuestionInput("");
    setMentorError(null);
    setMentorLoading(true);

    try {
      const res = await fetch("/api/ai/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          divisionTitle: currentDivision.title,
          crewLevel,
          question: trimmed,
          history: nextMessages.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menghubungi Mentor AI.");
      }

      const aiMsg: MentorChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: data.answer,
        timestamp: new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: unknown) {
      setMentorError(
        err instanceof Error ? err.message : "Terjadi gangguan koneksi ke server AI.",
      );
    } finally {
      setMentorLoading(false);
    }
  }

  function handleMentorFormSubmit(e: FormEvent) {
    e.preventDefault();
    submitMentorQuestion(questionInput);
  }

  async function handleRoleplaySubmit(e: FormEvent) {
    e.preventDefault();
    if (!roleplayInput.trim() || roleplayLoading) return;

    setRoleplayLoading(true);
    setRoleplayError(null);

    try {
      const res = await fetch("/api/ai/roleplay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          divisionTitle: currentDivision.title,
          scenarioTitle: activeScenario.title,
          scenarioPrompt: `${activeScenario.context} ${activeScenario.openingPrompt}`,
          mode: activeScenario.mode,
          userResponse: roleplayInput.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal memproses evaluasi roleplay.");
      }

      setEvaluation(data as RoleplayEvaluation);
    } catch (err: unknown) {
      setRoleplayError(
        err instanceof Error ? err.message : "Gagal terhubung ke layanan evaluasi AI.",
      );
    } finally {
      setRoleplayLoading(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Studio Heading + Segmented Mode Control */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
            Pusat Pelatihan & Simulasi AI
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Konsultasikan SOP operasional kapal pesiar atau latih respons Anda menghadapi tamu, auditor USPH, dan pewawancara kru.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start md:self-auto">
          <button
            type="button"
            onClick={() => setMode("mentor")}
            className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              mode === "mentor"
                ? "bg-white text-[#0B1F3A] shadow-sm"
                : "text-slate-600 hover:text-[#0B1F3A]"
            }`}
          >
            <MessageSquareText className="w-4 h-4" />
            <span>Tanya Mentor AI</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("roleplay")}
            className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              mode === "roleplay"
                ? "bg-white text-[#0B1F3A] shadow-sm"
                : "text-slate-600 hover:text-[#0B1F3A]"
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>Simulasi Roleplay</span>
          </button>
        </div>
      </div>

      {/* Division Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {CRUISE_DIVISIONS.map((div) => {
            const active = div.id === selectedDivId;
            return (
              <button
                key={div.id}
                type="button"
                onClick={() => handleSelectDivision(div.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-[#0B1F3A] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {div.code}. {div.title}
              </button>
            );
          })}
        </div>

        {mode === "mentor" && (
          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="crew-level-select" className="text-xs font-medium text-slate-500 whitespace-nowrap">
              Profil Kru:
            </label>
            <select
              id="crew-level-select"
              value={crewLevel}
              onChange={(e) =>
                setCrewLevel(e.target.value as "Calon Kru (First-Timer)" | "Kru Berpengalaman")
              }
              className="min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            >
              <option value="Calon Kru (First-Timer)">Calon Kru (First-Timer)</option>
              <option value="Kru Berpengalaman">Kru Berpengalaman</option>
            </select>
          </div>
        )}
      </div>

      {/* MODE 1: Mentor AI Chat */}
      {mode === "mentor" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Starter Prompts Column */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div>
              <div className="text-xs font-mono text-slate-500">Topik Rekomendasi</div>
              <h2 className="font-display text-base font-semibold text-[#0B1F3A] mt-0.5">
                {currentDivision.title}
              </h2>
            </div>

            <div className="space-y-2">
              {currentDivision.starterQuestions.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={mentorLoading}
                  onClick={() => submitMentorQuestion(q)}
                  className="w-full min-h-[44px] text-left p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-200 text-xs sm:text-sm text-slate-700 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
              Istilah industri seperti <span className="font-medium text-slate-700">Muster Drill</span>,{" "}
              <span className="font-medium text-slate-700">USPH</span>, dan{" "}
              <span className="font-medium text-slate-700">Galley</span> tetap dipertahankan sesuai komunikasi kerja di kapal.
            </div>
          </aside>

          {/* Chat Thread Column */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl flex flex-col min-h-[480px] max-h-[680px]">
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-[#0B1F3A] text-white"
                        : "bg-slate-50 border border-slate-200 text-slate-800"
                    }`}
                  >
                    {msg.content}
                  </div>
                  <span className="text-[11px] text-slate-400 mt-1 px-1 tabular-nums">
                    {msg.role === "user" ? "Anda" : "Mentor AI"} · {msg.timestamp}
                  </span>
                </div>
              ))}

              {mentorLoading && (
                <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 w-fit">
                  <Loader2 className="w-4 h-4 animate-spin text-[#0284C7]" />
                  <span>Menyusun panduan operasional...</span>
                </div>
              )}

              {mentorError && (
                <div className="flex items-start gap-2.5 text-sm text-red-900 bg-red-50 border border-red-200 rounded-xl p-3.5">
                  <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                  <span>{mentorError}</span>
                </div>
              )}
            </div>

            <form
              onSubmit={handleMentorFormSubmit}
              className="p-3 sm:p-4 border-t border-slate-200 flex items-center gap-2.5 bg-white rounded-b-2xl"
            >
              <input
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                placeholder={`Tanya SOP ${currentDivision.title} atau tips wawancara...`}
                className="flex-1 min-h-[44px] px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              />
              <button
                type="submit"
                disabled={mentorLoading || !questionInput.trim()}
                className="min-h-[44px] px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] disabled:bg-slate-300 text-white text-sm font-medium rounded-xl inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Kirim</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODE 2: AI Roleplay & Interview Evaluator */}
      {mode === "roleplay" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Scenario Selector & Prompt */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-mono text-slate-500">Pilih Skenario Divisi</div>
              <div className="grid grid-cols-1 gap-2">
                {currentDivision.scenarios.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      setSelectedScenarioIdx(idx);
                      setEvaluation(null);
                      setRoleplayError(null);
                    }}
                    className={`min-h-[48px] text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      selectedScenarioIdx === idx
                        ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                        : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <div className="text-[11px] font-mono opacity-80">
                      {sc.mode === "interview" ? "Simulasi Wawancara" : "Simulasi Lapangan"}
                    </div>
                    <div className="text-sm font-semibold mt-0.5">{sc.title}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-semibold text-slate-500">Situasi & Dialog Awal</div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeScenario.context}
              </p>
              <div className="bg-white border border-slate-200 rounded-lg p-3.5 text-sm font-medium text-[#0B1F3A] leading-relaxed">
                {activeScenario.openingPrompt}
              </div>
            </div>
          </div>

          {/* User Response & Structured Evaluation */}
          <div className="lg:col-span-7 space-y-5">
            <form
              onSubmit={handleRoleplaySubmit}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <label
                  htmlFor="roleplay-response"
                  className="font-display text-base font-semibold text-[#0B1F3A]"
                >
                  Jawaban / Tindakan Anda
                </label>
                <span className="text-xs text-slate-500">Boleh Bahasa Indonesia atau Inggris</span>
              </div>

              <textarea
                id="roleplay-response"
                rows={4}
                value={roleplayInput}
                onChange={(e) => setRoleplayInput(e.target.value)}
                placeholder="Contoh: Saya akan tersenyum tenang, meminta maaf atas keterlambatan koper, menghubungi Housekeeping/Luggage Team segera, dan berjanji menghubungi kabin tamu dalam 15 menit..."
                className="w-full p-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              />

              {roleplayError && (
                <div className="flex items-start gap-2 text-sm text-red-900 bg-red-50 border border-red-200 rounded-xl p-3">
                  <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                  <span>{roleplayError}</span>
                </div>
              )}

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  disabled={roleplayLoading || roleplayInput.trim().length < 5}
                  className="min-h-[44px] px-5 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] disabled:bg-slate-300 text-white text-sm font-medium rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  {roleplayLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Mengevaluasi SOP...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Evaluasi Jawaban</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {evaluation && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0" />
                    <div>
                      <div className="text-xs text-slate-500">Status Kesiapan</div>
                      <div className="font-display text-base font-bold text-[#0B1F3A]">
                        {evaluation.readinessLevel}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Skor Kepatuhan SOP</div>
                    <div className="font-mono text-2xl font-bold text-[#0284C7] tabular-nums">
                      {evaluation.scorePercent}/100
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
                  <div className="text-xs font-medium text-slate-500">
                    Reaksi Lawan Bicara (Tamu / Pewawancara)
                  </div>
                  <p className="text-sm text-[#0B1F3A] font-medium leading-relaxed">
                    "{evaluation.counterpartReply}"
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2">
                    <div className="font-semibold text-emerald-900">Poin Sudah Tepat</div>
                    <ul className="space-y-1.5 text-emerald-950/90">
                      {evaluation.strengths.map((s, i) => (
                        <li key={i}>• {s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 space-y-2">
                    <div className="font-semibold text-amber-900">Saran Perbaikan SOP</div>
                    <ul className="space-y-1.5 text-amber-950/90">
                      {evaluation.improvements.map((imp, i) => (
                        <li key={i}>• {imp}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#0B1F3A] text-white rounded-xl p-4 space-y-1">
                  <div className="text-xs text-sky-200">Rekomendasi Kalimat Standar Onboard</div>
                  <p className="text-sm font-medium leading-relaxed">
                    {evaluation.recommendedPhrase}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
