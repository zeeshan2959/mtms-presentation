import { useState, useEffect, useCallback } from "react";

const COVER_DOMAINS = [
  {
    id: "automotive",
    title: "Automotive",
    webp: "/domain/car.webp",
    src: "/domain/car.png",
    alt: "Automotive engineering cutaway",
  },
  {
    id: "railway",
    title: "Railway",
    webp: "/domain/train.webp",
    src: "/domain/train.png",
    alt: "Railway rolling stock engineering cutaway",
  },
  {
    id: "marine",
    title: "Marine",
    webp: "/domain/boat.webp",
    src: "/domain/boat.png",
    alt: "Marine vessel engineering cutaway",
  },
  {
    id: "industrial-machinery",
    title: "Industrial Machinery",
    webp: "/domain/industrial-machinery.webp",
    src: "/domain/industrial-machinery.png",
    alt: "Industrial machinery robotics cutaway",
  },
  {
    id: "household-appliances",
    title: "Household Appliances",
    src: "/domain/household.svg",
    alt: "Household appliances engineering cutaway",
  },
  {
    id: "iot-devices",
    title: "IoT Devices",
    src: "/domain/iot-devices-no-shadow.svg",
    alt: "IoT smart devices engineering cutaway",
  },
];

const TOTAL_DOMAINS = COVER_DOMAINS.length;

const DOMAIN_CARD_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.3), transparent 45%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.2), transparent 48%), linear-gradient(140deg, rgba(255,255,255,0.2), rgba(9,22,38,0.76) 52%, rgba(20,68,87,0.64))",
  backdropFilter: "blur(10px) saturate(155%)",
  WebkitBackdropFilter: "blur(10px) saturate(155%)",
  boxShadow:
    "0 26px 70px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(112,210,227,0.12)",
};

export default function Slide01_Cover(props) {
  return (
    <Slide01CoverContent
      key={props.isSimpleMode ? "cover-simple" : "cover-presentation"}
      {...props}
    />
  );
}

function Slide01CoverContent({
  onNext,
  registerSubStep,
  isSimpleMode = false,
}) {
  // Presentation Mode: domains reveal automatically 1-by-1 (0 -> 6).
  // Simple Mode: starts at 1 domain and reveals the remaining domains 1-by-1 on clicks.
  const [revealedCount, setRevealedCount] = useState(() => (isSimpleMode ? 1 : 0));
  const allDomainsRevealed = revealedCount >= TOTAL_DOMAINS;

  // Automatic sequential reveal of domains only in Presentation Mode
  useEffect(() => {
    if (isSimpleMode || revealedCount >= TOTAL_DOMAINS) return;

    const delayMs = revealedCount === 0 ? 240 : 400;
    const timer = setTimeout(() => {
      setRevealedCount((prev) => Math.min(TOTAL_DOMAINS, prev + 1));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [isSimpleMode, revealedCount]);

  // Hook keyboard navigation (Space / ArrowRight / ArrowLeft)
  useEffect(() => {
    if (!registerSubStep) return;
    if (isSimpleMode) {
      return registerSubStep({
        canNext: () => revealedCount < TOTAL_DOMAINS,
        next: () => setRevealedCount((c) => Math.min(TOTAL_DOMAINS, c + 1)),
        canPrev: () => revealedCount > 1,
        prev: () => setRevealedCount((c) => Math.max(1, c - 1)),
      });
    }

    if (revealedCount >= TOTAL_DOMAINS) {
      return registerSubStep({
        canNext: () => false,
        next: () => onNext?.(),
        canPrev: () => false,
        prev: () => {},
      });
    }

    return registerSubStep({
      canNext: () => true,
      next: () => setRevealedCount(TOTAL_DOMAINS),
      canPrev: () => false,
      prev: () => {},
    });
  }, [registerSubStep, isSimpleMode, revealedCount, onNext]);

  const handleStageClick = useCallback(() => {
    if (isSimpleMode) {
      if (revealedCount < TOTAL_DOMAINS) {
        setRevealedCount((c) => Math.min(TOTAL_DOMAINS, c + 1));
      }
      return;
    }
    if (revealedCount < TOTAL_DOMAINS) {
      setRevealedCount(TOTAL_DOMAINS);
    }
  }, [isSimpleMode, revealedCount]);

  return (
    <div
      onClick={handleStageClick}
      aria-label={
        isSimpleMode
          ? "Click to reveal domains one by one, then click Start to open Slide 2"
          : "Domains load automatically; click Start button to open Slide 2"
      }
      className={`relative w-full flex-1 flex flex-col overflow-x-hidden select-none ${
        !allDomainsRevealed ? "cursor-pointer" : "cursor-default"
      }`}
    >
      <style>{`
        @keyframes coverFadeUp {
          0% {
            opacity: 0;
            transform: translateY(16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes domainCardReveal {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes startButtonReveal {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .cover-reveal {
          animation: coverFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .domain-card-anim {
          animation: domainCardReveal 0.48s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .start-cta-anim {
          animation: startButtonReveal 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .cover-reveal,
          .domain-card-anim,
          .start-cta-anim {
            animation: none !important;
          }
        }
      `}</style>

      {/* ── Fixed Full-Viewport Subtle Atmospheric Overlay ── */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background:
              "radial-gradient(ellipse 78% 68% at 50% 45%, rgba(3, 7, 18, 0.08) 0%, rgba(3, 7, 18, 0.18) 60%, rgba(3, 7, 18, 0.34) 100%)",
          }}
        />
        <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[560px] max-w-[90vw] h-[220px] rounded-full bg-cyan-500/[0.08] blur-[110px]" />
      </div>

      {/* ── Centered Presentation Layout: Hero in Middle, Domains Underneath, Start Button at Bottom ── */}
      <div className="relative z-20 w-full flex-1 flex flex-col items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16 py-6 sm:py-8 lg:py-10">
        <div className="flex-[1.05] min-h-4 sm:min-h-8" />

        {/* ── Centerpiece: MTMS Logo & Tagline ── */}
        <div
          className={`${
            isSimpleMode ? "" : "cover-reveal"
          } flex flex-col items-center text-center max-w-3xl w-full mx-auto`}
        >
          <img
            src="/Logo.svg"
            alt="MTMS Engineering"
            className="h-9 sm:h-12 md:h-14 lg:h-[60px] xl:h-[66px] max-w-[85vw] w-auto object-contain brightness-110 drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)]"
          />

          <p className="mt-3.5 sm:mt-4 text-white/95 text-base sm:text-xl md:text-2xl lg:text-[26px] font-light tracking-[0.04em] font-sans leading-snug drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
            Precision-Driven Design &amp;{" "}
            <span className="text-cyan-200/95 font-normal">Consultancy</span>
          </p>

          <div className="mt-5 sm:mt-6 flex flex-col items-center gap-2">
            <div className="w-28 sm:w-36 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.28em] uppercase text-cyan-300/85">
              Engineering Domains
            </span>
          </div>
        </div>

        {/* ── All 6 Domains Under Logo & Tagline ── */}
        <div className="w-full max-w-[1380px] mx-auto mt-4 sm:mt-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-3.5 xl:gap-4">
            {COVER_DOMAINS.map((domain, idx) => {
              const isVisible = idx < revealedCount;
              const isArriving =
                isVisible && idx === revealedCount - 1 && !allDomainsRevealed;

              return (
                <div
                  key={domain.id}
                  style={DOMAIN_CARD_STYLE}
                  className={`${
                    isVisible ? "domain-card-anim" : ""
                  } group relative rounded-[20px] sm:rounded-[22px] p-3 sm:p-3.5 flex flex-col items-center justify-between transition-all duration-300 hover:-translate-y-1.5 overflow-hidden ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-5 pointer-events-none"
                  } ${
                    isArriving
                      ? "border border-cyan-300/85 ring-1 ring-cyan-400/50 shadow-[0_0_26px_rgba(34,211,238,0.28),0_20px_50px_rgba(0,0,0,0.45)] scale-[1.02]"
                      : "border border-white/30 hover:border-cyan-300/70"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-14 z-0 h-36 w-36 rounded-full bg-[#55b6c8]/20 blur-2xl transition-transform duration-700 ease-out group-hover:scale-125"
                  />

                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-5 top-0 z-0 h-px transition-colors ${
                      isArriving
                        ? "bg-gradient-to-r from-transparent via-cyan-200/95 to-transparent"
                        : "bg-gradient-to-r from-transparent via-white/65 group-hover:via-cyan-200/90 to-transparent"
                    }`}
                  />

                  <div className="relative z-10 w-full h-20 sm:h-28 md:h-[112px] lg:h-[108px] xl:h-[126px] flex items-center justify-center">
                    <picture className="w-full h-full flex items-center justify-center">
                      {domain.webp && (
                        <source srcSet={domain.webp} type="image/webp" />
                      )}
                      <img
                        src={domain.src}
                        alt={domain.alt}
                        decoding="async"
                        className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-500"
                      />
                    </picture>
                  </div>

                  <div className="relative z-10 w-full mt-2 pt-2 border-t border-white/15 group-hover:border-cyan-300/40 transition-colors flex items-center justify-center min-h-[2.35rem]">
                    <span className="text-[11.5px] sm:text-[12.5px] xl:text-[13.5px] font-medium tracking-wide text-white/95 group-hover:text-cyan-100 transition-colors text-center leading-snug font-[Poppins,sans-serif]">
                      {domain.title}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex-[0.55] min-h-4 sm:min-h-8" />

        {/* ── Bottom CTA Slot ── */}
        <div className="relative z-20 min-h-12 flex flex-wrap items-center justify-center gap-3 pb-2 sm:pb-1">
          {allDomainsRevealed ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext?.();
              }}
              className="start-cta-anim px-8 py-2.5 rounded-full bg-[#122234]/85 hover:bg-[#193048] active:scale-95 border border-cyan-400/55 hover:border-cyan-300/90 backdrop-blur-md text-white text-sm font-medium tracking-wide transition-all shadow-[0_6px_26px_rgba(0,0,0,0.55),0_0_20px_rgba(34,211,238,0.22)] flex items-center gap-2.5 group cursor-pointer"
            >
              <span>Start</span>
              <span className="text-cyan-300 group-hover:translate-x-1 transition-transform text-xs">
                →
              </span>
            </button>
          ) : isSimpleMode ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
            >
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/15 backdrop-blur-md">
                {COVER_DOMAINS.map((d, i) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setRevealedCount(i + 1)}
                    title={`Show up to ${d.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      i < revealedCount
                        ? "w-4 bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.85)]"
                        : "w-1.5 bg-white/25 hover:bg-white/45"
                    }`}
                  />
                ))}
                <span className="text-[11px] font-mono text-cyan-300/90 ml-1 tabular-nums">
                  {revealedCount} / {TOTAL_DOMAINS}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setRevealedCount((c) => Math.min(TOTAL_DOMAINS, c + 1))}
                className="px-4 py-1.5 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/45 text-cyan-200 text-xs font-mono font-semibold transition-all cursor-pointer"
              >
                Next Domain +
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/15 backdrop-blur-md">
              <div className="flex items-center gap-1.5">
                {COVER_DOMAINS.map((d, i) => (
                  <span
                    key={d.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i < revealedCount
                        ? "w-4 bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.85)]"
                        : "w-1.5 bg-white/20"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-mono text-cyan-300/90 ml-1 tabular-nums">
                {revealedCount} / {TOTAL_DOMAINS}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
