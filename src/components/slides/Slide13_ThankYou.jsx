import Reveal from "../ui/Reveal";

const ENCLOSURE_STYLE = {
  background:
    "radial-gradient(ellipse at 12% 15%, rgba(34,211,238,0.14), transparent 45%), radial-gradient(ellipse at 92% 85%, rgba(85,182,200,0.18), transparent 48%), linear-gradient(145deg, rgba(13,34,58,0.68), rgba(6,18,34,0.82) 55%, rgba(8,29,44,0.74))",
  backdropFilter: "blur(22px) saturate(160%)",
  WebkitBackdropFilter: "blur(22px) saturate(160%)",
};

const CONTACT_CARD_STYLE = {
  background:
    "radial-gradient(ellipse at 100% 0%, rgba(85,182,200,0.26), transparent 48%), radial-gradient(ellipse at 0% 100%, rgba(39,112,148,0.20), transparent 50%), linear-gradient(145deg, rgba(255,255,255,0.14), rgba(7,19,35,0.88) 54%, rgba(16,56,74,0.72))",
  backdropFilter: "blur(18px) saturate(155%)",
  WebkitBackdropFilter: "blur(18px) saturate(155%)",
};

export default function Slide13_ThankYou({
  onGoTo,
  slideIndex,
  totalSlides,
  isSimpleMode = false,
}) {
  const slideNum = String((slideIndex ?? 12) + 1).padStart(2, "0");
  const totalNum = String(totalSlides || 13).padStart(2, "0");

  return (
    <div
      key={isSimpleMode ? "thank-you-simple" : "thank-you-pres"}
      aria-label="Thank you slide"
      className="relative w-full max-w-[1320px] mx-auto flex-1 flex flex-col justify-center items-center py-1 select-none"
    >
      {/* Unified Frosted Dark-Teal Glass Showcase Card */}
      <div
        style={ENCLOSURE_STYLE}
        className="relative z-10 w-full rounded-[24px] sm:rounded-[34px] border border-white/20 shadow-[0_28px_72px_rgba(0,0,0,0.7),0_0_40px_rgba(34,211,238,0.08),inset_0_1px_0_rgba(255,255,255,0.24)] overflow-hidden p-5 sm:p-7 lg:p-9 xl:p-10"
      >
        {/* Subtle CAD Wireframe & Exploded Mechanism Accent (Zero Baked Text) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
          <img
            src="/office/what-sets-apart-cad.png"
            alt=""
            decoding="async"
            className="w-full h-full object-cover object-right opacity-[0.16] sm:opacity-[0.22] lg:opacity-[0.26] scale-105 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050f1e]/90 via-[#050f1e]/75 to-[#06182c]/70" />
          <div className="absolute -left-24 -top-24 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#55b6c8]/15 blur-3xl" />
          <div className="absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />
        </div>

        {/* Two-Column Content Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center">
          {/* Left Hero Closing Message */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <Reveal delay={0.05} y={-8}>
              <div className="flex flex-wrap items-center gap-2.5 mb-3 sm:mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 font-mono text-[11px] sm:text-xs tracking-wider font-semibold">
                  {slideNum} / {totalNum}
                </span>
                <span className="inline-flex items-center gap-1.5 text-gray-300/90 text-[11px] sm:text-xs font-mono tracking-[0.18em] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                  PARTNERSHIP &amp; DELIVERY
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1} y={12}>
              <h1 className="text-4xl sm:text-6xl lg:text-[66px] xl:text-[74px] font-bold font-daminga tracking-tight leading-[0.98] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]">
                Thank{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-sky-400">
                  you
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16} y={12}>
              <p className="mt-3 sm:mt-4 text-base sm:text-xl lg:text-[21px] font-light font-sans text-cyan-100/95 tracking-wide leading-snug max-w-xl">
                Precision-Driven Design &amp; Engineering Consultancy — Ready
                for Your Next Program.
              </p>
              <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm font-sans text-slate-300/85 leading-relaxed max-w-lg">
                Dedicated CAD, Digital Mock-Up (DMU), PLM structuring, and CAE
                validation teams aligned with global OEM and Tier-1 workflows.
              </p>
            </Reveal>

            {/* Trust Highlights Strip */}
            <Reveal delay={0.2} y={10}>
              <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2">
                {[
                  "OEM & Tier-1 Ready",
                  "Multi-Time Zone Delivery",
                  "Strict NDA & IP Security",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-mono text-cyan-200/90 backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Primary & Secondary Action Buttons */}
            <Reveal delay={0.25} y={10}>
              <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onGoTo?.(0);
                  }}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 hover:brightness-110 active:scale-95 text-slate-950 text-xs sm:text-sm font-semibold font-sans tracking-wide shadow-[0_10px_28px_rgba(34,211,238,0.3)] transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>↺</span>
                  <span>Restart Presentation</span>
                </button>

                <a
                  href="https://mtmsengineering.com"
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="px-5 py-2.5 rounded-full border border-white/25 hover:border-cyan-300/75 bg-white/[0.06] hover:bg-white/[0.12] text-white hover:text-cyan-200 text-xs sm:text-sm font-medium font-sans tracking-wide transition-all backdrop-blur-md flex items-center gap-2 cursor-pointer"
                >
                  <span>Visit mtmsengineering.com</span>
                  <span className="text-cyan-300 text-xs">↗</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Executive Contact Card */}
          <div className="lg:col-span-5">
            <Reveal delay={0.18} y={12}>
              <div
                style={CONTACT_CARD_STYLE}
                className="relative rounded-[22px] sm:rounded-[26px] border border-white/25 p-5 sm:p-6 shadow-[0_22px_54px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.28)] overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/80 to-transparent"
                />

                {/* Card Top: Brand Logo & Badge */}
                <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-white/15">
                  <img
                    src="/Logo.svg"
                    alt="MTMS Engineering"
                    className="h-6 sm:h-7 w-auto object-contain brightness-110"
                  />
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-300/40 text-cyan-200 font-mono text-[10px] tracking-widest uppercase">
                    Direct Contact
                  </span>
                </div>

                {/* Managing Director Details */}
                <div className="mt-3.5 select-text">
                  <h2 className="text-lg sm:text-xl font-bold font-daminga text-white tracking-tight">
                    Mutahir Qadeer
                  </h2>
                  <p className="text-xs sm:text-[13px] font-sans text-cyan-200/85 mt-0.5">
                    Managing Director – Offshore R&amp;D Delivery
                  </p>
                </div>

                {/* Interactive Contact Rows */}
                <div className="mt-3.5 flex flex-col gap-2.5">
                  <a
                    href="mailto:mutahirqadeer@mtmsengineering.com"
                    onClick={(e) => e.stopPropagation()}
                    className="group flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-[#071525]/80 hover:bg-[#0c233c] border border-white/15 hover:border-cyan-400/60 transition-all cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-400/15 border border-cyan-300/35 text-cyan-300 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Email
                      </span>
                      <span className="block text-xs sm:text-[13px] font-sans text-white group-hover:text-cyan-200 truncate transition-colors">
                        mutahirqadeer@mtmsengineering.com
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/393924329167"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-[#071525]/80 hover:bg-[#0c233c] border border-white/15 hover:border-cyan-400/60 transition-all cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-400/15 border border-cyan-300/35 text-cyan-300 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        WhatsApp / Phone
                      </span>
                      <span className="block text-xs sm:text-[13px] font-mono text-white group-hover:text-cyan-200 transition-colors">
                        +39 3924329167
                      </span>
                    </div>
                  </a>
                </div>

                {/* Bottom QR Connect Pod */}
                <div className="mt-3.5 pt-3 border-t border-white/15 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-cyan-300">
                      Scan to Connect
                    </span>
                    <span className="block text-xs font-mono text-slate-300 truncate mt-0.5">
                      mtmsengineering.com
                    </span>
                  </div>

                  <a
                    href="https://mtmsengineering.com"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    title="Visit MTMS Engineering Website"
                    className="p-1.5 rounded-xl bg-white/95 hover:scale-105 transition-transform shadow-md flex-shrink-0 cursor-pointer"
                  >
                    <img
                      src="/qr-code.svg"
                      alt="Scan QR code"
                      className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-lg brightness-110 contrast-125"
                      style={{ imageRendering: "pixelated" }}
                    />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
