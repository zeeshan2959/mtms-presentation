import { useState, useEffect, useCallback } from "react";
import Reveal from "../ui/Reveal";

const SECTORS = [
  {
    id: "automotive",
    title: "Automotive",
    subtitle: "EV Platforms, BIW & Powertrain Systems",
    image: "/sectors/automotive-cutaway.png",
  },
  {
    id: "railway",
    title: "Railway",
    subtitle: "Rolling Stock, Bogies & Interiors",
    image: "/sectors/railway-cutaway.png",
  },
  {
    id: "marine",
    title: "Marine",
    subtitle: "Vessels, Propulsion & Hull Packaging",
    image: "/sectors/marine-cutaway.png",
  },
  {
    id: "industrial",
    title: "Industrial Machinery",
    subtitle: "CNC Automation, Robotics & Hydraulics",
    image: "/sectors/industrial-cutaway.png",
  },
  {
    id: "appliances",
    title: "Home Appliances",
    subtitle: "Smart Appliances & Consumer Hardware",
    image: "/sectors/appliances-cutaway.png",
  },
];

const TOTAL_SECTORS = SECTORS.length;

const SECTOR_CARD_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.28), transparent 46%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.22), transparent 48%), linear-gradient(140deg, rgba(255,255,255,0.18), rgba(9,22,38,0.78) 52%, rgba(20,68,87,0.62))",
  backdropFilter: "blur(10px) saturate(155%)",
  WebkitBackdropFilter: "blur(10px) saturate(155%)",
};

export default function Slide02_WhoWeAre(props) {
  return (
    <Slide02WhoWeAreContent
      key={`${props.slideIndex ?? "who-we-are"}-${props.isSimpleMode ? "simple" : "pres"}`}
      {...props}
    />
  );
}

function Slide02WhoWeAreContent({
  registerSubStep,
  onNext,
  isSimpleMode = false,
}) {
  // Presentation Mode: auto-reveals 0 -> 5. Simple Mode: starts at 1 and reveals 1-by-1 on clicks.
  const [visibleCount, setVisibleCount] = useState(() => (isSimpleMode ? 1 : 0));
  const [isAutoSequencing, setIsAutoSequencing] = useState(true);
  const allRevealed = visibleCount >= TOTAL_SECTORS;

  // Automatic 1-by-1 reveal of all 5 sector cards in Presentation Mode
  useEffect(() => {
    if (isSimpleMode || !isAutoSequencing || visibleCount >= TOTAL_SECTORS) return;

    const delayMs = visibleCount === 0 ? 240 : 420;
    const timer = setTimeout(() => {
      setVisibleCount((c) => Math.min(TOTAL_SECTORS, c + 1));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [isSimpleMode, isAutoSequencing, visibleCount]);

  // Register sub-steps with PresentationViewer
  useEffect(() => {
    if (!registerSubStep) return;
    if (isSimpleMode) {
      return registerSubStep({
        canNext: () => visibleCount < TOTAL_SECTORS,
        next: () => setVisibleCount((c) => Math.min(TOTAL_SECTORS, c + 1)),
        canPrev: () => visibleCount > 1,
        prev: () => setVisibleCount((c) => Math.max(1, c - 1)),
      });
    }

    if (visibleCount >= TOTAL_SECTORS) {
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
        setVisibleCount(TOTAL_SECTORS);
      },
      canPrev: () => false,
      prev: () => {},
    });
  }, [registerSubStep, visibleCount, isSimpleMode, onNext]);

  const showAllSectors = useCallback((e) => {
    e?.stopPropagation?.();
    setIsAutoSequencing(false);
    setVisibleCount(TOTAL_SECTORS);
  }, []);

  const replaySectors = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setVisibleCount(isSimpleMode ? 1 : 0);
      setIsAutoSequencing(true);
    },
    [isSimpleMode]
  );

  const handleRightAreaClick = useCallback(() => {
    if (visibleCount < TOTAL_SECTORS) {
      if (isSimpleMode) {
        setVisibleCount((c) => Math.min(TOTAL_SECTORS, c + 1));
      } else {
        setIsAutoSequencing(false);
        setVisibleCount(TOTAL_SECTORS);
      }
    } else {
      onNext?.();
    }
  }, [isSimpleMode, visibleCount, onNext]);

  return (
    <div className="relative min-h-[calc(100vh-140px)] w-full flex flex-col lg:flex-row items-center justify-between gap-5 lg:gap-8 px-3.5 sm:px-8 md:px-12 lg:px-16 py-3 sm:py-6 overflow-x-hidden lg:overflow-hidden">
      {/* Left Side: Headline & Mission Statement */}
      <div className="w-full lg:w-[44%] xl:w-[45%] flex flex-col justify-center z-20">
        <Reveal delay={0.05} y={-12}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs font-mono tracking-widest uppercase mb-3 sm:mb-4 backdrop-blur-md w-fit">
            <span>02</span>
            <span>/</span>
            <span>Who We Are</span>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={16}>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] xl:text-7xl font-bold text-white tracking-tight leading-tight font-sans mb-3 sm:mb-5">
            Who We Are
          </h1>
        </Reveal>

        <Reveal delay={0.2} y={16}>
          <p className="text-white/85 text-sm sm:text-lg md:text-xl lg:text-[22px] font-light leading-relaxed max-w-xl font-sans mb-5 sm:mb-7">
            MTMS Engineering is a precision-driven design and engineering consultancy serving the OEMs and Tier-1 suppliers for:
          </p>
        </Reveal>

        {/* Interactive Step Progress Dots & Actions */}
        <Reveal delay={0.3} y={16}>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {SECTORS.map((sector, i) => (
                <button
                  type="button"
                  key={sector.id}
                  onClick={() => {
                    setIsAutoSequencing(false);
                    setVisibleCount(i + 1);
                  }}
                  title={`Show up to ${sector.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i < visibleCount
                      ? "w-6 sm:w-8 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                      : "w-2 sm:w-2.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
              <span className="text-xs font-mono text-cyan-300/80 ml-1.5 sm:ml-2 tabular-nums whitespace-nowrap">
                {visibleCount} / {TOTAL_SECTORS}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 mt-1">
              {!allRevealed ? (
                isSimpleMode ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => Math.min(TOTAL_SECTORS, c + 1))}
                      className="px-3.5 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 text-xs font-mono font-semibold transition-all cursor-pointer"
                    >
                      Reveal Next +
                    </button>
                    <button
                      type="button"
                      onClick={showAllSectors}
                      className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-cyan-300 text-xs font-mono transition-all cursor-pointer"
                    >
                      Show All ↷
                    </button>
                  </>
                ) : (
                  <>
                    <span className="text-xs text-gray-400 font-mono tracking-wide">
                      Loading sectors…
                    </span>
                    <button
                      type="button"
                      onClick={showAllSectors}
                      className="px-3 py-1 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-300 text-xs font-mono transition-all cursor-pointer"
                    >
                      Show All ↷
                    </button>
                  </>
                )
              ) : (
                <>
                  <button
                    type="button"
                    onClick={replaySectors}
                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-cyan-300 hover:text-white text-xs font-mono transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <span>↺</span> Replay
                  </button>
                  <button
                    type="button"
                    onClick={() => onNext?.()}
                    className="px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-mono font-semibold shadow-lg shadow-cyan-500/25 transition-all cursor-pointer hover:brightness-110"
                  >
                    Next Slide →
                  </button>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Right Side: 5 Frosted Glass Sector Cards with Transparent 3D CAD Cutaways */}
      <div
        onClick={handleRightAreaClick}
        title={
          !allRevealed
            ? isSimpleMode
              ? "Click to reveal next sector"
              : "Click to reveal all sectors"
            : "Click to advance to next slide"
        }
        className="w-full lg:w-[56%] xl:w-[55%] flex flex-col justify-between gap-2.5 sm:gap-3 lg:h-[calc(100vh-164px)] lg:min-h-[520px] lg:max-h-[740px] relative cursor-pointer select-none z-20"
      >
        {SECTORS.map((sector, index) => {
          const isVisible = index < visibleCount;
          const isCurrent =
            isVisible && index === visibleCount - 1 && !allRevealed;

          return (
            <div
              key={sector.id}
              style={SECTOR_CARD_STYLE}
              className={`group relative lg:flex-1 min-h-[84px] sm:min-h-[104px] lg:min-h-0 rounded-[18px] sm:rounded-[20px] overflow-hidden transition-all duration-500 ease-out items-center justify-between px-3.5 sm:px-6 py-2 ${
                isVisible
                  ? "flex opacity-100 translate-x-0"
                  : "hidden lg:flex opacity-0 translate-x-16 pointer-events-none"
              } ${
                isCurrent
                  ? "border border-cyan-300/80 shadow-[0_0_28px_rgba(34,211,238,0.24),0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] scale-[1.01]"
                  : "border border-white/25 hover:border-cyan-300/65 shadow-[0_20px_50px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(112,210,227,0.12)] hover:-translate-x-1"
              }`}
            >
              {/* Top Specular Glass Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/60 group-hover:via-cyan-200/90 to-transparent transition-colors"
              />

              {/* Subtle Top-Right Teal Glow Orb */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#55b6c8]/20 blur-2xl transition-transform duration-700 group-hover:scale-125"
              />

              {/* Left: Transparent 3D CAD Cutaway Graphic */}
              <div className="relative z-10 w-[44%] sm:w-[46%] h-full flex items-center justify-center pr-2">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 inset-y-2 rounded-full bg-cyan-400/[0.12] group-hover:bg-cyan-400/[0.22] blur-xl transition-colors"
                />
                <img
                  src={sector.image}
                  alt={sector.title}
                  decoding="async"
                  className="relative z-10 max-h-[88%] max-w-full w-auto object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.75)] group-hover:scale-[1.06] transition-transform duration-500"
                />
              </div>

              {/* Right: Clean Sector Index, Title & Subtitle */}
              <div className="relative z-10 flex-1 flex flex-col items-end justify-center text-right pl-3">
                <div className="inline-flex items-center gap-1.5 mb-1">
                  {isCurrent && (
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                  )}
                  <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-cyan-300/80">
                    Sector 0{index + 1}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl md:text-[22px] xl:text-2xl font-semibold tracking-wide text-white group-hover:text-cyan-100 transition-colors leading-tight font-[Poppins,sans-serif] drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                  {sector.title}
                </h2>

                <p className="hidden sm:block mt-1 text-[11px] xl:text-xs text-slate-300/80 font-[Poppins,sans-serif] tracking-wide">
                  {sector.subtitle}
                </p>

                <div className="mt-2 w-10 group-hover:w-16 h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan-400/60 to-cyan-300 transition-all duration-300" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
