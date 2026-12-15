import { useEffect, useRef, useState } from "react";
import {
  Boxes,
  CheckCircle2,
  Coins,
  Monitor,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import roadmapCardBg from "../../assets/images/roadmap-bg.png";

const SERIF = "font-sans";
const SANS = "font-sans";

const GOLD_TEXT =
  "bg-gradient-to-b from-[#FFE4A5] via-[#E9C778] to-[#B58A43] bg-clip-text text-transparent";

const SILVER_TEXT =
  "bg-gradient-to-b from-white to-[#b5b5b5] bg-clip-text text-transparent";

const ROADMAP_PHASES = [
  {
    number: "01",
    label: "Phase 01",
    title: "Foundation",
    Icon: Boxes,
    bgPosition: "object-[20%_25%]",
    items: [
      "Project architecture",
      "BEP-20 token framework",
      "Smart contract development",
    ],
  },
  {
    number: "02",
    label: "Phase 02",
    title: "Protocol Infrastructure",
    Icon: Coins,
    bgPosition: "object-[35%_42%]",
    items: [
      "Token deployment",
      "PancakeSwap V3 integration",
      "Liquidity and staking infrastructure",
    ],
  },
  {
    number: "03",
    label: "Phase 03",
    title: "Platform Experience",
    Icon: Monitor,
    bgPosition: "object-[50%_35%]",
    items: [
      "Website and user dashboard",
      "Staking position and reward views",
      "On-chain transaction monitoring",
    ],
  },
  {
    number: "04",
    label: "Phase 04",
    title: "Security & Transparency",
    Icon: ShieldCheck,
    bgPosition: "object-[65%_48%]",
    items: [
      "Contract review and security initiatives",
      "Public contract information",
      "Protocol monitoring improvements",
    ],
  },
  {
    number: "05",
    label: "Phase 05",
    title: "Ecosystem Development",
    Icon: Rocket,
    bgPosition: "object-[80%_30%]",
    items: [
      "Additional DeFi integrations",
      "Technology partnerships",
      "Future ecosystem enhancements",
    ],
  },
];

/* =========================
   INLINE KEYFRAME ANIMATIONS
========================= */

const ROADMAP_CSS = `
@keyframes roadmap-fade-up {
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes roadmap-line-pulse {
  0%, 100% {
    opacity: 0.78;
    filter: drop-shadow(0 0 3px rgba(245, 197, 66, 0.25));
  }
  50% {
    opacity: 1;
    filter: drop-shadow(0 0 8px rgba(255, 224, 138, 0.55));
  }
}

@keyframes roadmap-beam-h {
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    transform: translateX(250%);
    opacity: 0;
  }
}

@keyframes roadmap-beam-v {
  0% {
    transform: translateY(-100%);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    transform: translateY(250%);
    opacity: 0;
  }
}

@keyframes roadmap-card-sheen {
  0% {
    transform: translateX(-140%) skewX(-18deg);
  }
  100% {
    transform: translateX(240%) skewX(-18deg);
  }
}

@keyframes roadmap-star-glow {
  0%, 100% {
    transform: scale(1) rotate(0deg);
    opacity: 0.85;
  }
  50% {
    transform: scale(1.22) rotate(45deg);
    opacity: 1;
  }
}

@keyframes roadmap-node-ping {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(245, 197, 66, 0.55);
  }
  50% {
    box-shadow: 0 0 0 6px rgba(245, 197, 66, 0);
  }
}

.roadmap-reveal-init {
  opacity: 0;
  transform: translateY(24px) scale(0.985);
}

.roadmap-reveal-active {
  animation: roadmap-fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.animate-roadmap-line {
  animation: roadmap-line-pulse 4s ease-in-out infinite;
}

.animate-roadmap-beam-h {
  animation: roadmap-beam-h 3.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

.animate-roadmap-beam-v {
  animation: roadmap-beam-v 3.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

.roadmap-card-shimmer {
  transform: translateX(-140%) skewX(-18deg);
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.group:hover .roadmap-card-shimmer {
  transform: translateX(240%) skewX(-18deg);
}

.animate-roadmap-star {
  animation: roadmap-star-glow 3.6s ease-in-out infinite;
}

.animate-roadmap-node {
  animation: roadmap-node-ping 2.8s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .roadmap-reveal-init,
  .roadmap-reveal-active,
  .animate-roadmap-line,
  .animate-roadmap-beam-h,
  .animate-roadmap-beam-v,
  .roadmap-card-shimmer,
  .animate-roadmap-star,
  .animate-roadmap-node {
    opacity: 1 !important;
    transform: none !important;
    animation: none !important;
    transition: none !important;
  }
}
`;

function useRevealOnScroll(ref, threshold = 0.12) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return revealed;
}

/* =========================
   DECORATIVE SVG HELPERS
========================= */

function FourPointStar({ className = "", style }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={style} className={className}>
      <path
        d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CenterStarDivider({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex w-full max-w-[460px] items-center gap-3 ${className}`}
    >
      <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#E6B94A]/55 to-[#F5C542]" />
      <FourPointStar className="h-3.5 w-3.5 text-[#F5C542] shrink-0 animate-roadmap-star" />
      <span className="flex-1 h-px bg-gradient-to-l from-transparent via-[#E6B94A]/55 to-[#F5C542]" />
    </div>
  );
}

function OuterArcDecorations() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden absolute inset-0 pointer-events-none"
    >
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="absolute h-[280px] w-[280px] w-[360px] w-[420px] opacity-60 -top-24 -left-24 sm:h-[360px] lg:h-[420px]"
      >
        <defs>
          <linearGradient id="rm-arc-tl" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F5C542" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFE08A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 20 390 C 35 170, 175 45, 395 25"
          stroke="url(#rm-arc-tl)"
          strokeWidth="2.5"
        />
        <path
          d="M 55 405 C 70 205, 195 85, 405 60"
          stroke="url(#rm-arc-tl)"
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>

      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="absolute h-[280px] w-[280px] w-[360px] w-[420px] opacity-60 -top-24 -right-24 sm:h-[360px] lg:h-[420px]"
      >
        <defs>
          <linearGradient id="rm-arc-tr" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#F5C542" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFE08A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 400 390 C 385 170, 245 45, 25 25"
          stroke="url(#rm-arc-tr)"
          strokeWidth="2.5"
        />
        <path
          d="M 365 405 C 350 205, 225 85, 15 60"
          stroke="url(#rm-arc-tr)"
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>

      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="absolute h-[260px] w-[260px] w-[340px] opacity-55 -bottom-24 -left-24 sm:h-[340px]"
      >
        <path
          d="M 20 30 C 40 245, 180 370, 395 395"
          stroke="url(#rm-arc-tl)"
          strokeWidth="2.5"
        />
      </svg>

      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="absolute h-[260px] w-[260px] w-[340px] opacity-55 -bottom-24 -right-24 sm:h-[340px]"
      >
        <path
          d="M 400 30 C 380 245, 240 370, 25 395"
          stroke="url(#rm-arc-tr)"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}

/* =========================
   REUSABLE ROADMAP CARD
========================= */

function RoadmapCard({ phase, delay = 0, className = "" }) {
  const { number, label, title, Icon, items, bgPosition } = phase;
  const cardRef = useRef(null);
  const revealed = useRevealOnScroll(cardRef, 0.1);

  return (
    <article
      ref={cardRef}
      style={{ animationDelay: revealed ? `${delay}ms` : "0ms" }}
      aria-labelledby={`roadmap-phase-${number}`}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#E6B94A]/50 bg-[#0B1424] p-5 shadow-[0_0_12px_rgba(230,185,74,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FFE08A] hover:shadow-[0_12px_34px_rgba(245,197,66,0.26)] sm:p-6 xl:px-6 xl:py-5 ${
        revealed ? "roadmap-reveal-active" : "roadmap-reveal-init"
      } ${className}`}
    >
      <img
        src={roadmapCardBg}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover ${
          bgPosition || "object-center"
        } opacity-65 transition-transform duration-700 ease-out group-hover:scale-105`}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#122236]/55 via-[#0C1525]/65 to-[#050812]/85 pointer-events-none"
      />

      {/* Hover Glass Sheen */}
      <span
        aria-hidden="true"
        className="z-10 absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFE08A]/12 to-transparent pointer-events-none roadmap-card-shimmer"
      />

      <span
        aria-hidden="true"
        className="z-10 absolute inset-x-[22%] top-0 h-px bg-gradient-to-r from-transparent via-[#FFF0A6]/70 to-transparent pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="z-10 absolute inset-x-[22%] bottom-0 h-px bg-gradient-to-r from-transparent via-[#FFD76A]/55 to-transparent pointer-events-none"
      />

      <span
        aria-hidden="true"
        className="z-10 absolute h-28 w-28 bg-[#F5C542]/5 rounded-full opacity-0 blur-2xl transition-opacity duration-300 pointer-events-none -top-10 -right-10 group-hover:bg-[#F5C542]/15 group-hover:opacity-100"
      />

      <div className="z-10 relative">
        <div className="flex items-start justify-between gap-3">
          <span
            className={`${SANS} text-[36px] leading-none font-bold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] transition-transform duration-300 group-hover:translate-x-0.5 sm:text-[42px] xl:text-[46px]`}
          >
            {number}
          </span>

          <div className="flex items-center justify-center h-11 w-11 w-12 bg-[#0C1525]/85 rounded-xl border-[#E6B94A]/45 transition-all duration-300 backdrop-blur-md shrink-0 border group-hover:scale-110 group-hover:border-[#F5C542]/80 group-hover:shadow-[0_0_16px_rgba(245,197,66,0.25)] sm:h-12">
            <Icon
              className="h-6 w-6 w-7 text-[#F5C542] transition-transform duration-300 group-hover:rotate-6 sm:h-7"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </div>
        </div>

        <h3
          id={`roadmap-phase-${number}`}
          className={`${SERIF} mt-3.5 text-[17px] leading-snug font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-[18px] xl:text-[18.5px]`}
        >
          <span className="text-white">{label} – </span>
          <span className={GOLD_TEXT}>{title}</span>
        </h3>

        <div
          aria-hidden="true"
          className="my-3 h-px w-full bg-gradient-to-r from-[#E6B94A]/70 via-[#E6B94A]/35 to-transparent"
        />

        <ul className="space-y-2">
          {items.map((milestone) => (
            <li
              key={milestone}
              className={`${SANS} flex items-start gap-2.5 text-[13px] leading-snug text-[#f0f0f0] transition-transform duration-200 group-hover:translate-x-0.5 sm:text-[14px]`}
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 text-[#F5C542] transition-transform duration-200 shrink-0 group-hover:scale-110"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{milestone}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/* =========================
   IN-GAP CONNECTOR BRIDGE
========================= */

function GapConnector({ direction = "left", beamDelay = "0s" }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center w-14 shrink-0 animate-roadmap-line xl:w-20"
    >
      {/* Horizontal track + traveling gold pulse */}
      <div className="overflow-hidden relative h-[2.5px] w-full bg-gradient-to-r from-[#E6B94A]/75 via-[#FFE08A] to-[#E6B94A]/75 shadow-[0_0_6px_rgba(245,197,66,0.35)]">
        <span
          style={{ animationDelay: beamDelay }}
          className="block h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent animate-roadmap-beam-h"
        />
      </div>

      {/* Stepped vertical branch dropping from center of horizontal bar down to lower card */}
      <svg
        viewBox="0 0 100 180"
        preserveAspectRatio="none"
        className="overflow-visible absolute top-1/2 left-1/2 h-[188px] w-[110px] pointer-events-none -translate-x-1/2"
      >
        <path
          d={
            direction === "left"
              ? "M 50 0 L 50 118 L 15 118 L 15 180"
              : "M 50 0 L 50 118 L 85 118 L 85 180"
          }
          fill="none"
          stroke="#F5C542"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/* =========================
   MAIN ROADMAP SECTION
========================= */

export default function Roadmap() {
  const headerRef = useRef(null);
  const headerRevealed = useRevealOnScroll(headerRef, 0.15);

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="overflow-hidden relative px-4 py-5 w-full font-sans bg-[linear-gradient(135deg,#050812_0%,#0C1525_50%,#122236_100%)] sm:px-8 lg:px-10"
    >
      <style>{ROADMAP_CSS}</style>

      <OuterArcDecorations />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_12%,rgba(245,197,66,0.04),transparent_55%)] pointer-events-none"
      />

      <div className="z-10 relative mx-auto w-full max-w-[1340px]">
        {/* SECTION HEADER */}
        <header
          ref={headerRef}
          className={`mx-auto max-w-[850px] text-center ${
            headerRevealed ? "roadmap-reveal-active" : "roadmap-reveal-init"
          }`}
        >
          <div className="flex items-center gap-3 mx-auto w-full sm:gap-4">
            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E6B94A]/80"
            />

            <FourPointStar className="h-4 w-4 w-5 text-[#F5C542] shrink-0 animate-roadmap-star sm:h-5" />

            <span
              className={`${SANS} rounded-full border border-[#E6B94A]/70 bg-[#050812]/40 backdrop-blur-md px-4 py-1 text-xs font-semibold tracking-wide whitespace-nowrap text-[#F5C542] uppercase sm:px-5 sm:py-1.5 sm:text-sm`}
            >
               ROADMAP
            </span>

            <FourPointStar
              style={{ animationDelay: "1s" }}
              className="h-4 w-4 w-5 text-[#F5C542] shrink-0 animate-roadmap-star sm:h-5"
            />

            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-l from-transparent to-[#E6B94A]/80"
            />
          </div>

          <h2
            id="roadmap-heading"
            className={`${SERIF} mt-5 text-[34px] leading-[1.12] font-bold sm:text-[44px] lg:text-[54px]`}
          >
            <span className={SILVER_TEXT}>The Path </span>
            <span className={`${GOLD_TEXT} pr-1`}>Ahead</span>
          </h2>

          <p
            className={`${SANS} mx-auto mt-3 max-w-[660px] text-sm leading-relaxed text-[#e2e2e2] sm:text-[15px] lg:text-base`}
          >
            Our strategic roadmap outlines the key milestones for the growth of
            AETHERIS DEFI.
          </p>

          <CenterStarDivider className="mt-5" />
        </header>

        {/* DESKTOP & LAPTOP ZIGZAG LAYOUT */}
        <div className="relative hidden mt-12 lg:block">
          <div className="z-10 relative flex items-stretch justify-between">
            <div className="flex-1 min-w-0">
              <RoadmapCard phase={ROADMAP_PHASES[0]} delay={60} />
            </div>

            <GapConnector direction="left" beamDelay="0s" />

            <div className="flex-1 min-w-0">
              <RoadmapCard phase={ROADMAP_PHASES[2]} delay={180} />
            </div>

            <GapConnector direction="right" beamDelay="1.7s" />

            <div className="flex-1 min-w-0">
              <RoadmapCard phase={ROADMAP_PHASES[4]} delay={300} />
            </div>
          </div>

          <div className="z-10 relative grid grid-cols-2 items-stretch gap-16 mx-auto mt-16 max-w-[920px] xl:gap-24">
            <RoadmapCard phase={ROADMAP_PHASES[1]} delay={120} />
            <RoadmapCard phase={ROADMAP_PHASES[3]} delay={240} />
          </div>
        </div>

        {/* TABLET TWO-COLUMN LAYOUT */}
        <div className="hidden mt-10 md:block lg:hidden">
          <ol className="grid grid-cols-2 items-stretch gap-6 m-0 p-0 list-none">
            {ROADMAP_PHASES.map((phase, idx) => (
              <li
                key={phase.number}
                className={
                  idx === ROADMAP_PHASES.length - 1
                    ? "col-span-2 mx-auto w-full max-w-[420px]"
                    : ""
                }
              >
                <RoadmapCard phase={phase} delay={idx * 85} />
              </li>
            ))}
          </ol>
        </div>

        {/* MOBILE VERTICAL TIMELINE LAYOUT */}
        <div className="relative mt-10 md:hidden">
          <div
            aria-hidden="true"
            className="overflow-hidden absolute top-6 bottom-6 left-3.5 w-[2px] bg-gradient-to-b from-[#E6B94A]/40 via-[#F5C542] to-[#E6B94A]/40 shadow-[0_0_5px_rgba(245,197,66,0.35)] pointer-events-none"
          >
            <span className="block h-1/3 w-full bg-gradient-to-b from-transparent via-white to-transparent animate-roadmap-beam-v" />
          </div>

          <ol className="flex flex-col gap-5 m-0 p-0 pl-9 list-none">
            {ROADMAP_PHASES.map((phase, idx) => (
              <li key={phase.number} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-8 h-3 w-3 bg-[#F5C542] rounded-full border-[#FFF0A6] shadow-[0_0_5px_rgba(245,197,66,0.45)] animate-roadmap-node -left-[27px] border"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-[37px] h-[2px] w-[15px] bg-gradient-to-r from-[#F5C542] to-[#E6B94A] -left-[15px]"
                />

                <RoadmapCard phase={phase} delay={idx * 75} />
              </li>
            ))}
          </ol>
        </div>

        {/* FOOTER DISCLAIMER */}
        <footer className="mt-12 text-center sm:mt-14 lg:mt-16">
          <CenterStarDivider className="mb-4" />

          <p
            className={`${SANS} mx-auto max-w-[740px] text-xs leading-relaxed text-[#e5e5e5] sm:text-[13px]`}
          >
            Roadmap items represent planned milestones and should be updated to
            reflect verified project progress.
          </p>
        </footer>
      </div>
    </section>
  );
}