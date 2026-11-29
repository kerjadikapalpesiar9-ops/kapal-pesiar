import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CruiseDivision } from "../types/cruise";

interface DivisionCardProps {
  division: CruiseDivision;
  completedSteps: Record<string, boolean>;
  quizScore?: number;
  onSelect: () => void;
}

export function DivisionCard({
  division,
  completedSteps,
  quizScore,
  onSelect,
}: DivisionCardProps) {
  const [imgError, setImgError] = useState(false);

  const totalSteps = division.modules.reduce((acc, m) => acc + m.steps.length, 0);
  const doneSteps = division.modules.reduce(
    (acc, m) => acc + m.steps.filter((s) => Boolean(completedSteps[s.id])).length,
    0,
  );
  const sopPct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group bg-white border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden text-left flex flex-col justify-between transition-all duration-150 hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
    >
      <div>
        <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden relative">
          {!imgError ? (
            <img
              src={division.imagePath}
              alt={division.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#0B1F3A] text-white font-display font-semibold p-4 text-center">
              {division.title}
            </div>
          )}
        </div>

        <div className="p-5 space-y-2.5">
          {/* Clean unboxed metadata with typographic separator */}
          <div className="text-xs font-mono text-slate-500 flex flex-wrap items-center gap-1.5">
            <span>Divisi {division.code}</span>
            <span aria-hidden="true">·</span>
            <span>{division.keyStandards.slice(0, 2).join(" / ")}</span>
          </div>

          <h3 className="font-display text-lg font-bold text-[#0B1F3A] group-hover:text-[#0284C7] transition-colors">
            {division.title}
          </h3>

          <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
            {division.subtitle}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
        <div className="text-xs text-slate-500 font-mono tabular-nums">
          SOP {sopPct}%
          {quizScore !== undefined && (
            <>
              <span aria-hidden="true"> · </span>
              <span>Ujian {quizScore}%</span>
            </>
          )}
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] whitespace-nowrap">
          <span>Pelajari</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </button>
  );
}
