import { useState, useEffect, useCallback, useRef } from "react";
import Reveal from "../ui/Reveal";

const WHY_US_CARDS = [
  {
    id: "standardization",
    step: 1,
    badge: "01",
    title: "Standardization & Compliances",
    description:
      "Deliverables aligned with OEM/Tier-1 standards and global best practices",
    isHighlighted: false,
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "time-zones",
    step: 2,
    badge: "02",
    title: "Adapting Different Time Zones",
    description: "Flexible teams aligned to client-preferred time zones",
    isHighlighted: false,
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
        <path d="M3.6 9h16.8M3.6 15h16.8" />
      </svg>
    ),
  },
  {
    id: "different-teams",
    step: 3,
    badge: "03",
    title: "Assisting Different Teams at Once",
    description:
      "Cross-functional support across multiple domains and projects",
    isHighlighted: false,
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <path d="M14 17.5h7M17.5 14v7" />
      </svg>
    ),
  },
  {
    id: "engineering-leads",
    step: 4,
    badge: "04",
    title: "Engineering Resources with Leads",
    description:
      "Skilled engineers supported by team leads ensure quality delivery",
    isHighlighted: true,
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="m19 8 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4L19 8z" />
      </svg>
    ),
  },
  {
    id: "scalability",
    step: 5,
    badge: "05",
    title: "Scalability on Demand",
    description:
      "Teams can be ramped up or down quickly based on project needs",
    isHighlighted: false,
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
      </svg>
    ),
  },
  {
    id: "knowledge-retention",
    step: 6,
    badge: "06",
    title: "Knowledge Retention",
    description:
      "Work captured within your systems to preserve organizational know-how",
    isHighlighted: false,
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    ),
  },
  {
    id: "immediate-access",
    step: 7,
    badge: "07",
    title: "Immediate Access to Expertise",
    description: "Ready access to domain specialists when required",
    isHighlighted: false,
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
];

const TOTAL_STEPS = WHY_US_CARDS.length;

const WHY_US_CARD_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.3), transparent 46%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.24), transparent 48%), linear-gradient(140deg, rgba(255,255,255,0.2), rgba(9,22,38,0.74) 52%, rgba(20,68,87,0.62))",
  backdropFilter: "blur(16px) saturate(160%)",
  WebkitBackdropFilter: "blur(16px) saturate(160%)",
};

const WHY_US_HIGHLIGHT_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(34,211,238,0.42), transparent 48%), radial-gradient(ellipse at 0% 100%, rgba(14,116,144,0.32), transparent 50%), linear-gradient(140deg, rgba(255,255,255,0.24), rgba(8,26,44,0.78) 52%, rgba(20,86,108,0.7))",
  backdropFilter: "blur(18px) saturate(165%)",
  WebkitBackdropFilter: "blur(18px) saturate(165%)",
};

export default function Slide10_WhyUs(props) {
  return (
    <Slide10WhyUsContent
      key={`${props.slideIndex ?? "why-us"}-${
        props.isSimpleMode ? "simple" : "pres"
      }`}
      {...props}
    />
  );
}

function Slide10WhyUsContent({
  slideIndex,
  totalSlides,
  onNext,
  registerSubStep,
  isSimpleMode = false,
}) {
  const slideNum =
    slideIndex != null ? String(slideIndex + 1).padStart(2, "0") : "10";
  const totalNum =
    totalSlides != null ? String(totalSlides).padStart(2, "0") : "13";

  const [visibleStep, setVisibleStep] = useState(() => (isSimpleMode ? 1 : 0));
  const [isAutoSequencing, setIsAutoSequencing] = useState(true);
  const [animCycle, setAnimCycle] = useState(0);
  const containerRef = useRef(null);
  const [cardSize, setCardSize] = useState({ w: 1200, h: 520 });
  const allRevealed = visibleStep >= TOTAL_STEPS;

  // Automatic 1-by-1 reveal of the 7 Why Us cards in Presentation Mode only
  useEffect(() => {
    if (isSimpleMode || !isAutoSequencing || visibleStep >= TOTAL_STEPS) return;

    const delayMs = visibleStep === 0 ? 220 : 360;
    const timer = setTimeout(() => {
      setVisibleStep((s) => Math.min(TOTAL_STEPS, s + 1));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [isSimpleMode, isAutoSequencing, visibleStep]);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateSize = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect && rect.width > 0 && rect.height > 0) {
        setCardSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!registerSubStep) return;
    if (isSimpleMode) {
      return registerSubStep({
        canNext: () => visibleStep < TOTAL_STEPS,
        next: () => setVisibleStep((s) => Math.min(TOTAL_STEPS, s + 1)),
        canPrev: () => visibleStep > 1,
        prev: () => setVisibleStep((s) => Math.max(1, s - 1)),
      });
    }

    if (visibleStep >= TOTAL_STEPS) {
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
        setVisibleStep(TOTAL_STEPS);
      },
      canPrev: () => false,
      prev: () => {},
    });
  }, [registerSubStep, visibleStep, isSimpleMode, onNext]);

  const advance = useCallback(() => {
    if (visibleStep < TOTAL_STEPS) {
      if (isSimpleMode) {
        setVisibleStep((s) => Math.min(TOTAL_STEPS, s + 1));
      } else {
        setIsAutoSequencing(false);
        setVisibleStep(TOTAL_STEPS);
      }
    } else {
      onNext?.();
    }
  }, [isSimpleMode, visibleStep, onNext]);

  const replayCascade = (e) => {
    e?.stopPropagation?.();
    setVisibleStep(isSimpleMode ? 1 : 0);
    setIsAutoSequencing(true);
    setAnimCycle((k) => k + 1);
  };

  // Curved stepped glass enclosure geometry
  const r = 30;
  const f = 24;
  const stepX = Math.round(cardSize.w * 0.505);
  const stepY = 96;
  const W = cardSize.w;
  const H = cardSize.h;

  const curvedPathString = `M ${r} 0 L ${stepX - r} 0 A ${r} ${r} 0 0 1 ${stepX} ${r} L ${stepX} ${stepY - f} A ${f} ${f} 0 0 0 ${stepX + f} ${stepY} L ${W - r} ${stepY} A ${r} ${r} 0 0 1 ${W} ${stepY + r} L ${W} ${H - r} A ${r} ${r} 0 0 1 ${W - r} ${H} L ${r} ${H} A ${r} ${r} 0 0 1 0 ${H - r} L 0 ${r} A ${r} ${r} 0 0 1 ${r} 0 Z`;

  return (
    <div
      onClick={advance}
      className="relative w-full max-w-[1340px] mx-auto flex-1 flex flex-col justify-center items-center py-1 select-none cursor-pointer"
    >
      <style>{`
        @keyframes whyUsCardReveal {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .whyus-card-anim {
            animation: none !important;
          }
        }
      `}</style>

      {/* Main Stepped Glass Enclosure (Standard Rounded Glass on Mobile/Tablet, Stepped Enclosure on Desktop) */}
      <div
        ref={containerRef}
        className="relative w-full h-auto lg:min-h-[460px] lg:h-[calc(100vh-215px)] lg:max-h-[540px] p-4 sm:p-6 lg:p-7 flex flex-col justify-between max-lg:rounded-[24px] max-lg:border max-lg:border-white/15 max-lg:bg-gradient-to-br max-lg:from-cyan-950/[0.28] max-lg:via-slate-950/[0.34] max-lg:to-[#0a2a3c]/[0.24] max-lg:backdrop-blur-xl max-lg:overflow-hidden"
      >
        {/* Stepped Glass Backdrop + Subtle Border Stroke (Desktop lg+) */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
          <div
            style={{ clipPath: `path("${curvedPathString}")` }}
            className="absolute inset-0 backdrop-blur-xl bg-gradient-to-br from-cyan-950/[0.22] via-slate-950/[0.24] to-[#0a2a3c]/[0.18]"
          />

          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            width={W}
            height={H}
            viewBox={`0 0 ${W} ${H}`}
          >
            <defs>
              <linearGradient id="whyUsGlassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#164e63" stopOpacity="0.16" />
                <stop offset="50%" stopColor="#0b1f38" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#0f3d52" stopOpacity="0.10" />
              </linearGradient>

              <linearGradient id="whyUsStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
                <stop offset="28%" stopColor="#22d3ee" stopOpacity="0.45" />
                <stop offset="65%" stopColor="#55b6c8" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.20" />
              </linearGradient>
            </defs>

            <path
              d={curvedPathString}
              fill="url(#whyUsGlassGrad)"
              stroke="url(#whyUsStrokeGrad)"
              strokeWidth="1.2"
            />
          </svg>

          <div className="absolute top-0 left-0 w-80 h-80 bg-cyan-500/[0.08] rounded-full blur-3xl pointer-events-none" />
          <div className="hidden lg:block absolute right-6 bottom-6 w-[420px] h-[420px] bg-gradient-to-tl from-[#55b6c8]/[0.10] via-cyan-500/[0.04] to-transparent rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 w-full flex flex-col justify-between lg:h-full">
          {/* Header */}
          <div className="mb-3.5 sm:mb-4 pl-0.5">
            <Reveal delay={0.05} y={-8}>
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-1">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-mono text-[11px] sm:text-xs tracking-wider font-semibold">
                  {slideNum} / {totalNum}
                </span>
                <span className="text-gray-400 text-[11px] sm:text-xs font-mono tracking-wider uppercase">
                  COMPETITIVE ADVANTAGE
                </span>
              </div>

              <h1
                onClick={(e) => {
                  e.stopPropagation();
                  setVisibleStep((s) => (s === TOTAL_STEPS ? 1 : TOTAL_STEPS));
                }}
                title="Click title to show all cards"
                className="text-2xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold font-daminga text-white tracking-tight leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] cursor-pointer hover:text-cyan-200 transition-colors"
              >
                Why Us
              </h1>
            </Reveal>
          </div>

          {/* 4-Column Frosted Teal-Glass Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full flex-1 items-stretch">
            {WHY_US_CARDS.map((card) => {
              const isVisible = visibleStep >= card.step;
              const isCurrent = visibleStep === card.step && !allRevealed;

              return (
                <div
                  key={`${animCycle}-${card.id}`}
                  onClick={(e) => {
                    if (allRevealed) return;
                    e.stopPropagation();
                    if (isSimpleMode) {
                      setVisibleStep((s) => Math.min(TOTAL_STEPS, s + 1));
                    } else {
                      setIsAutoSequencing(false);
                      setVisibleStep(TOTAL_STEPS);
                    }
                  }}
                  style={{
                    ...(card.isHighlighted ? WHY_US_HIGHLIGHT_STYLE : WHY_US_CARD_STYLE),
                    animation: isVisible
                      ? "whyUsCardReveal 0.48s cubic-bezier(0.16, 1, 0.3, 1) both"
                      : "none",
                  }}
                  className={`whyus-card-anim relative rounded-[18px] sm:rounded-[20px] p-4 sm:p-5 flex-col justify-between overflow-hidden group cursor-pointer transition-all duration-300 ${
                    isVisible
                      ? "flex opacity-100 translate-y-0"
                      : "hidden lg:flex opacity-0 pointer-events-none translate-y-4"
                  } ${
                    card.isHighlighted
                      ? "border border-cyan-300/80 ring-1 ring-cyan-400/45 shadow-[0_18px_42px_rgba(0,0,0,0.5),0_0_28px_rgba(34,211,238,0.22)] hover:-translate-y-1 hover:border-cyan-200"
                      : isCurrent
                      ? "border border-cyan-300/85 ring-1 ring-cyan-400/55 shadow-[0_18px_42px_rgba(0,0,0,0.5),0_0_24px_rgba(34,211,238,0.24)] scale-[1.015]"
                      : "border border-white/30 hover:border-cyan-300/70 hover:-translate-y-1 shadow-[0_16px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]"
                  }`}
                >
                  {/* Top Specular Glass Hairline */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-4 top-0 h-px transition-colors ${
                      card.isHighlighted || isCurrent
                        ? "bg-gradient-to-r from-transparent via-cyan-200/95 to-transparent"
                        : "bg-gradient-to-r from-transparent via-white/65 group-hover:via-cyan-200/90 to-transparent"
                    }`}
                  />

                  {/* Top-Right Teal Glow Orb */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#55b6c8]/22 blur-2xl transition-transform duration-500 ease-out group-hover:scale-125"
                  />

                  {/* Card Header: Icon Pod + Step Pill */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-colors ${
                          card.isHighlighted || isCurrent
                            ? "bg-cyan-400/20 border-cyan-300/60 text-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.25)]"
                            : "bg-white/10 border-white/20 text-cyan-300 group-hover:border-cyan-300/50 group-hover:text-cyan-200"
                        }`}
                      >
                        {card.icon}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {card.isHighlighted && (
                          <span className="text-[9px] font-mono tracking-[0.14em] uppercase px-2 py-0.5 rounded-full bg-cyan-400/20 border border-cyan-300/45 text-cyan-200">
                            KEY PILLAR
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-mono font-semibold tracking-wider px-2 py-0.5 rounded-full border transition-colors ${
                            card.isHighlighted || isCurrent
                              ? "text-cyan-200 bg-cyan-400/20 border-cyan-300/55"
                              : "text-cyan-200/85 bg-white/10 border-white/20 group-hover:border-cyan-300/45"
                          }`}
                        >
                          {card.badge}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-semibold font-sans text-white tracking-tight leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]">
                      {card.title}
                    </h3>
                  </div>

                  {/* Description with delicate top divider */}
                  <div className="relative z-10 mt-3 pt-2.5 border-t border-white/15 group-hover:border-cyan-300/35 transition-colors">
                    <p className="text-xs sm:text-[12.5px] text-white/85 font-normal leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Reserved Slot 8 preserving asymmetric grid framing */}
            <div className="hidden lg:flex items-end justify-end p-2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 w-full max-w-[1340px] px-1 sm:px-2 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
          {WHY_US_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsAutoSequencing(false);
                setVisibleStep(card.step);
              }}
              title={`Show ${card.title}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                card.step <= visibleStep
                  ? "w-4 sm:w-6 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                  : "w-2 bg-white/25 hover:bg-white/45"
              }`}
            />
          ))}
          <span className="text-[11px] text-cyan-300 ml-1.5 sm:ml-2 whitespace-nowrap">
            {visibleStep} / {TOTAL_STEPS} Pillars
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!allRevealed ? (
            <>
              {isSimpleMode && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setVisibleStep((s) => Math.min(TOTAL_STEPS, s + 1));
                  }}
                  className="px-3 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 font-semibold transition-all cursor-pointer whitespace-nowrap"
                >
                  Reveal Next +
                </button>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsAutoSequencing(false);
                  setVisibleStep(TOTAL_STEPS);
                }}
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-cyan-300 hover:text-white transition-all cursor-pointer whitespace-nowrap"
              >
                Show All ↷
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={replayCascade}
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-cyan-300 hover:text-white transition-all cursor-pointer whitespace-nowrap"
              >
                ↺ Replay
              </button>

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
            </>
          )}
        </div>
      </div>
    </div>
  );
}
