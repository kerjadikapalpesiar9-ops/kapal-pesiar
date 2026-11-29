import { AppSection } from "../types/cruise";

interface HeaderProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  onOpenAiMentor: () => void;
}

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: "home", label: "Beranda" },
  { id: "divisions", label: "Divisi & SOP" },
  { id: "ai-studio", label: "Mentor AI" },
  { id: "glossary", label: "Kamus Kru" },
];

export function Header({ activeSection, onNavigate, onOpenAiMentor }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-sky-200/80">
      {/* Desktop 3-Zone Top Bar (md and up) */}
      <div className="hidden md:flex max-w-7xl mx-auto h-16 px-6 lg:px-8 items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="font-display text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-md px-1"
        >
          CruiseCrew Academy
        </button>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav className="flex items-center gap-7" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded ${
                  isActive
                    ? "text-[#0B1F3A]"
                    : "text-slate-600 hover:text-[#0B1F3A]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#0284C7]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenAiMentor}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
          >
            Tanya Mentor AI
          </button>
        </div>
      </div>

      {/* Compact Mobile Top App Bar (< md): 52px height to respect <=15% sticky budget */}
      <div className="flex md:hidden h-[52px] px-4 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="font-display text-base font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 truncate"
        >
          CruiseCrew Academy
        </button>

        <button
          type="button"
          onClick={onOpenAiMentor}
          className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          Mentor AI
        </button>
      </div>
    </header>
  );
}
