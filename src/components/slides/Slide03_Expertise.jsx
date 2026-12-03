import { useState, useEffect, useCallback } from "react";
import Reveal from "../ui/Reveal";

function GlobeIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

// 13 Capabilities aligned edge-to-edge along the 5-column serpentine circuit
const CAPABILITIES = [
  // --- Row 1 (Left to Right: Cards 1 - 5) ---
  {
    id: "cad-modelling",
    step: 1,
    title: "CAD Modelling",
    description:
      "Creating accurate 3D models that define product geometry and design intent.",
    col: 1,
    row: 1,
    x: 8.75,
    y: 16.67,
    slideDirection: "left",
  },
  {
    id: "technical-documentation",
    step: 2,
    title: "Technical Documentation",
    description:
      "Creating standardized reports, drawings, and compliance documents for release",
    col: 2,
    row: 1,
    x: 29.375,
    y: 16.67,
    slideDirection: "left",
  },
  {
    id: "tooling-feasibility",
    step: 3,
    title: "Tooling Feasibility",
    description:
      "Assessing manufacturability and tooling compatibility early in the design stage",
    col: 3,
    row: 1,
    x: 50.0,
    y: 16.67,
    slideDirection: "left",
  },
  {
    id: "plm-dmu-structuring",
    step: 4,
    title: "PLM/DMU Structuring",
    description:
      "Organizing digital data and mock-ups for traceability and spatial validation",
    col: 4,
    row: 1,
    x: 70.625,
    y: 16.67,
    slideDirection: "left",
  },
  {
    id: "packaging-studies",
    step: 5,
    title: "Packaging Studies",
    description:
      "Evaluating space utilization, fitment, and serviceability across assemblies",
    col: 5,
    row: 1,
    x: 91.25,
    y: 16.67,
    slideDirection: "left",
  },

  // --- Row 2 (Right to Left: Cards 6 - 10) ---
  {
    id: "assembly-interface-studies",
    step: 6,
    title: "Assembly & Interface Studies",
    description:
      "Ensuring smooth integration and interaction between components and subsystems",
    col: 5,
    row: 2,
    x: 91.25,
    y: 50.0,
    slideDirection: "top",
  },
  {
    id: "design-validation",
    step: 7,
    title: "Design Validation",
    description:
      "Verifying designs against performance, safety, and compliance requirements",
    col: 4,
    row: 2,
    x: 70.625,
    y: 50.0,
    slideDirection: "right",
  },
  {
    id: "process-validation",
    step: 8,
    title: "Process Validation",
    description:
      "Ensuring processes meet quality and reliability targets before release",
    col: 3,
    row: 2,
    x: 50.0,
    y: 50.0,
    slideDirection: "right",
  },
  {
    id: "dfmea-pfmea-execution",
    step: 9,
    title: "DFMEA/PFMEA Execution",
    description:
      "Identifying and mitigating potential failure modes early in design and process",
    col: 2,
    row: 2,
    x: 29.375,
    y: 50.0,
    slideDirection: "right",
  },
  {
    id: "change-management",
    step: 10,
    title: "Change Management",
    description:
      "Executing controlled engineering change processes within PLM ecosystems",
    col: 1,
    row: 2,
    x: 8.75,
    y: 50.0,
    slideDirection: "right",
  },

  // --- Row 3 (Left to Right: Cards 11 - 13) ---
  {
    id: "supplier-quality-coordination",
    step: 11,
    title: "Supplier Quality Coordination",
    description: "Working with suppliers to meet specifications and standards",
    col: 1,
    row: 3,
    x: 8.75,
    y: 83.33,
    slideDirection: "top",
  },
  {
    id: "rcca",
    step: 12,
    title: "Root Cause & Corrective Action (RCCA)",
    description: "Analysing issues and implementing effective solutions",
    col: 2,
    row: 3,
    x: 29.375,
    y: 83.33,
    slideDirection: "left",
  },
  {
    id: "cae-simulation-support",
    step: 13,
    title: "CAE/Simulation Support",
    description:
      "Assisting with structural, thermal, and kinematic simulations to validate performance",
    col: 3,
    row: 3,
    x: 50.0,
    y: 83.33,
    slideDirection: "left",
  },
];

const TOTAL_CAPABILITIES = CAPABILITIES.length;

const EXPERTISE_CARD_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.28), transparent 46%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.22), transparent 48%), linear-gradient(140deg, rgba(255,255,255,0.18), rgba(9,22,38,0.78) 52%, rgba(20,68,87,0.64))",
  backdropFilter: "blur(14px) saturate(155%)",
  WebkitBackdropFilter: "blur(14px) saturate(155%)",
};

function CapabilityCard({ card, isCurrent, showStepBadge = false }) {
  return (
    <div
      style={EXPERTISE_CARD_STYLE}
      className={`group relative px-4 py-5 rounded-[16px] overflow-hidden transition-all duration-300 h-full ${
        isCurrent
          ? "border border-cyan-300/85 shadow-[0_0_24px_rgba(34,211,238,0.38),0_20px_50px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.35)] ring-1 ring-cyan-400/60 scale-[1.01] lg:scale-[1.02]"
          : "border border-white/30 hover:border-cyan-300/70 shadow-[0_20px_50px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(112,210,227,0.12)] hover:scale-[1.01] lg:hover:scale-[1.02]"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 z-0 h-px bg-gradient-to-r from-transparent via-white/65 group-hover:via-cyan-200/90 to-transparent transition-colors"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 z-0 h-24 w-24 rounded-full bg-[#55b6c8]/20 blur-2xl transition-transform duration-700 group-hover:scale-125"
      />

      {showStepBadge && (
        <div className="relative z-10 flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-mono font-bold text-cyan-300 px-1.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/25 tabular-nums">
            {String(card.step).padStart(2, "0")}
          </span>
        </div>
      )}

      <h3 className="relative z-10 text-sm sm:text-[16px] lg:text-[16px] font-bold font-daminga text-white tracking-tight leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]">
        {card.title}
      </h3>

      <p className="relative z-10 mt-1.5 text-xs sm:text-[11.5px] lg:text-[12px] text-white/85 leading-snug font-[Poppins,sans-serif]">
        {card.description}
      </p>
    </div>
  );
}

export default function Slide03_Expertise(props) {
  return (
    <Slide03ExpertiseContent
      key={`${props.slideIndex ?? "our-expertise"}-${props.isSimpleMode ? "simple" : "pres"}`}
      {...props}
    />
  );
}

function Slide03ExpertiseContent({
  registerSubStep,
  onNext,
  onGoTo,
  totalSlides,
  isSimpleMode = false,
}) {
  // Presentation Mode: auto-reveals 0 -> 13. Simple Mode: starts at 1 and reveals 1-by-1 on clicks.
  const [visibleCount, setVisibleCount] = useState(() =>
    isSimpleMode ? 1 : 0,
  );
  const [isAutoSequencing, setIsAutoSequencing] = useState(true);
  const allRevealed = visibleCount >= TOTAL_CAPABILITIES;

  const serpentinePath = `
    M 87.5 76.7
    L 880.5 76.7
    A 32 32 0 0 1 912.5 108.7
    L 912.5 198
    A 32 32 0 0 1 880.5 230
    L 119.5 230
    A 32 32 0 0 0 87.5 262
    L 87.5 351.3
    A 32 32 0 0 0 119.5 383.3
    L 500.0 383.3
  `
    .replace(/\s+/g, " ")
    .trim();

  // Automatic 1-by-1 reveal of all 13 capabilities along the serpentine flow in Presentation Mode
  useEffect(() => {
    if (isSimpleMode || !isAutoSequencing || visibleCount >= TOTAL_CAPABILITIES)
      return;

    const delayMs = visibleCount === 0 ? 220 : 260;
    const timer = setTimeout(() => {
      setVisibleCount((c) => Math.min(TOTAL_CAPABILITIES, c + 1));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [isSimpleMode, isAutoSequencing, visibleCount]);

  // Register sub-steps with PresentationViewer
  useEffect(() => {
    if (!registerSubStep) return;
    if (isSimpleMode) {
      return registerSubStep({
        canNext: () => visibleCount < TOTAL_CAPABILITIES,
        next: () => setVisibleCount((c) => Math.min(TOTAL_CAPABILITIES, c + 1)),
        canPrev: () => visibleCount > 1,
        prev: () => setVisibleCount((c) => Math.max(1, c - 1)),
      });
    }

    if (visibleCount >= TOTAL_CAPABILITIES) {
      return registerSubStep({
        canNext: () => false,
        next: () => onNext?.(),
        canPrev: () => false,
        prev: () => {},
      });
    }
    return registerSubStep({
      canNext: () => true,
      next: () => {
        setIsAutoSequencing(false);
        setVisibleCount(TOTAL_CAPABILITIES);
      },
      canPrev: () => false,
      prev: () => {},
    });
  }, [registerSubStep, visibleCount, isSimpleMode, onNext]);

  const showAllCapabilities = useCallback((e) => {
    e?.stopPropagation?.();
    setIsAutoSequencing(false);
    setVisibleCount(TOTAL_CAPABILITIES);
  }, []);

  const replayCapabilities = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setVisibleCount(isSimpleMode ? 1 : 0);
      setIsAutoSequencing(true);
    },
    [isSimpleMode],
  );

  const handleStageClick = useCallback(() => {
    if (visibleCount < TOTAL_CAPABILITIES) {
      if (isSimpleMode) {
        setVisibleCount((c) => Math.min(TOTAL_CAPABILITIES, c + 1));
      } else {
        setIsAutoSequencing(false);
        setVisibleCount(TOTAL_CAPABILITIES);
      }
    } else {
      onNext?.();
    }
  }, [isSimpleMode, visibleCount, onNext]);

  return (
    <div
      onClick={handleStageClick}
      className="relative min-h-[calc(100vh-120px)] w-full flex flex-col justify-start px-3.5 sm:px-8 md:px-12 lg:px-20 pt-3 sm:pt-5 lg:pt-6 pb-8 lg:pb-20 select-none overflow-x-hidden lg:overflow-hidden cursor-pointer"
    >
      {/* Electric laser animation */}
      <style>{`
        @keyframes mtmsCircuitPulse {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -980; }
        }
      `}</style>

      {/* Top Header: Title on Left, Sequence Actions & Contact Controls on Right */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 z-30 mb-3">
        <Reveal delay={0.05} y={-10}>
          <div className="flex flex-col">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-[11px] font-mono tracking-widest uppercase mb-1.5 backdrop-blur-md w-fit">
              <span>03</span>
              <span>/</span>
              <span>Core Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-daminga text-white tracking-tight">
              Our Expertise Spans
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={-10}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {/* Status, Reveal / Replay / Show All & Next Slide CTA */}
            <span className="text-[11px] font-mono text-cyan-300 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 tabular-nums">
              {visibleCount} / {TOTAL_CAPABILITIES}
            </span>

            {!allRevealed ? (
              <>
                {isSimpleMode && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((c) =>
                        Math.min(TOTAL_CAPABILITIES, c + 1),
                      )
                    }
                    className="px-2.5 sm:px-3 py-1.5 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 text-xs font-mono font-semibold transition-all cursor-pointer"
                  >
                    Reveal Next +
                  </button>
                )}
                <button
                  type="button"
                  onClick={showAllCapabilities}
                  className="px-2.5 sm:px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-cyan-300 hover:text-white text-xs font-mono transition-all cursor-pointer"
                >
                  Show All ↷
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={replayCapabilities}
                  className="px-2.5 sm:px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-cyan-300 hover:text-white text-xs font-mono transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span>↺</span> Replay
                </button>
                <button
                  type="button"
                  onClick={() => onNext?.()}
                  className="px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-mono font-semibold shadow-lg shadow-cyan-500/25 transition-all cursor-pointer hover:brightness-110"
                >
                  Next Slide →
                </button>
              </>
            )}

            <a
              href="https://mtmsengineering.com"
              target="_blank"
              rel="noreferrer"
              title="MTMS Website"
              aria-label="MTMS Website"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 hover:border-cyan-400/80 bg-white/[0.04] hover:bg-white/[0.1] text-white/90 hover:text-cyan-300 flex items-center justify-center backdrop-blur-md transition-all duration-200 shadow-lg shadow-black/30 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <GlobeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            <button
              type="button"
              onClick={() => onGoTo?.(totalSlides ? totalSlides - 1 : 12)}
              title="Contact MTMS"
              aria-label="Contact MTMS"
              className="px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full border border-white/20 hover:border-cyan-400/80 bg-white/[0.04] hover:bg-white/[0.1] text-white text-xs sm:text-sm font-medium tracking-wide backdrop-blur-md transition-all duration-200 shadow-lg shadow-black/30 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Contact
            </button>
          </div>
        </Reveal>
      </div>

      {/* Mobile & Tablet Grid Layout (< lg) */}
      <div className="lg:hidden relative w-full mt-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CAPABILITIES.filter((card) => card.step <= visibleCount).map(
            (card) => {
              const isCurrent = card.step === visibleCount && !allRevealed;
              return (
                <CapabilityCard
                  key={`mob-${card.id}`}
                  card={card}
                  isCurrent={isCurrent}
                  showStepBadge
                />
              );
            },
          )}

          {allRevealed && (
            <a
              href="https://mtmsengineering.com/teams"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Scan to connect with MTMS Engineering"
              style={EXPERTISE_CARD_STYLE}
              className="group relative p-3.5 rounded-[16px] border border-white/30 hover:border-cyan-300/75 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.28)] cursor-pointer flex items-center gap-3.5 overflow-hidden"
            >
              <img
                src="/qr-code.svg"
                alt="Scan QR code"
                className="relative z-10 w-16 h-16 object-contain rounded-lg brightness-110 contrast-125 shrink-0"
                style={{ imageRendering: "pixelated" }}
              />
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-mono text-cyan-300 uppercase tracking-wider">
                  Connect Online
                </span>
                <span className="text-xs sm:text-sm font-mono text-white font-semibold truncate">
                  mtmsengineering.com/teams
                </span>
              </div>
            </a>
          )}
        </div>
      </div>

      {/* Desktop Main Serpentine Grid Area (lg+) */}
      <div className="hidden lg:block relative w-full mt-4 mb-auto">
        <div className="relative w-full aspect-[1000/440] mx-auto">
          {/* Continuous Glowing Cyan Serpentine Circuit Line */}
          <svg
            viewBox="0 0 1000 460"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
          >
            <defs>
              <linearGradient id="laserBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                <stop offset="50%" stopColor="#a5f3fc" stopOpacity="1" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Ambient Cyan Aura */}
            <path
              d={serpentinePath}
              stroke="#06b6d4"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.32"
              className="filter blur-[6px]"
            />

            {/* Primary Glowing Cyan Serpentine Path */}
            <path
              d={serpentinePath}
              stroke="#22d3ee"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="filter drop-shadow-[0_0_8px_rgba(34,211,238,0.9)] drop-shadow-[0_0_18px_rgba(6,182,212,0.6)]"
            />

            {/* Animated Laser Pulse along circuit */}
            <path
              d={serpentinePath}
              stroke="url(#laserBeam)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="50 350"
              style={{
                animation: "mtmsCircuitPulse 3.2s linear infinite",
              }}
              className="filter drop-shadow-[0_0_10px_#ffffff]"
            />
          </svg>

          {/* All 13 Cards Positioned Edge-to-Edge Across the 5 Columns */}
          {CAPABILITIES.map((card) => {
            const isVisible = card.step <= visibleCount;
            const isCurrent = card.step === visibleCount && !allRevealed;

            let hiddenTransform = "opacity-0 scale-90 pointer-events-none ";
            if (card.slideDirection === "left") {
              hiddenTransform += "-translate-x-10";
            } else if (card.slideDirection === "right") {
              hiddenTransform += "translate-x-10";
            } else if (card.slideDirection === "top") {
              hiddenTransform += "-translate-y-8";
            }

            return (
              <div
                key={card.id}
                style={{
                  left: `${card.x}%`,
                  top: `${card.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                className={`absolute z-20 w-[17.5%] min-w-[130px] transition-all duration-500 ease-out ${
                  isVisible
                    ? "opacity-100 scale-100 translate-x-0 translate-y-0"
                    : hiddenTransform
                }`}
              >
                <CapabilityCard card={card} isCurrent={isCurrent} />
              </div>
            );
          })}

          {/* QR Code in Column 5, Row 3 */}
          <div
            style={{
              left: "91.25%",
              top: "83.33%",
              transform: "translate(-50%, -50%)",
            }}
            className="absolute z-20 flex items-center justify-center w-[17.5%] min-w-[130px]"
          >
            <a
              href="https://mtmsengineering.com/teams"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Scan to connect with MTMS Engineering"
              style={EXPERTISE_CARD_STYLE}
              className="group relative p-2.5 sm:p-3 rounded-[16px] border border-white/30 hover:border-cyan-300/75 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.28)] hover:scale-105 active:scale-95 cursor-pointer flex flex-col items-center gap-1.5 overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 z-0 h-px bg-gradient-to-r from-transparent via-white/65 to-transparent"
              />
              <img
                src="/qr-code.svg"
                alt="Scan QR code"
                className="relative z-10 w-20 h-20 sm:w-20 sm:h-20 object-contain rounded-lg brightness-110 contrast-125"
                style={{ imageRendering: "pixelated" }}
              />
              <span className="relative z-10 text-[10px] font-mono text-cyan-200 font-medium tracking-wide">
                https://mtmsengineering.com/teams
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
