import { Anchor, BookOpen, Compass, MessageSquareText } from "lucide-react";
import { AppSection } from "../types/cruise";

interface MobileNavProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

const MOBILE_TABS: {
  id: AppSection;
  label: string;
  Icon: typeof Anchor;
}[] = [
  { id: "home", label: "Beranda", Icon: Anchor },
  { id: "divisions", label: "Divisi", Icon: Compass },
  { id: "ai-studio", label: "Mentor AI", Icon: MessageSquareText },
  { id: "glossary", label: "Kamus", Icon: BookOpen },
];

export function MobileNav({ activeSection, onNavigate }: MobileNavProps) {
  return (
    <nav
      aria-label="Navigasi bawah seluler"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
    >
      <div className="grid grid-cols-4 h-14 items-center">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                isActive ? "text-[#0284C7]" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
              <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
