import { useState, useEffect, useCallback } from "react";
import Reveal from "../ui/Reveal";

const FACILITY_FEATURES = [
  {
    id: "secure",
    step: 1,
    labelLine1: "Secure",
    labelLine2: "Environment",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L4 5.5v5.5c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V5.5L12 2z" />
        <path
          d="M12 4.1L6 6.7v4.3c0 4.3 2.8 8.4 6 9.6V4.1z"
          fill="white"
          fillOpacity="0.35"
        />
      </svg>
    ),
  },
  {
    id: "surveillance",
    step: 2,
    labelLine1: "24-hour",
    labelLine2: "Surveillance",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 16h2.5v2.5H3V16zm1.5-6.5h2v6.5h-2v-6.5zm2 4.5h2.5v2H6.5v-2z" />
        <path d="M10 8.2l9-4.2a1 1 0 011.3.5l1.6 3.4a1 1 0 01-.5 1.3l-9 4.2a1 1 0 01-1.3-.5l-1.6-3.4a1 1 0 01.5-1.3z" />
        <ellipse
          cx="10.8"
          cy="11.2"
          rx="1.3"
          ry="2.3"
          transform="rotate(-25 10.8 11.2)"
          fill="#060c18"
        />
      </svg>
    ),
  },
  {
    id: "broadband",
    step: 3,
    labelLine1: "High-speed",
    labelLine2: "broadband",
    icon: (
      <svg
        className="w-6 h-6 sm:w-7 sm:h-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 9a11.5 11.5 0 0 1 15 0" />
        <path d="M8 13a6.5 6.5 0 0 1 8 0" />
        <circle cx="12" cy="17.5" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

const STUDIO_PHOTOS = [
  {
    id: "secure-access",
    step: 1,
    src: "/office/studio-secure.jpg",
    alt: "MTMS Secure Access Engineering Studio",
    tag: "01 · SECURE ACCESS",
    title: "Access-Controlled CAD Studio",
    flexClass: "md:flex-[0.78]",
    objectPos: "object-[46%_center]",
  },
  {
    id: "surveillance-bay",
    step: 2,
    src: "/office/studio-surveillance.jpg",
    alt: "MTMS 24/7 Monitored CAD Operations Bay",
    tag: "02 · 24/7 SURVEILLANCE",
    title: "Monitored Operations Bay",
    flexClass: "md:flex-[1.28]",
    objectPos: "object-[54%_42%]",
  },
  {
    id: "cad-workstation",
    step: 3,
    src: "/office/studio-workstation.jpg",
    alt: "MTMS Connected High-Speed CAD Workstation",
    tag: "03 · HIGH-SPEED WORKSTATIONS",
    title: "Connected Dual-Display Stations",
    flexClass: "md:flex-[1.30]",
    objectPos: "object-[42%_52%]",
  },
];

const TOTAL_PHOTOS = STUDIO_PHOTOS.length;

const SHELL_GLASS_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.16), transparent 46%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.14), transparent 48%), linear-gradient(145deg, rgba(255,255,255,0.08), rgba(7,18,32,0.72) 52%, rgba(14,48,66,0.56))",
  backdropFilter: "blur(18px) saturate(150%)",
  WebkitBackdropFilter: "blur(18px) saturate(150%)",
};

const FEATURE_GLASS_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.24), transparent 48%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.2), transparent 50%), linear-gradient(140deg, rgba(255,255,255,0.14), rgba(9,22,38,0.74) 55%, rgba(20,68,87,0.58))",
  backdropFilter: "blur(12px) saturate(155%)",
  WebkitBackdropFilter: "blur(12px) saturate(155%)",
};

export default function Slide09_WorkEnvironment(props) {
  return (
    <Slide09WorkEnvironmentContent
      key={`${props.slideIndex ?? "work-environment"}-${
        props.isSimpleMode ? "simple" : "pres"
      }`}
      {...props}
    />
  );
}

function Slide09WorkEnvironmentContent({
  slideIndex,
  totalSlides,
  onNext,
  registerSubStep,
  isSimpleMode = false,
}) {
  const slideNum =
    slideIndex != null ? String(slideIndex + 1).padStart(2, "0") : "09";
  const totalNum =
    totalSlides != null ? String(totalSlides).padStart(2, "0") : "13";

  const [visibleStep, setVisibleStep] = useState(0);
  const [isAutoSequencing, setIsAutoSequencing] = useState(true);
  const [animCycle, setAnimCycle] = useState(0);
  const allRevealed = visibleStep >= TOTAL_PHOTOS;

  // Automatic 1-by-1 reveal of the 3 studio panels in Presentation Mode only
  useEffect(() => {
    if (isSimpleMode || !isAutoSequencing || visibleStep >= TOTAL_PHOTOS) return;

    const delayMs = visibleStep === 0 ? 260 : 520;
    const timer = setTimeout(() => {
      setVisibleStep((s) => Math.min(TOTAL_PHOTOS, s + 1));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [isSimpleMode, isAutoSequencing, visibleStep]);

  useEffect(() => {
    if (!registerSubStep) return;
    if (isSimpleMode) {
      return registerSubStep({
        canNext: () => visibleStep < TOTAL_PHOTOS,
        next: () => setVisibleStep((s) => Math.min(TOTAL_PHOTOS, s + 1)),
        canPrev: () => visibleStep > 0,
        prev: () => setVisibleStep((s) => Math.max(0, s - 1)),
      });
    }

    if (visibleStep >= TOTAL_PHOTOS) {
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
        setVisibleStep(TOTAL_PHOTOS);
      },
      canPrev: () => false,
      prev: () => {},
    });
  }, [registerSubStep, visibleStep, isSimpleMode, onNext]);

  const advance = useCallback(() => {
    if (visibleStep < TOTAL_PHOTOS) {
      if (isSimpleMode) {
        setVisibleStep((s) => Math.min(TOTAL_PHOTOS, s + 1));
      } else {
        setIsAutoSequencing(false);
        setVisibleStep(TOTAL_PHOTOS);
      }
    } else {
      onNext?.();
    }
  }, [isSimpleMode, visibleStep, onNext]);

  const replayCascade = (e) => {
    e?.stopPropagation?.();
    setVisibleStep(0);
    setIsAutoSequencing(true);
    setAnimCycle((k) => k + 1);
  };

  const showAllCards = (e) => {
    e?.stopPropagation?.();
    setIsAutoSequencing(false);
    setVisibleStep(TOTAL_PHOTOS);
  };

  return (
    <div
      onClick={advance}
      className="relative w-full flex-1 flex flex-col justify-center items-center py-1 sm:py-2 select-none cursor-pointer"
    >
      <style>{`
        @keyframes photoCardReveal {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      {/* Main Outer Frosted Glass Container */}
      <div
        style={SHELL_GLASS_STYLE}
        className="relative z-10 w-full max-w-[1380px] xl:max-w-[1440px] mx-auto h-auto md:min-h-[450px] md:h-[calc(100vh-190px)] md:max-h-[620px] p-3.5 sm:p-5 lg:p-6 rounded-[24px] sm:rounded-[34px] border border-white/25 shadow-[0_24px_64px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.28)] flex flex-col justify-between overflow-hidden"
      >
        {/* Top edge specular reflection line */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-cyan-200/55 to-transparent pointer-events-none"
        />

        {/* Header: Title Left, 3 Glassy Feature Pods Right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-2.5 sm:mb-3 w-full flex-shrink-0">
          <Reveal delay={0.05} y={-8}>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1 sm:mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-mono text-[11px] sm:text-xs tracking-wider font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  {slideNum} / {totalNum}
                </span>
                <span className="text-gray-400 text-[11px] sm:text-xs font-mono tracking-wider uppercase">
                  INFRASTRUCTURE &amp; ENVIRONMENT
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] xl:text-[42px] font-bold font-sans text-white tracking-tight leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
                Excellent Work
                <br />
                Environment
              </h1>
            </div>
          </Reveal>

          <div className="grid grid-cols-3 sm:flex sm:items-center gap-2 sm:gap-3.5 pb-0.5">
            {FACILITY_FEATURES.map((feat) => {
              const isActive = visibleStep === feat.step;

              return (
                <div
                  key={`${animCycle}-${feat.id}`}
                  style={isActive ? undefined : FEATURE_GLASS_STYLE}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAutoSequencing(false);
                    setVisibleStep(feat.step);
                  }}
                  className={`px-2 py-2 sm:px-4 sm:py-2.5 rounded-2xl flex flex-col items-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group sm:min-w-[114px] ${
                    isActive
                      ? "bg-cyan-500/20 border border-cyan-300/80 text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,0.32),inset_0_1px_1px_rgba(255,255,255,0.55)] scale-[1.03] sm:scale-[1.04] backdrop-blur-xl"
                      : "border border-white/25 text-white shadow-lg hover:border-cyan-300/60 hover:-translate-y-0.5"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-3 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
                  />

                  <div
                    className={`transition-all duration-300 ${
                      isActive
                        ? "text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.7)] scale-110"
                        : "text-cyan-100/95 group-hover:text-cyan-200"
                    }`}
                  >
                    {feat.icon}
                  </div>
                  <span
                    className={`text-[10px] sm:text-xs font-sans leading-tight mt-1.5 transition-colors duration-300 ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-white/90 font-medium group-hover:text-white"
                    }`}
                  >
                    {feat.labelLine1}
                    <br />
                    {feat.labelLine2}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3-Panel Studio Gallery */}
        <div className="flex flex-col md:flex-row items-stretch gap-3 sm:gap-3.5 lg:gap-4 md:flex-1 md:min-h-0 w-full my-1 sm:my-1.5">
          {STUDIO_PHOTOS.map((photo) => {
            const isRevealed = visibleStep >= photo.step;
            const isActive = visibleStep === photo.step;

            return (
              <div
                key={`${animCycle}-${photo.id}`}
                onClick={(e) => {
                  if (allRevealed) return;
                  e.stopPropagation();
                  if (isSimpleMode) {
                    setVisibleStep((s) => Math.min(TOTAL_PHOTOS, s + 1));
                  } else {
                    setIsAutoSequencing(false);
                    setVisibleStep(TOTAL_PHOTOS);
                  }
                }}
                className={`w-full md:w-auto ${photo.flexClass} h-44 sm:h-52 md:h-full md:min-h-0 rounded-2xl sm:rounded-[22px] overflow-hidden transition-all duration-500 relative group ${
                  isRevealed
                    ? isActive
                      ? "border-2 border-cyan-300/90 ring-2 ring-cyan-400/35 shadow-[0_0_28px_rgba(34,211,238,0.35),0_16px_38px_rgba(0,0,0,0.5)] scale-[1.008] z-10 opacity-100"
                      : "border border-white/25 hover:border-cyan-300/65 shadow-[0_14px_34px_rgba(0,0,0,0.45)] opacity-95 hover:opacity-100"
                    : "border border-white/15 bg-[#081526]/45 backdrop-blur-md opacity-50 hover:opacity-75"
                }`}
              >
                {isRevealed ? (
                  <>
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      decoding="async"
                      style={{
                        animation:
                          "photoCardReveal 0.55s cubic-bezier(0.16, 1, 0.3, 1) both",
                      }}
                      className={`w-full h-full object-cover ${photo.objectPos} contrast-[1.03] saturate-[1.04] group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                    />

                    {/* Subtle dark-navy vignette framing bottom caption */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#040c18]/90 via-[#040c18]/40 to-transparent"
                    />

                    {/* Top specular hairline */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-4 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
                    />

                    {/* Clean studio caption overlay */}
                    <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex flex-col gap-0.5">
                      <span className="text-[10px] font-mono tracking-[0.16em] text-cyan-300/90 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                        {photo.tag}
                      </span>
                      <span className="text-xs sm:text-[13px] font-medium text-white/95 font-sans tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] truncate">
                        {photo.title}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/40 p-4 text-center">
                    <div className="w-9 h-9 rounded-full border border-dashed border-cyan-300/35 flex items-center justify-center text-cyan-200/70 mb-2 font-mono text-xs">
                      {String(photo.step).padStart(2, "0")}
                    </div>
                    <span className="text-[10px] font-mono tracking-[0.16em] text-cyan-200/75 uppercase">
                      {photo.tag}
                    </span>
                    <span className="text-[10px] font-mono tracking-wider text-white/35 mt-1">
                      CLICK TO REVEAL
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Progress & Controls */}
        <div className="mt-2.5 pt-2.5 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 w-full border-t border-white/10 flex-shrink-0">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {STUDIO_PHOTOS.map((photo) => {
              const isRevealed = photo.step <= visibleStep;
              const isCurrent = photo.step === visibleStep && !allRevealed;

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAutoSequencing(false);
                    setVisibleStep(photo.step);
                  }}
                  title={`Jump to ${photo.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "w-6 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                      : isRevealed
                      ? "w-4 bg-cyan-500/60 hover:bg-cyan-400"
                      : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                />
              );
            })}
            <span className="text-[11px] font-mono text-cyan-300 ml-1 sm:ml-2 whitespace-nowrap">
              {visibleStep} / {TOTAL_PHOTOS} Views Revealed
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
                      setVisibleStep((s) => Math.min(TOTAL_PHOTOS, s + 1));
                    }}
                    className="px-3 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 font-semibold transition-all cursor-pointer whitespace-nowrap"
                  >
                    Reveal Next +
                  </button>
                )}
                <button
                  type="button"
                  onClick={showAllCards}
                  title="Reveal all studio views at once"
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
                  title="Replay sequence from first view"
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
    </div>
  );
}
