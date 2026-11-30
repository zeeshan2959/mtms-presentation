import {
  VIEW_MODES,
  usePresentationMode,
} from "../../context/PresentationModeContext";

export default function TopVariantTabs() {
  const {
    viewMode,
    setViewMode,
    currentIndex,
    totalSlides,
  } = usePresentationMode();

  const isPresentationView = viewMode === VIEW_MODES.PRESENTATION;
  const isSimpleView = viewMode === VIEW_MODES.SIMPLE;
  const progressPercent = ((currentIndex + 1) / Math.max(1, totalSlides)) * 100;

  return (
    <header className="relative z-50 flex-shrink-0 w-full min-h-12 px-3 sm:px-6 py-1.5 lg:py-0 flex items-center justify-between gap-3 bg-[#060c18]/75 backdrop-blur-xl border-b border-white/10 select-none">
      {/* Left: Compact Brand Mark */}
      <div className="hidden md:flex items-center gap-2.5 min-w-0">
        <img
          src="/Logo.svg"
          alt="MTMS Engineering"
          className="h-4 w-auto object-contain brightness-110 opacity-90"
        />
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 border-l border-white/15 pl-2.5">
          Deck
        </span>
      </div>

      {/* Center: Two Modes — Presentation Mode & Simple Mode */}
      <nav
        role="tablist"
        aria-label="Presentation Modes"
        className="mx-auto md:mx-0 inline-flex items-center gap-1 p-1 rounded-full bg-slate-900/90 border border-white/15 shadow-lg shadow-black/40"
      >
        <button
          type="button"
          role="tab"
          aria-selected={isPresentationView}
          onClick={() => setViewMode(VIEW_MODES.PRESENTATION)}
          title="Animated & step-by-step presentation mode"
          className={`flex items-center gap-1.5 px-2.5 sm:px-4 py-1 rounded-full text-[11px] sm:text-[12.5px] font-medium tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
            isPresentationView
              ? "bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-semibold shadow-[0_0_16px_rgba(34,211,238,0.35)]"
              : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
          }`}
        >
          <svg
            className="w-3.5 h-3.5 flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="6 3 20 12 6 21 6 3" />
          </svg>
          <span>Presentation Mode</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={isSimpleView}
          onClick={() => setViewMode(VIEW_MODES.SIMPLE)}
          title="Click-by-click mode: reveal content one by one on click"
          className={`flex items-center gap-1.5 px-2.5 sm:px-4 py-1 rounded-full text-[11px] sm:text-[12.5px] font-medium tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
            isSimpleView
              ? "bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-semibold shadow-[0_0_16px_rgba(34,211,238,0.35)]"
              : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
          }`}
        >
          <svg
            className="w-3.5 h-3.5 flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="6" rx="1.5" />
            <rect x="3" y="14" width="18" height="6" rx="1.5" />
          </svg>
          <span>Simple Mode</span>
        </button>
      </nav>

      {/* Right: Slide Counter */}
      <div className="hidden md:flex items-center gap-2.5">
        <span
          className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10.5px] ${
            isPresentationView
              ? "bg-cyan-500/15 border-cyan-400/35 text-cyan-300"
              : "bg-white/5 border-white/15 text-slate-300"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isPresentationView ? "bg-cyan-400" : "bg-slate-400"
            }`}
          />
          <span>{isPresentationView ? "PRESENTATION" : "SIMPLE"}</span>
        </span>

        <span className="text-slate-400 tabular-nums font-mono text-[11px]">
          <span className="text-cyan-300 font-semibold">
            {String(currentIndex + 1).padStart(2, "0")}
          </span>
          <span className="text-slate-600 mx-0.5">/</span>
          <span>{String(totalSlides).padStart(2, "0")}</span>
        </span>
      </div>

      {/* Integrated Bottom Slide Progress Hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}
