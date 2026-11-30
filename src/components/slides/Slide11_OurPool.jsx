import { useState, useEffect, useCallback } from "react";
import Reveal from "../ui/Reveal";

const POOL_PILLARS = [
  {
    step: 1,
    id: "pool-p1",
    badge: "01",
    eyebrow: "DIVERSIFIED TALENT",
    text: "MTMS Engineering is powered by a team of a vast and diversified pool of Design Engineers having excellence with industry experience",
  },
  {
    step: 2,
    id: "pool-p2",
    badge: "02",
    eyebrow: "OEM & TIER-1 IMPACT",
    text: "Our engineers work directly with leading OEMs and Tier-1 suppliers, where they contribute to high-impact projects and deliver results that meet global standards",
  },
  {
    step: 3,
    id: "pool-p3",
    badge: "03",
    eyebrow: "FUTURE-READY SKILLS",
    text: "With a strong mix of technical knowledge, adaptability, and problem-solving skills, our team represents one of the most capable and future-ready talent pools in the industry",
  },
  {
    step: 4,
    id: "pool-p4",
    badge: "04",
    eyebrow: "FLEXIBLE SCALABILITY",
    text: "This allows us to provide clients with flexibility, scalability, and immediate access to engineering expertise whenever needed.",
  },
];

const RIGHT_HIGHLIGHTS = [
  "OEM & Tier-1 Embedded",
  "Global Standards",
  "On-Demand Scalability",
];

const TOTAL_STEPS = POOL_PILLARS.length;

const POOL_CARD_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.24), transparent 46%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.2), transparent 48%), linear-gradient(140deg, rgba(255,255,255,0.14), rgba(7,18,32,0.82) 52%, rgba(18,62,80,0.68))",
  backdropFilter: "blur(14px) saturate(150%)",
  WebkitBackdropFilter: "blur(14px) saturate(150%)",
};

export default function Slide11_OurPool(props) {
  return (
    <Slide11OurPoolContent
      key={`${props.slideIndex ?? "our-pool"}-${
        props.isSimpleMode ? "simple" : "pres"
      }`}
      {...props}
    />
  );
}

function Slide11OurPoolContent({
  slideIndex,
  totalSlides,
  onNext,
  registerSubStep,
  isSimpleMode = false,
}) {
  const slideNum =
    slideIndex != null ? String(slideIndex + 1).padStart(2, "0") : "11";
  const totalNum =
    totalSlides != null ? String(totalSlides).padStart(2, "0") : "13";

  const [visibleStep, setVisibleStep] = useState(() => (isSimpleMode ? 1 : 0));
  const [isAutoSequencing, setIsAutoSequencing] = useState(true);
  const [animCycle, setAnimCycle] = useState(0);
  const allRevealed = visibleStep >= TOTAL_STEPS;

  // Automatic 1-by-1 reveal of the 4 Talent Pool cards in Presentation Mode only
  useEffect(() => {
    if (isSimpleMode || !isAutoSequencing || visibleStep >= TOTAL_STEPS) return;

    const delayMs = visibleStep === 0 ? 240 : 440;
    const timer = setTimeout(() => {
      setVisibleStep((s) => Math.min(TOTAL_STEPS, s + 1));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [isSimpleMode, isAutoSequencing, visibleStep]);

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

  return (
    <div
      onClick={advance}
      className="relative w-full flex-1 flex flex-col justify-center px-3 sm:px-8 lg:px-12 py-1 sm:py-3 select-none cursor-pointer"
    >
      <style>{`
        @keyframes poolCardReveal {
          0% {
            opacity: 0;
            transform: translateY(14px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .pool-card-anim {
            animation: none !important;
          }
        }
      `}</style>

      {/* Full-Viewport Studio Engineering Team Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <img
          src="/office/our-pool-bg.jpg"
          alt="MTMS Engineering Design Team Collaborating on CAD Robotics"
          decoding="async"
          className="w-full h-full object-cover object-[72%_30%] brightness-[0.92] contrast-[1.06] saturate-[0.95]"
        />

        {/* Directional Deep Midnight-Navy Scrim keeping left text crisp while showcasing engineers on the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(4,10,22,0.93) 0%, rgba(5,15,30,0.86) 36%, rgba(7,21,40,0.52) 58%, rgba(5,14,28,0.22) 100%)",
          }}
        />

        {/* Top & Bottom Atmospheric Vignette for Header / Floating Dock Integration */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(4,10,22,0.48) 0%, rgba(4,10,22,0.08) 24%, rgba(4,10,22,0.06) 68%, rgba(4,10,22,0.78) 100%)",
          }}
        />

        {/* Soft Left Cyan Ambient Glow */}
        <div className="absolute -left-24 top-1/4 w-[480px] h-[420px] rounded-full bg-cyan-500/[0.10] blur-[120px]" />
      </div>

      {/* Foreground Stage: Left Frosted Cards + Right Open Showcase */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
        {/* Left Column: Header + 4 Frosted Teal-Glass Cards */}
        <div className="w-full lg:w-[54%] xl:w-[50%] flex flex-col">
          {/* Header */}
          <div className="mb-3 sm:mb-4">
            <Reveal delay={0.05} y={-8}>
              <div className="flex items-center gap-2.5 mb-1.5 sm:mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-mono text-[11px] sm:text-xs tracking-wider font-semibold backdrop-blur-md">
                  {slideNum} / {totalNum}
                </span>
                <span className="text-cyan-200/80 text-[11px] sm:text-xs font-mono tracking-[0.18em] uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                  TALENT ECOSYSTEM
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold font-daminga text-white tracking-tight leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                Our Pool
              </h1>
              <div className="mt-2.5 w-20 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 via-teal-300 to-transparent" />
            </Reveal>
          </div>

          {/* 4 Frosted Glass Insight Cards */}
          <div className="flex flex-col gap-2.5 sm:gap-3">
            {POOL_PILLARS.map((item) => {
              const isVisible = visibleStep >= item.step;
              const isCurrent = visibleStep === item.step && !allRevealed;

              return (
                <div
                  key={`${animCycle}-${item.id}`}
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
                    ...POOL_CARD_STYLE,
                    animation: isVisible
                      ? "poolCardReveal 0.45s cubic-bezier(0.16, 1, 0.3, 1) both"
                      : "none",
                  }}
                  className={`pool-card-anim group relative rounded-[16px] sm:rounded-[18px] px-4 py-2.5 sm:px-5 sm:py-3 overflow-hidden transition-all duration-300 ${
                    isVisible
                      ? isCurrent
                        ? "block opacity-100 border border-cyan-300/85 ring-1 ring-cyan-400/50 shadow-[0_14px_34px_rgba(0,0,0,0.55),0_0_24px_rgba(34,211,238,0.22)] scale-[1.012]"
                        : "block opacity-95 hover:opacity-100 border border-white/25 hover:border-cyan-300/65 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                      : "hidden lg:block opacity-0 translate-y-3 pointer-events-none"
                  }`}
                >
                  {/* Top Specular Glass Hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/60 group-hover:via-cyan-200/90 to-transparent"
                  />

                  {/* Ambient Top-Right Cyan Orb */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#55b6c8]/20 blur-2xl"
                  />

                  <div className="relative z-10 flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex-shrink-0 px-2 py-0.5 rounded-md font-mono text-[10px] tracking-wider font-semibold border transition-colors ${
                        isCurrent
                          ? "bg-cyan-400/20 border-cyan-300/60 text-cyan-200"
                          : "bg-white/10 border-white/20 text-cyan-300/90"
                      }`}
                    >
                      {item.badge}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-mono tracking-[0.16em] uppercase text-cyan-300/90 mb-0.5">
                        {item.eyebrow}
                      </div>
                      <p className="text-xs sm:text-[13px] xl:text-[13.5px] font-sans text-white/95 leading-snug font-normal">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Controls Bar */}
          <div className="mt-3 sm:mt-3.5 pt-2.5 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-t border-white/15">
            <div className="flex flex-wrap items-center gap-1.5">
              {POOL_PILLARS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAutoSequencing(false);
                    setVisibleStep(item.step);
                  }}
                  title={`Show ${item.eyebrow}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    item.step <= visibleStep
                      ? "w-4 sm:w-6 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                      : "w-2 bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
              <span className="text-[11px] font-mono text-cyan-300 ml-1 sm:ml-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] whitespace-nowrap">
                {visibleStep} / {TOTAL_STEPS} Highlights
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {!allRevealed ? (
                <>
                  {isSimpleMode && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setVisibleStep((s) => Math.min(TOTAL_STEPS, s + 1));
                      }}
                      className="px-3 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 font-semibold backdrop-blur-md transition-all cursor-pointer whitespace-nowrap"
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
                    className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-cyan-200 hover:text-white backdrop-blur-md transition-all cursor-pointer whitespace-nowrap"
                  >
                    Show All ↷
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={replayCascade}
                    className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-cyan-200 hover:text-white backdrop-blur-md transition-all cursor-pointer whitespace-nowrap"
                  >
                    ↺ Replay
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNext?.();
                    }}
                    className="px-3.5 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/25 transition-all cursor-pointer whitespace-nowrap"
                  >
                    Next Slide →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Open Canvas Framing the Engineers with Subtle Bottom Floating Tags */}
        <div className="hidden lg:flex lg:w-[42%] flex-col items-end justify-end pb-1 pointer-events-none">
          <div
            style={POOL_CARD_STYLE}
            className="rounded-2xl border border-white/25 px-4 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.5)] relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />
            <div className="flex items-center gap-2.5 text-[11px] font-mono text-white/95">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
              {RIGHT_HIGHLIGHTS.map((tag, idx) => (
                <span key={tag} className="flex items-center gap-2.5">
                  {idx > 0 && <span className="text-white/25">•</span>}
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
