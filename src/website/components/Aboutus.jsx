
import { useEffect, useRef, useState } from "react";
import { Boxes, Eye, Target } from "lucide-react";

/* ==========================================
   ORIGINAL DESIGN + PREMIUM COLOR UPDATE
   Only colors refined — layout unchanged
========================================== */

const THEME = {
  background: "#0C1421",
  cardTop: "#152337",
  cardBottom: "#0A111D",
  gold: "#E9C778",
  goldLight: "#FFE4A5",
  goldDark: "#A9833C",
  text: "#F5F4F0",
  muted: "#C5CBD3",
};

const SERIF = "font-sans";

const GOLD_TEXT =
  "bg-gradient-to-b from-[#FFE4A5] via-[#E9C778] to-[#B58A43] bg-clip-text text-transparent";

const SILVER_TEXT =
  "bg-gradient-to-b from-white to-[#BAC4D0] bg-clip-text text-transparent";

/* ==========================================
   ORIGINAL ANGULAR SHAPES & ANIMATIONS
========================================== */

const ABOUT_CSS = `
  .about-shape {
    --cut: 20px;
  }

  @media (min-width: 768px) {
    .about-shape {
      --cut: 36px;
    }
  }

  @media (min-width: 1280px) {
    .about-shape {
      --cut: 46px;
    }
  }

  .about-shape-wide-compact {
    --cut: 16px;
  }

  @media (min-width: 768px) {
    .about-shape-wide-compact {
      --cut: 28px;
    }
  }

  @media (min-width: 1280px) {
    .about-shape-wide-compact {
      --cut: 34px;
    }
  }

  .about-shape-left {
    clip-path: polygon(
      0 50%,
      var(--cut) 0,
      calc(100% - var(--cut)) 0,
      100% 62%,
      calc(100% - var(--cut) * 0.45) 100%,
      var(--cut) 100%
    );
  }

  .about-shape-right {
    clip-path: polygon(
      100% 50%,
      calc(100% - var(--cut)) 0,
      var(--cut) 0,
      0 62%,
      calc(var(--cut) * 0.45) 100%,
      calc(100% - var(--cut)) 100%
    );
  }

  .about-shape-wide {
    clip-path: polygon(
      0 50%,
      var(--cut) 0,
      calc(100% - var(--cut)) 0,
      100% 50%,
      calc(100% - var(--cut)) 100%,
      var(--cut) 100%
    );
  }

  @keyframes laser-orbit {
    0% {
      stroke-dashoffset: 1000;
    }
    100% {
      stroke-dashoffset: 0;
    }
  }

  @keyframes gyro-cw {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes gyro-ccw {
    from {
      transform: rotate(360deg);
    }
    to {
      transform: rotate(0deg);
    }
  }

  @keyframes nexus-ripple {
    0% {
      transform: translate(-50%, -50%) scale(0.8);
      opacity: 0.65;
    }
    100% {
      transform: translate(-50%, -50%) scale(2.6);
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .animate-laser-orbit {
      animation: laser-orbit 7s linear infinite;
    }

    .animate-gyro-cw {
      animation: gyro-cw 12s linear infinite;
    }

    .animate-gyro-ccw {
      animation: gyro-ccw 9s linear infinite;
    }

    .animate-nexus-ripple {
      animation: nexus-ripple 3.2s
        cubic-bezier(0.16, 1, 0.3, 1) infinite;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .animate-laser-orbit,
    .animate-gyro-cw,
    .animate-gyro-ccw,
    .animate-nexus-ripple {
      animation: none;
    }
  }
`;

/* ==========================================
   FOUR POINT STAR
========================================== */

function FourPointStar({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ==========================================
   SCROLL REVEAL
========================================== */

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (
      !element ||
      typeof IntersectionObserver === "undefined"
    ) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`
        transition-all duration-700
        ease-[cubic-bezier(0.22,1,0.36,1)]
        motion-reduce:transform-none
        motion-reduce:transition-none
        ${
          shown
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-6 scale-[0.97] opacity-0"
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}

/* ==========================================
   ORIGINAL ROTATING ICON FRAME
========================================== */

function IconFrame({ Icon, compact = false }) {
  return (
    <div
      className={`
        relative flex shrink-0 items-center
        justify-center rounded-full
        border border-[#E9C778]/50
        bg-[#0D192A]
        shadow-[0_0_16px_rgba(233,199,120,0.12)]
        transition-all duration-500
        group-hover:scale-110
        group-hover:border-[#FFE4A5]
        group-hover:shadow-[0_0_26px_rgba(233,199,120,0.3)]
        ${
          compact
            ? "h-10 w-10 sm:h-12 sm:w-12"
            : "h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16"
        }
      `}
    >
      <span
        aria-hidden="true"
        className="absolute inset-1 rounded-full border-dashed border-[#E9C778]/50 animate-gyro-cw border group-hover:border-[#FFE4A5]"
      />

      <span
        aria-hidden="true"
        className="absolute inset-2 rounded-full border-dotted border-[#A9833C]/70 animate-gyro-ccw border group-hover:border-[#E9C778]"
      />

      <Icon
        className={`
          relative z-10 text-[#E9C778]
          transition-transform duration-500
          group-hover:scale-110
          ${
            compact
              ? "h-5 w-5 sm:h-6 sm:w-6"
              : "h-6 w-6 sm:h-7 sm:w-7"
          }
        `}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </div>
  );
}

/* ==========================================
   GOLD SEPARATOR
========================================== */

function Separator({ compact = false }) {
  return (
    <span
      aria-hidden="true"
      className={`
        hidden w-px shrink-0
        bg-gradient-to-b
        from-transparent via-[#E9C778]
        to-transparent
        transition-all duration-500
        group-hover:via-[#FFE4A5]
        sm:block
        ${
          compact
            ? "h-11 group-hover:h-12"
            : "h-14 group-hover:h-16 lg:h-16"
        }
      `}
    />
  );
}

/* ==========================================
   ORIGINAL LASER CARD SHAPES
========================================== */

const SVG_POLYGONS = {
  "about-shape-left":
    "0,50 7,0 93,0 100,62 96.5,100 7,100",
  "about-shape-right":
    "100,50 93,0 7,0 0,62 3.5,100 93,100",
  "about-shape-wide":
    "0,50 4,0 96,0 100,50 96,100 4,100",
};

/* ==========================================
   ANGULAR CARD — ORIGINAL DESIGN
========================================== */

function AngledCard({
  shape,
  compact = false,
  cardKey,
  activeCard,
  setActiveCard,
  orbitDelay = "0s",
  children,
}) {
  const isFocused = activeCard === cardKey;
  const isDimmed =
    activeCard !== null && !isFocused;

  const shapeSizingClass = compact
    ? "about-shape-wide-compact"
    : "about-shape";

  return (
    <div
      onMouseEnter={() => setActiveCard(cardKey)}
      onMouseLeave={() => setActiveCard(null)}
      className={`
        group relative h-full
        transition-all duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        ${
          isFocused
            ? "-translate-y-1.5 drop-shadow-[0_0_22px_rgba(233,199,120,0.28)]"
            : isDimmed
            ? "scale-[0.99] opacity-55 drop-shadow-[0_0_4px_rgba(233,199,120,0.1)]"
            : "drop-shadow-[0_0_8px_rgba(233,199,120,0.14)]"
        }
      `}
    >
      {/* ORIGINAL METALLIC BORDER */}

      <div
        className={`
          ${shapeSizingClass}
          ${shape}
          h-full bg-gradient-to-r
          from-[#8F713C]
          via-[#E9C778]
          to-[#8F713C]
          p-[1px]
          transition-colors duration-500
          group-hover:via-[#FFE4A5]
        `}
      >
        {/* SLIGHTLY LIGHTER NAVY CARD */}

        <div
          className={`
            ${shapeSizingClass}
            ${shape}
            relative h-full overflow-hidden
            bg-gradient-to-br
            from-[#152337]
            via-[#101B2B]
            to-[#0A111D]
          `}
        >
          {/* ORIGINAL LASER ANIMATION */}

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="z-20 absolute inset-0 h-full w-full pointer-events-none"
          >
            <polygon
              points={SVG_POLYGONS[shape]}
              fill="none"
              stroke="#FFE4A5"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
              pathLength="1000"
              strokeDasharray="160 840"
              style={{
                animationDelay: orbitDelay,
              }}
              className="opacity-65 transition-opacity duration-300 animate-laser-orbit group-hover:opacity-100"
            />
          </svg>

          {/* SUBTLE GOLD AURORA */}

          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(233,199,120,0.12),transparent_70%)] opacity-0 transition-opacity duration-500 pointer-events-none group-hover:opacity-100"
          />

          {/* TOP GOLD GLOW */}

          <span
            aria-hidden="true"
            className="absolute inset-x-[18%] top-0 h-px bg-gradient-to-r from-transparent via-[#FFE4A5] to-transparent shadow-[0_0_10px_2px_rgba(233,199,120,0.3)] pointer-events-none"
          />

          {/* BOTTOM GOLD GLOW */}

          <span
            aria-hidden="true"
            className="absolute inset-x-[18%] bottom-0 h-px bg-gradient-to-r from-transparent via-[#FFE4A5] to-transparent shadow-[0_0_10px_2px_rgba(233,199,120,0.3)] pointer-events-none"
          />

          {children}
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   MISSION CARD
========================================== */

function MissionCard({ activeCard, setActiveCard }) {
  return (
    <AngledCard
      shape="about-shape-left"
      cardKey="mission"
      activeCard={activeCard}
      setActiveCard={setActiveCard}
      orbitDelay="0s"
    >
      <article
        aria-labelledby="mission-title"
        className="relative flex items-center gap-3 px-7 py-6 pl-12 pr-10 h-full sm:gap-5 lg:gap-6"
      >
        <IconFrame Icon={Target} />

        <Separator />

        <div className="min-w-0">
          <h3
            id="mission-title"
            className={`
              ${SERIF}
              text-xl font-bold text-white
              transition-transform duration-300
              group-hover:translate-x-1
              sm:text-2xl
            `}
          >
            Our{" "}
            <span className={GOLD_TEXT}>
              Mission
            </span>
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-[#D5DCE4] sm:text-sm">
            To develop blockchain infrastructure
            focused on transparent operations,
            structured liquidity, and responsible
            technology development.
          </p>
        </div>
      </article>
    </AngledCard>
  );
}

/* ==========================================
   VISION CARD
========================================== */

function VisionCard({ activeCard, setActiveCard }) {
  return (
    <AngledCard
      shape="about-shape-right"
      cardKey="vision"
      activeCard={activeCard}
      setActiveCard={setActiveCard}
      orbitDelay="-2.3s"
    >
      <article
        aria-labelledby="vision-title"
        className="relative flex items-center gap-3 px-7 py-6 pl-10 pr-12 h-full sm:gap-5 lg:flex-row-reverse"
      >
        <IconFrame Icon={Eye} />

        <Separator />

        <div className="min-w-0 lg:text-right">
          <h3
            id="vision-title"
            className={`
              ${SERIF}
              text-xl font-bold text-white
              transition-transform duration-300
              group-hover:-translate-x-1
              sm:text-2xl
            `}
          >
            Our{" "}
            <span className={GOLD_TEXT}>
              Vision
            </span>
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-[#D5DCE4] sm:text-sm">
            To contribute to a more transparent
            and accessible decentralized financial
            ecosystem.
          </p>
        </div>
      </article>
    </AngledCard>
  );
}

/* ==========================================
   ARCHITECTURE CARD
========================================== */

function ArchitectureCard({
  activeCard,
  setActiveCard,
}) {
  return (
    <AngledCard
      shape="about-shape-wide"
      compact
      cardKey="architecture"
      activeCard={activeCard}
      setActiveCard={setActiveCard}
      orbitDelay="-4.6s"
    >
      <article
        aria-labelledby="architecture-title"
        className="relative flex flex-col items-center gap-3 gap-4 px-7 py-4 h-full text-center text-left sm:flex-row lg:gap-5"
      >
        <IconFrame Icon={Boxes} compact />

        <Separator compact />

        <div className="min-w-0">
          <h3
            id="architecture-title"
            className={`
              ${SERIF}
              text-lg font-bold leading-snug
              text-white
              transition-transform duration-300
              group-hover:translate-x-1
              sm:text-xl
            `}
          >
            Semi-Decentralized{" "}
            <span className={GOLD_TEXT}>
              Architecture
            </span>
          </h3>

          <p className="mt-1.5 text-xs leading-relaxed text-[#D5DCE4] sm:text-[13px]">
            The ecosystem uses smart contracts to
            process supported token, liquidity,
            and staking operations. Certain protocol
            settings, treasury functions, monitoring,
            and administrative processes may remain
            subject to designated operational controls.
          </p>
        </div>
      </article>
    </AngledCard>
  );
}

/* ==========================================
   MAIN ABOUT SECTION
========================================== */

export default function About() {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-hidden relative px-4 py-5 w-full font-sans bg-gradient-to-b from-[#101C2D] via-[#142235] to-[#0C1421] sm:px-8 lg:py-10"
    >
      <style>{ABOUT_CSS}</style>

      {/* SUBTLE BACKGROUND LIGHT */}

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[300px] w-[700px] max-w-full bg-[#E9C778]/[0.035] rounded-full blur-[100px] pointer-events-none -translate-x-1/2"
      />

      <div className="relative mx-auto w-full max-w-[1280px]">
        {/* =================================
            SECTION HEADER
        ================================= */}

        <Reveal className="text-center">
          <div className="flex items-center gap-3 mx-auto max-w-[850px] sm:gap-4">
            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E9C778]/80"
            />

            <FourPointStar
              className="h-4 w-4 w-5 text-[#E9C778] shrink-0 drop-shadow-[0_0_8px_rgba(233,199,120,0.5)] sm:h-5"
            />

            <span
              className="px-4 py-1.5 whitespace-nowrap text-xs font-semibold tracking-wide text-[#E9C778] text-sm bg-[#1B2A3E] rounded-full border-[#E9C778]/70 border sm:px-5"
            >
               ABOUT US
            </span>

            <FourPointStar
              className="h-4 w-4 w-5 text-[#E9C778] shrink-0 drop-shadow-[0_0_8px_rgba(233,199,120,0.5)] sm:h-5"
            />

            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-l from-transparent to-[#E9C778]/80"
            />
          </div>

          {/* ORIGINAL HEADING */}

          <h2
            id="about-heading"
            className={`mt-4 ${SERIF} font-bold`}
          >
            <span
              className={`
                block text-2xl
                sm:text-4xl
                lg:text-5xl
                ${SILVER_TEXT}
              `}
            >
              Building a Structured
            </span>

            <span
              className={`
                block pb-1
                text-3xl leading-tight
                sm:text-5xl
                lg:text-6xl
                ${GOLD_TEXT}
              `}
            >
              DeFi Ecosystem
            </span>
          </h2>

          {/* ORIGINAL DESCRIPTION */}

          <p className="mx-auto mt-3 max-w-[850px] text-sm leading-relaxed text-[#D5DCE4] sm:text-base">
            AETHERIS DEFI is designed as a
            semi-decentralized DeFi ecosystem.
            It combines smart-contract-based
            transactions with defined protocol-level
            administration and operational controls.
          </p>
        </Reveal>

        {/* =================================
            ORIGINAL MISSION + VISION LAYOUT
        ================================= */}

        <div className="relative mt-8 sm:mt-10 lg:mt-12">
          {/* OUTER ARC */}

          <span
            aria-hidden="true"
            className="absolute hidden rounded-[100px] border-[#E9C778]/15 pointer-events-none -inset-x-4 -bottom-7 -top-5 border xl:block"
          />

          {/* CENTER DIVIDER */}

          <span
            aria-hidden="true"
            className="absolute left-1/2 hidden w-px bg-gradient-to-b from-transparent via-[#E9C778]/60 to-transparent pointer-events-none -bottom-5 -top-5 -translate-x-1/2 lg:block"
          />

          {/* CENTER PULSE */}

          <span
            aria-hidden="true"
            className="z-10 absolute left-1/2 top-1/2 hidden h-7 w-7 rounded-full border-[#E9C778] pointer-events-none animate-nexus-ripple border lg:block"
          />

          {/* CENTER STAR */}

          <FourPointStar
            className="z-10 absolute left-1/2 top-1/2 hidden h-7 w-7 text-[#E9C778] pointer-events-none -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_12px_rgba(233,199,120,0.6)] lg:block"
          />

          <div className="relative grid grid-cols-1 gap-5 gap-12 lg:grid-cols-2">
            <Reveal className="h-full">
              <MissionCard
                activeCard={activeCard}
                setActiveCard={setActiveCard}
              />
            </Reveal>

            <Reveal delay={120} className="h-full">
              <VisionCard
                activeCard={activeCard}
                setActiveCard={setActiveCard}
              />
            </Reveal>
          </div>
        </div>

        {/* =================================
            ORIGINAL CENTER ARCHITECTURE CARD
        ================================= */}

        <Reveal
          delay={200}
          className="mx-auto mt-5 max-w-[600px] sm:mt-6"
        >
          <ArchitectureCard
            activeCard={activeCard}
            setActiveCard={setActiveCard}
          />
        </Reveal>
      </div>
    </section>
  );
}
