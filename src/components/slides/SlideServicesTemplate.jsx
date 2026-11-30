import { useState, useEffect, useCallback } from "react";
import Reveal from "../ui/Reveal";
import { SERVICES_LIST } from "../../config/servicesData";
import {
  CatiaLogo,
  SiemensNxLogo,
  CreoLogo,
  SolidWorksLogo,
  TeamcenterLogo,
  EnoviaLogo,
  CodepLogo,
  RamsisLogo,
  AnsysLogo,
  HyperMeshLogo,
  SimcenterLogo,
} from "./ToolLogos";

const RIGHT_PANEL_GLASS_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.18), transparent 46%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.14), transparent 48%), linear-gradient(145deg, rgba(255,255,255,0.09), rgba(7,18,32,0.72) 52%, rgba(14,48,66,0.56))",
  backdropFilter: "blur(18px) saturate(150%)",
  WebkitBackdropFilter: "blur(18px) saturate(150%)",
};

const SERVICE_CARD_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.26), transparent 46%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.20), transparent 48%), linear-gradient(140deg, rgba(255,255,255,0.16), rgba(9,22,38,0.74) 52%, rgba(20,68,87,0.60))",
  backdropFilter: "blur(14px) saturate(155%)",
  WebkitBackdropFilter: "blur(14px) saturate(155%)",
};

const SERVICE_CARD_ACTIVE_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(34,211,238,0.34), transparent 48%), radial-gradient(ellipse at 0% 100%, rgba(14,116,144,0.26), transparent 50%), linear-gradient(140deg, rgba(255,255,255,0.20), rgba(8,24,42,0.78) 52%, rgba(20,82,102,0.66))",
  backdropFilter: "blur(16px) saturate(160%)",
  WebkitBackdropFilter: "blur(16px) saturate(160%)",
};

// Map tool logo identifiers to their authentic vector components
function RenderToolLogo({ logoKey, className = "h-full w-auto max-w-full" }) {
  switch (logoKey) {
    case "catia":
      return <CatiaLogo className={className} />;
    case "siemens-nx":
      return <SiemensNxLogo className={className} />;
    case "creo":
      return <CreoLogo className={className} />;
    case "solidworks":
      return <SolidWorksLogo className={className} />;
    case "teamcenter":
      return <TeamcenterLogo className={className} />;
    case "enovia":
      return <EnoviaLogo className={className} />;
    case "codep":
      return <CodepLogo className={className} />;
    case "ramsis":
      return <RamsisLogo className={className} />;
    case "ansys":
      return <AnsysLogo className={className} />;
    case "hypermesh":
      return <HyperMeshLogo className={className} />;
    case "simcenter":
      return <SimcenterLogo className={className} />;
    default:
      return <TeamcenterLogo className={className} />;
  }
}

export default function SlideServicesTemplate(props) {
  return (
    <SlideServicesContent
      key={`${props.serviceIndex ?? 0}-${props.slideIndex ?? "services"}-${
        props.isSimpleMode ? "simple" : "pres"
      }`}
      {...props}
    />
  );
}

function SlideServicesContent({
  serviceIndex = 0,
  onNext,
  onGoTo,
  registerSubStep,
  slideIndex,
  totalSlides,
  isSimpleMode = false,
}) {
  const currentService = SERVICES_LIST[serviceIndex] || SERVICES_LIST[0];

  // 6 sequential steps:
  // Presentation Mode reveals steps automatically; Simple Mode reveals steps 1-by-1 on clicks.
  // Step 1: Core Tools card (5 tools stagger in)
  // Step 2: Core Skills card appears with Skill 1
  // Step 3: Skill 2 reveals
  // Step 4: Skill 3 reveals
  // Step 5: Skill 4 reveals
  // Step 6: Program Overview card appears
  const [currentStep, setCurrentStep] = useState(1);
  const [isAutoSequencing, setIsAutoSequencing] = useState(true);
  const [animCycleKey, setAnimCycleKey] = useState(0);
  const activeStep = currentStep;

  // Automatic 1-by-1 progression timer in Presentation Mode only
  useEffect(() => {
    if (isSimpleMode || !isAutoSequencing || currentStep >= 6) return;

    const delayMs = currentStep === 1 ? 900 : currentStep === 5 ? 460 : 380;
    const timer = setTimeout(() => {
      setCurrentStep((s) => Math.min(6, s + 1));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [isSimpleMode, isAutoSequencing, currentStep]);

  // Hook sub-steps into global Presentation navigation (keyboard arrow keys & dock)
  useEffect(() => {
    if (!registerSubStep) return;
    if (isSimpleMode) {
      return registerSubStep({
        canNext: () => currentStep < 6,
        next: () => setCurrentStep((s) => Math.min(6, s + 1)),
        canPrev: () => currentStep > 1,
        prev: () => setCurrentStep((s) => Math.max(1, s - 1)),
      });
    }

    if (currentStep >= 6) {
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
        if (isAutoSequencing) {
          setIsAutoSequencing(false);
          setCurrentStep(6);
        } else {
          setCurrentStep((s) => Math.min(6, s + 1));
        }
      },
      canPrev: () => currentStep > 1,
      prev: () => {
        setIsAutoSequencing(false);
        setCurrentStep((s) => Math.max(1, s - 1));
      },
    });
  }, [registerSubStep, currentStep, isAutoSequencing, isSimpleMode, onNext]);

  // Handle click on right panel:
  // Simple Mode advances +1 step; Presentation Mode finishes auto-reveal; at Step 6 moves to next slide.
  const advanceStage = useCallback(() => {
    if (currentStep < 6) {
      if (isSimpleMode) {
        setCurrentStep((s) => Math.min(6, s + 1));
      } else {
        setIsAutoSequencing(false);
        setCurrentStep(6);
      }
    } else {
      onNext?.();
    }
  }, [isSimpleMode, currentStep, onNext]);

  const replaySequence = (e) => {
    e?.stopPropagation?.();
    setCurrentStep(1);
    setIsAutoSequencing(true);
    setAnimCycleKey((k) => k + 1);
  };

  const showAllCards = (e) => {
    e?.stopPropagation?.();
    setIsAutoSequencing(false);
    setCurrentStep(6);
  };

  // Jump directly to any of the 4 service slides (Slide 4, 5, 6, 7 -> index 3, 4, 5, 6)
  const handleMenuClick = (targetServiceIndex, e) => {
    e?.stopPropagation?.();
    onGoTo?.(3 + targetServiceIndex);
  };

  const currentSlideNumber =
    slideIndex != null
      ? String(slideIndex + 1).padStart(2, "0")
      : String(serviceIndex + 4).padStart(2, "0");
  const totalNum =
    totalSlides != null ? String(totalSlides).padStart(2, "0") : "13";

  const servicePillarNumber = String(serviceIndex + 1).padStart(2, "0");
  const descriptionParagraphs = currentService.description
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const isToolsHighlighted = activeStep === 1;
  const isSkillsHighlighted = activeStep >= 2 && activeStep <= 5;
  const isOverviewHighlighted = activeStep >= 6;

  return (
    <div className="relative w-full max-w-[1560px] mx-auto flex-1 flex flex-col justify-center py-0 select-none">
      {/* CSS Animation Keyframes & Short-Viewport Fit Adjustments */}
      <style>{`
        @keyframes cardMoveUpSmooth {
          0% {
            opacity: 0;
            transform: translateY(24px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes logoMoveUpOneByOne {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.94);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes skillItemFadeUp {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes descContentFade {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-height: 820px) and (min-width: 1024px) {
          .services-right-panel {
            padding: 0.875rem 1.125rem !important;
          }
          .services-right-header {
            margin-bottom: 0.5rem !important;
          }
          .services-mid-grid {
            gap: 0.625rem !important;
            margin-bottom: 0.5rem !important;
          }
          .services-inner-card {
            padding: 0.75rem 0.875rem !important;
          }
          .services-tool-logo {
            height: 24px !important;
          }
          .services-tool-pod {
            padding-top: 0.3rem !important;
            padding-bottom: 0.3rem !important;
          }
          .services-skill-row {
            padding-top: 0.35rem !important;
            padding-bottom: 0.35rem !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .service-anim {
            animation: none !important;
          }
        }
      `}</style>

      <div className="w-full flex flex-col lg:flex-row items-stretch justify-between gap-4 lg:gap-6 lg:min-h-[min(calc(100vh-196px),660px)]">
        {/* ── Left Sidebar: Preserved Navigation & Step Controls ── */}
        <div className="w-full lg:w-[34%] xl:w-[32%] flex flex-col justify-between px-1 sm:px-4 lg:pl-6 lg:pr-2 py-1 sm:py-2 lg:py-3 z-20 flex-shrink-0 select-none">
          {/* Header: Badge & Title */}
          <Reveal delay={0.05} y={-10}>
            <div className="flex items-center gap-2.5 mb-1.5 sm:mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-mono text-xs tracking-wider font-semibold">
                {currentSlideNumber} / {totalNum}
              </span>
              <span className="text-gray-400 text-xs font-mono tracking-wider">SERVICES</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold font-daminga text-white tracking-tight leading-none">
              Services
            </h2>
          </Reveal>

          {/* 4 Premium Service Navigation Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-2 lg:gap-2.5 my-auto py-2.5 lg:py-2">
            {SERVICES_LIST.map((srv, idx) => {
              const isActive = idx === serviceIndex;
              const tabNumber = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={srv.id}
                  onClick={(e) => handleMenuClick(idx, e)}
                  className={`text-left transition-all duration-300 rounded-2xl cursor-pointer ${
                    isActive
                      ? "bg-white text-slate-900 shadow-2xl shadow-cyan-950/40 p-3 sm:p-3.5 border-l-4 border-cyan-500 lg:scale-[1.02]"
                      : "bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/30 text-white/70 hover:text-white p-2.5 sm:p-3 lg:hover:translate-x-1"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                        isActive
                          ? "bg-cyan-500 text-white"
                          : "bg-white/10 text-white/50 group-hover:text-cyan-300"
                      }`}
                    >
                      {tabNumber}
                    </span>

                    {isActive && (
                      <div className="flex items-center gap-1.5 text-cyan-700 font-mono text-[10px] font-bold uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                        <span>Active</span>
                      </div>
                    )}
                  </div>

                  <p
                    className={`text-xs sm:text-[12.5px] md:text-[13px] leading-snug font-sans transition-colors ${
                      isActive ? "font-bold text-slate-900" : "font-medium text-white/80"
                    }`}
                  >
                    {srv.menuLabel}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Step Controller & Cascade Navigator */}
          <div className="flex flex-col gap-2.5 pt-2.5 sm:pt-3 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {/* Visual 6-Step Progress Indicator */}
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { step: 1, label: "Core Tools" },
                  { step: 2, label: "Skill 1" },
                  { step: 3, label: "Skill 2" },
                  { step: 4, label: "Skill 3" },
                  { step: 5, label: "Skill 4" },
                  { step: 6, label: "Overview" },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.step}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsAutoSequencing(false);
                      setCurrentStep(item.step);
                    }}
                    title={`Jump to ${item.label}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      item.step <= activeStep
                        ? "w-4 sm:w-5 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
                <span className="text-[11px] font-mono text-cyan-300 ml-1 whitespace-nowrap">
                  Step {activeStep}/6
                </span>
              </div>

              {/* Replay Button */}
              <button
                type="button"
                onClick={replaySequence}
                title="Replay sequence animation"
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-cyan-300 hover:text-white text-xs font-mono transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>↺</span> Replay
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {activeStep < 6 ? (
                isSimpleMode ? (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        advanceStage();
                      }}
                      className="px-3 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 transition-all cursor-pointer font-medium whitespace-nowrap"
                    >
                      {activeStep === 1
                        ? "Next: Core Skills +"
                        : activeStep >= 2 && activeStep <= 4
                        ? `Next: Skill ${activeStep} / 4 +`
                        : "Next: Overview +"}
                    </button>
                    <button
                      type="button"
                      onClick={showAllCards}
                      className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-gray-200 transition-all cursor-pointer whitespace-nowrap"
                    >
                      Show All
                    </button>
                  </>
                ) : (
                  <>
                    <span className="text-[11px] text-gray-400 font-mono">
                      Revealing details…
                    </span>
                    <button
                      type="button"
                      onClick={showAllCards}
                      className="px-2.5 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 transition-all cursor-pointer font-medium whitespace-nowrap"
                    >
                      Show All ↷
                    </button>
                  </>
                )
              ) : (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNext?.();
                    }}
                    className="px-3.5 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 transition-all cursor-pointer font-semibold whitespace-nowrap"
                  >
                    Next Slide →
                  </button>
                  <span className="text-[11px] text-white/40 font-mono">All Cards Visible</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ── Right Content Stage: Frosted Dark-Teal Glass Enclosure (Natural Full Height, No Internal Scrollbar) ── */}
        <div
          onClick={advanceStage}
          style={RIGHT_PANEL_GLASS_STYLE}
          title={
            activeStep < 6
              ? "Click to advance reveal step"
              : "Click to advance slide"
          }
          className="services-right-panel w-full lg:w-[66%] xl:w-[68%] flex flex-col justify-between rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] p-4 sm:p-5 lg:p-6 border border-white/25 shadow-[0_24px_64px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.26)] z-20 relative overflow-visible select-none cursor-pointer"
        >
          {/* Decorative top hairline & ambient glow orbs clipped cleanly to container radius */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          >
            <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />
            <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#55b6c8]/[0.14] blur-3xl" />
            <div className="absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-cyan-500/[0.08] blur-3xl" />
          </div>

          {/* Header Title inside Frosted Glass Panel */}
          <div className="services-right-header relative z-10 flex-shrink-0 mb-3 sm:mb-3.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 font-mono text-[10px] tracking-[0.16em] uppercase font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
                Service Pillar {servicePillarNumber}
              </span>
              <span className="hidden sm:inline text-[10px] font-mono tracking-[0.18em] uppercase text-white/45">
                OEM &amp; Tier-1 Engineering
              </span>
            </div>

            <h3 className="text-lg sm:text-xl xl:text-[22px] font-bold font-daminga text-white tracking-tight leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              {currentService.title}
            </h3>

            <div className="mt-2 h-px w-full bg-gradient-to-r from-cyan-400/50 via-white/15 to-transparent" />
          </div>

          {/* ── Middle Grid: Frosted Glass Core Tools & Core Skills Cards ── */}
          <div className="services-mid-grid relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 mb-3.5 sm:mb-4 flex-1">
            {/* ── CARD 1: Core Tools ── */}
            <div
              key={`tools-card-${animCycleKey}`}
              style={{
                ...(isToolsHighlighted ? SERVICE_CARD_ACTIVE_STYLE : SERVICE_CARD_STYLE),
                animation: "cardMoveUpSmooth 0.55s cubic-bezier(0.16, 1, 0.3, 1) both",
              }}
              className={`services-inner-card service-anim relative rounded-[20px] p-3.5 sm:p-4 lg:p-5 text-white flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                isToolsHighlighted
                  ? "border border-cyan-300/80 ring-1 ring-cyan-400/40 shadow-[0_18px_42px_rgba(0,0,0,0.48),0_0_24px_rgba(34,211,238,0.2)]"
                  : "border border-white/25 hover:border-cyan-300/65 shadow-[0_16px_36px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.22)]"
              }`}
            >
              {/* Top Specular Glass Hairline */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-4 top-0 h-px transition-colors ${
                  isToolsHighlighted
                    ? "bg-gradient-to-r from-transparent via-cyan-200/95 to-transparent"
                    : "bg-gradient-to-r from-transparent via-white/60 to-transparent"
                }`}
              />
              {/* Subtle Corner Teal Glow Orb */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#55b6c8]/22 blur-2xl"
              />

              {/* Card Header */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-cyan-400/15 border border-cyan-300/35 text-cyan-300 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.18)]">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                  <h4 className="text-sm sm:text-[15px] font-bold font-daminga text-white tracking-wide">
                    Core Tools
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-cyan-200 uppercase tracking-widest px-2 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-300/35">
                  Tool Suite
                </span>
              </div>

              {/* 5 Uniform Frosted Dark-Slate Tool Pods Stretching to Fill Card Height & Width */}
              <div className="relative z-10 grid grid-cols-2 auto-rows-fr gap-2.5 flex-1">
                {currentService.tools.map((tool, index) => {
                  const isCentered = index === 4;

                  return (
                    <div
                      key={`${animCycleKey}-${tool.name}`}
                      style={{
                        animation: `logoMoveUpOneByOne 0.52s cubic-bezier(0.16, 1, 0.3, 1) ${180 + index * 95}ms both`,
                      }}
                      className={`service-anim flex ${
                        isCentered ? "col-span-2 justify-center" : ""
                      }`}
                    >
                      <div
                        className={`services-tool-pod group relative h-full rounded-xl bg-[#071322]/75 hover:bg-[#0b1f35]/90 border border-white/15 hover:border-cyan-400/60 px-3 py-2 flex flex-col items-center justify-center gap-1 transition-all duration-300 shadow-[0_8px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.14)] hover:-translate-y-0.5 overflow-hidden ${
                          isCentered ? "w-full sm:w-[calc(50%-0.3125rem)]" : "w-full"
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/30 group-hover:via-cyan-300/80 to-transparent transition-colors"
                        />
                        <div className="services-tool-logo w-full h-[32px] sm:h-[34px] flex items-center justify-center">
                          <RenderToolLogo
                            logoKey={tool.logo}
                            className="h-full w-auto max-w-[122px] object-contain"
                          />
                        </div>
                        <span className="text-[10.5px] sm:text-[11px] font-medium text-slate-200 group-hover:text-cyan-200 text-center leading-tight tracking-wide truncate max-w-full transition-colors">
                          {tool.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── CARD 2: Core Skills ── */}
            <div
              key={`skills-card-${animCycleKey}`}
              style={{
                ...(isSkillsHighlighted ? SERVICE_CARD_ACTIVE_STYLE : SERVICE_CARD_STYLE),
                animation:
                  activeStep >= 2
                    ? "cardMoveUpSmooth 0.55s cubic-bezier(0.16, 1, 0.3, 1) both"
                    : "none",
              }}
              className={`services-inner-card service-anim relative rounded-[20px] p-3.5 sm:p-4 lg:p-5 text-white flex-col justify-between overflow-hidden transition-all duration-300 ${
                activeStep >= 2
                  ? "flex opacity-100 translate-y-0"
                  : "hidden lg:flex opacity-0 translate-y-6 pointer-events-none"
              } ${
                isSkillsHighlighted
                  ? "border border-cyan-300/80 ring-1 ring-cyan-400/40 shadow-[0_18px_42px_rgba(0,0,0,0.48),0_0_24px_rgba(34,211,238,0.2)]"
                  : "border border-white/25 hover:border-cyan-300/65 shadow-[0_16px_36px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.22)]"
              }`}
            >
              {/* Top Specular Glass Hairline */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-4 top-0 h-px transition-colors ${
                  isSkillsHighlighted
                    ? "bg-gradient-to-r from-transparent via-cyan-200/95 to-transparent"
                    : "bg-gradient-to-r from-transparent via-white/60 to-transparent"
                }`}
              />
              {/* Subtle Corner Teal Glow Orb */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#55b6c8]/22 blur-2xl"
              />

              {/* Card Header */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-cyan-400/15 border border-cyan-300/35 text-cyan-300 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.18)]">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="12" r="4" />
                      <line x1="12" y1="3" x2="12" y2="5" />
                      <line x1="12" y1="19" x2="12" y2="21" />
                    </svg>
                  </div>
                  <h4 className="text-sm sm:text-[15px] font-bold font-daminga text-white tracking-wide">
                    Core Skills
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-cyan-200 uppercase tracking-widest px-2 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-300/35">
                  Capabilities
                </span>
              </div>

              {/* 4 Balanced Glass Skill Pods Stretching Evenly to Fill Card Height */}
              <div className="relative z-10 flex-1 flex flex-col gap-2">
                {currentService.skills.map((skill, index) => {
                  const isSkillVisible = activeStep >= 2 + index;
                  const isJustRevealed = activeStep === 2 + index;
                  const skillBadge = String(index + 1).padStart(2, "0");

                  return (
                    <div
                      key={`${animCycleKey}-${skill}`}
                      style={{
                        animation: isSkillVisible
                          ? "skillItemFadeUp 0.42s cubic-bezier(0.16, 1, 0.3, 1) both"
                          : "none",
                      }}
                      className={`services-skill-row service-anim flex-1 rounded-xl px-3 py-2 border flex items-center gap-2.5 transition-all duration-300 ${
                        isSkillVisible
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-3 pointer-events-none"
                      } ${
                        isJustRevealed
                          ? "bg-cyan-400/15 border-cyan-300/70 shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                          : "bg-white/[0.06] hover:bg-white/[0.1] border-white/15 hover:border-cyan-300/45"
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg font-mono text-[10px] font-bold flex items-center justify-center flex-shrink-0 border transition-colors ${
                          isJustRevealed
                            ? "bg-cyan-400/25 border-cyan-300/70 text-cyan-200"
                            : "bg-white/10 border-white/20 text-cyan-300"
                        }`}
                      >
                        {skillBadge}
                      </span>
                      <span className="text-xs sm:text-[12.5px] xl:text-[13px] text-white/95 font-medium font-sans leading-snug">
                        {skill}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── CARD 3: Program Overview / Description Card ── */}
          <div
            key={`desc-card-${animCycleKey}`}
            style={{
              ...(isOverviewHighlighted ? SERVICE_CARD_ACTIVE_STYLE : SERVICE_CARD_STYLE),
              animation:
                activeStep >= 6
                  ? "cardMoveUpSmooth 0.55s cubic-bezier(0.16, 1, 0.3, 1) both"
                  : "none",
            }}
            className={`services-inner-card service-anim relative z-10 rounded-[20px] p-3.5 sm:p-4 lg:p-5 text-white flex-shrink-0 overflow-hidden transition-all duration-300 ${
              activeStep >= 6
                ? "block opacity-100 translate-y-0"
                : "hidden lg:block opacity-0 translate-y-6 pointer-events-none"
            } ${
              isOverviewHighlighted
                ? "border border-cyan-300/80 ring-1 ring-cyan-400/40 shadow-[0_18px_42px_rgba(0,0,0,0.48),0_0_24px_rgba(34,211,238,0.2)]"
                : "border border-white/25 hover:border-cyan-300/65 shadow-[0_16px_36px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.22)]"
            }`}
          >
            {/* Top Specular Glass Hairline */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-4 top-0 h-px transition-colors ${
                isOverviewHighlighted
                  ? "bg-gradient-to-r from-transparent via-cyan-200/95 to-transparent"
                  : "bg-gradient-to-r from-transparent via-white/60 to-transparent"
              }`}
            />
            {/* Subtle Corner Teal Glow Orb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#55b6c8]/20 blur-2xl"
            />

            <div
              style={{
                animation:
                  activeStep >= 6
                    ? "descContentFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) 160ms both"
                    : "none",
              }}
              className="service-anim relative z-10"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-cyan-400/15 border border-cyan-300/35 text-cyan-300 flex items-center justify-center">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold font-daminga text-white tracking-wide">
                    Program Overview
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-cyan-200 uppercase tracking-widest px-2 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-300/35">
                  Delivery Scope
                </span>
              </div>

              {/* Description Paragraphs */}
              <div className="space-y-1.5">
                {descriptionParagraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-[11px] sm:text-[11.5px] xl:text-[12px] leading-snug sm:leading-relaxed font-sans ${
                      pIdx > 0
                        ? "pl-3 border-l-2 border-cyan-400/60 text-cyan-100/95"
                        : "text-slate-200/95"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
