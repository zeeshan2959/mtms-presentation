import { useState, useEffect, useCallback } from "react";
import Reveal from "../ui/Reveal";

const TEAMS_LIST = [
  {
    id: "dmu-plm",
    role: "DMU & PLM Integration Engineer",
    description:
      "Ensuring digital continuity and spatial validation with CATIA DMU, ENOVIA, Teamcenter",
  },
  {
    id: "packaging",
    role: "Product Packaging Engineer",
    description:
      "Conducting layout, interface, and feasibility studies in CATIA V5, Siemens NX with DMU reviews",
  },
  {
    id: "release",
    role: "Design Release Engineer",
    description:
      "Managing component lifecycle and release governance using Teamcenter, ENOVIA, CATIA V6, Siemens NX, CODEP and EBOM",
  },
  {
    id: "workflow",
    role: "PLM Workflow Specialist",
    description:
      "Configuring and managing workflows in ENOVIA with CATIA-integrated PLM environments",
  },
  {
    id: "cae",
    role: "CAE",
    description:
      "Performing structural and thermal analyses in ANSYS, Hyper Works, Abaqus",
  },
  {
    id: "mechanical-design",
    role: "Mechanical design engineer",
    description:
      "Delivering 3D/2D designs and detailing using CATIA V5, Siemens NX, Creo, SolidWorks",
  },
];

const TOTAL_TEAMS = TEAMS_LIST.length;
const TOTAL_STEPS = TOTAL_TEAMS * 2; // 1..5 headings, then 6..10 details

function getStepDelayMs(currentStep, speed) {
  let baseMs = 560;
  if (currentStep === 0) {
    baseMs = 220;
  } else if (currentStep < TOTAL_TEAMS) {
    baseMs = 420;
  } else if (currentStep === TOTAL_TEAMS) {
    // Brief visual pause after all headings appear before details unfold
    baseMs = 600;
  }
  const safeSpeed = Math.max(0.5, Number(speed) || 1);
  return Math.max(120, Math.round(baseMs / safeSpeed));
}

export default function Slide08_TeamsAtYourService(props) {
  return (
    <Slide08TeamsContent
      key={`${props.slideIndex ?? "teams-at-your-service"}-${
        props.isSimpleMode ? "simple" : "pres"
      }`}
      {...props}
    />
  );
}

function Slide08TeamsContent({
  slideIndex,
  totalSlides,
  onNext,
  registerSubStep,
  isSimpleMode = false,
}) {
  const slideNum =
    slideIndex != null ? String(slideIndex + 1).padStart(2, "0") : "08";
  const totalNum =
    totalSlides != null ? String(totalSlides).padStart(2, "0") : "13";

  // Steps 1..5 reveal role headings; Steps 6..10 reveal details one by one
  // Presentation Mode advances automatically; Simple Mode advances 1-by-1 on clicks.
  const [revealedStep, setRevealedStep] = useState(() => (isSimpleMode ? 1 : 0));
  const [animCycle, setAnimCycle] = useState(0);

  const effectiveAutoMode = !isSimpleMode;
  const activeStep = revealedStep;
  const activeHeadingCount = Math.min(TOTAL_TEAMS, activeStep);
  const activeDetailCount = Math.max(0, activeStep - TOTAL_TEAMS);

  // Automatic progression timer in Presentation Mode only
  useEffect(() => {
    if (!effectiveAutoMode || revealedStep >= TOTAL_STEPS) return;

    const delayMs = getStepDelayMs(revealedStep, 1);
    const timer = setTimeout(() => {
      setRevealedStep((prev) => Math.min(TOTAL_STEPS, prev + 1));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [effectiveAutoMode, revealedStep]);

  const showAllRows = useCallback((e) => {
    e?.stopPropagation?.();
    setRevealedStep(TOTAL_STEPS);
  }, []);

  // Register slide sequence with PresentationViewer
  useEffect(() => {
    if (!registerSubStep) return;
    if (isSimpleMode) {
      return registerSubStep({
        canNext: () => revealedStep < TOTAL_STEPS,
        next: () => setRevealedStep((s) => Math.min(TOTAL_STEPS, s + 1)),
        canPrev: () => revealedStep > 1,
        prev: () => setRevealedStep((s) => Math.max(1, s - 1)),
      });
    }

    if (revealedStep >= TOTAL_STEPS) {
      return registerSubStep({
        canNext: () => false,
        next: () => onNext?.(),
        canPrev: () => false,
        prev: () => {},
        isAutoSequenceActive: () => false,
      });
    }

    return registerSubStep({
      canNext: () => true,
      next: () => setRevealedStep(TOTAL_STEPS),
      canPrev: () => false,
      prev: () => {},
      isAutoSequenceActive: () => true,
    });
  }, [registerSubStep, isSimpleMode, revealedStep, onNext]);

  const handleSlideClick = useCallback(() => {
    if (revealedStep < TOTAL_STEPS) {
      if (isSimpleMode) {
        setRevealedStep((s) => Math.min(TOTAL_STEPS, s + 1));
      } else {
        setRevealedStep(TOTAL_STEPS);
      }
    } else {
      onNext?.();
    }
  }, [isSimpleMode, revealedStep, onNext]);

  const replayCascade = (e) => {
    e?.stopPropagation?.();
    setRevealedStep(isSimpleMode ? 1 : 0);
    setAnimCycle((k) => k + 1);
  };

  const phaseLabel =
    activeHeadingCount < TOTAL_TEAMS
      ? `Loading Headings ${activeHeadingCount} / ${TOTAL_TEAMS}`
      : activeDetailCount < TOTAL_TEAMS
      ? `Loading Details ${activeDetailCount} / ${TOTAL_TEAMS}`
      : `${TOTAL_TEAMS} / ${TOTAL_TEAMS} Teams`;

  return (
    <div
      onClick={handleSlideClick}
      className="relative min-h-[calc(100vh-175px)] w-full flex flex-col justify-center px-4 sm:px-10 md:px-14 lg:px-20 py-3 sm:py-5 select-none cursor-pointer"
    >
      <style>{`
        @keyframes teamHeadingSlideIn {
          0% {
            opacity: 0;
            transform: translateX(-22px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes teamDetailExpand {
          0% {
            opacity: 0;
            transform: translateX(-26px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .team-heading-anim,
          .team-detail-anim {
            animation: none !important;
          }
        }
      `}</style>

      {/* Header */}
      <div className="relative z-10 mb-4 sm:mb-7 max-w-4xl">
        <Reveal delay={0.05} y={-8}>
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-mono text-xs tracking-wider font-semibold">
              {slideNum} / {totalNum}
            </span>
            <span className="text-gray-400 text-xs font-mono tracking-wider uppercase">
              ENGINEERING MUSCLE
            </span>
          </div>

          <h1 className="text-2xl sm:text-5xl md:text-[54px] lg:text-[60px] xl:text-[66px] font-bold font-daminga text-white tracking-tight leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
            Teams At Your Service
          </h1>
        </Reveal>
      </div>

      {/* 5 Horizontal Team Bars: Headings 1..5 first, then Details 1..5 */}
      <div className="relative z-10 flex flex-col gap-2.5 sm:gap-3.5 max-w-6xl w-full">
        {TEAMS_LIST.map((item, index) => {
          const isHeadingVisible = index + 1 <= activeHeadingCount;
          const isDetailVisible = index + 1 <= activeDetailCount;
          const isHeadingActive = revealedStep === index + 1;
          const isDetailActive = revealedStep === TOTAL_TEAMS + index + 1;

          return (
            <div
              key={`${animCycle}-${item.id}`}
              className={`relative flex flex-col sm:flex-row items-stretch w-full group transition-transform duration-300 ${
                isDetailVisible ? "hover:scale-[1.01]" : ""
              }`}
            >
              {/* Left Segment: Role / Heading (Dark Navy Slate) */}
              <div
                style={{
                  animation: isHeadingVisible
                    ? "teamHeadingSlideIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both"
                    : "none",
                }}
                className={`team-heading-anim relative z-10 w-full sm:w-[320px] md:w-[360px] lg:w-[390px] flex-shrink-0 bg-[#0e2132]/95 group-hover:bg-[#12283c] px-4 sm:px-6 py-2.5 sm:py-3.5 flex items-center gap-3 backdrop-blur-md transition-all duration-300 ${
                  isHeadingVisible
                    ? "opacity-100 translate-x-0"
                    : "hidden sm:flex opacity-0 -translate-x-5 pointer-events-none"
                } ${
                  isDetailVisible
                    ? "rounded-t-2xl rounded-b-none sm:rounded-l-full sm:rounded-r-none border sm:border-r border-white/15 sm:border-r-white/15"
                    : "rounded-2xl sm:rounded-full border"
                } ${
                  isHeadingActive || isDetailActive
                    ? "border-cyan-400/75 shadow-[0_0_24px_rgba(34,211,238,0.22)]"
                    : "border-white/15 group-hover:border-cyan-400/60 shadow-xl shadow-black/40"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300 ${
                    isHeadingActive
                      ? "bg-cyan-300 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.9)]"
                      : isDetailVisible
                      ? "bg-cyan-400/85 shadow-[0_0_8px_rgba(34,211,238,0.55)]"
                      : isHeadingVisible
                      ? "bg-cyan-300/60"
                      : "bg-white/20"
                  }`}
                />
                <span className="text-sm sm:text-[15px] md:text-[16px] font-bold font-sans text-white tracking-wide group-hover:text-cyan-200 transition-colors leading-tight">
                  {item.role}
                </span>
              </div>

              {/* Right Segment: Detail / Description (Unfolds left-to-right in Phase 2) */}
              <div
                style={{
                  animation: isDetailVisible
                    ? "teamDetailExpand 0.52s cubic-bezier(0.16, 1, 0.3, 1) both"
                    : "none",
                }}
                aria-hidden={!isDetailVisible}
                className={`team-detail-anim relative z-0 flex-1 flex items-center px-4 sm:px-6 transition-colors duration-300 ${
                  isDetailVisible
                    ? `bg-gradient-to-r from-[#143e4c] via-[#1a5b6d] to-[#258296] group-hover:from-[#174857] group-hover:to-[#2c96ad] py-2.5 sm:py-3.5 rounded-b-2xl sm:rounded-r-full sm:rounded-l-none border border-t-0 sm:border-t sm:border-l-0 backdrop-blur-md opacity-100 ${
                        isDetailActive
                          ? "border-cyan-300/75 shadow-[0_0_26px_rgba(34,211,238,0.24)]"
                          : "border-white/15 group-hover:border-cyan-400/60 shadow-xl shadow-black/40"
                      }`
                    : "opacity-0 pointer-events-none select-none max-h-0 py-0 overflow-hidden sm:max-h-none sm:py-3.5 sm:overflow-visible"
                }`}
              >
                <p className="text-xs sm:text-[13.5px] md:text-[14.5px] font-sans text-white/95 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Controls & Dual-Phase Progress Indicator */}
      <div className="relative z-10 mt-4 sm:mt-7 pt-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 max-w-6xl w-full border-t border-white/10">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {TEAMS_LIST.map((team, i) => {
            const hasDetail = i + 1 <= activeDetailCount;
            const hasHeading = i + 1 <= activeHeadingCount;
            return (
              <button
                key={team.id}
                type="button"
                title={`Jump to ${team.role} details`}
                onClick={(e) => {
                  e.stopPropagation();
                  setRevealedStep(TOTAL_TEAMS + i + 1);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  hasDetail
                    ? "w-4 sm:w-6 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                    : hasHeading
                    ? "w-3 sm:w-3.5 bg-cyan-200/75 shadow-[0_0_6px_rgba(165,243,252,0.45)]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            );
          })}
          <span className="text-[11px] font-mono text-cyan-300 ml-1 sm:ml-2 whitespace-nowrap">
            {phaseLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <button
            type="button"
            onClick={replayCascade}
            title="Replay headings then details sequence"
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-cyan-300 hover:text-white transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>↺</span> Replay
          </button>

          {activeStep < TOTAL_STEPS ? (
            <>
              {isSimpleMode && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setRevealedStep((s) => Math.min(TOTAL_STEPS, s + 1));
                  }}
                  className="px-3 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 font-semibold transition-all cursor-pointer whitespace-nowrap"
                >
                  Reveal Next +
                </button>
              )}
              <button
                type="button"
                onClick={showAllRows}
                className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-all cursor-pointer whitespace-nowrap"
              >
                Show All ↷
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext?.();
              }}
              className="px-3.5 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/20 transition-all cursor-pointer whitespace-nowrap"
            >
              Next Slide →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
