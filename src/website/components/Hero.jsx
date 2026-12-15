
import { useState } from "react";
import {
  ArrowRight,
  Box,
  Coins,
  Layers,
  Repeat,
} from "lucide-react";

import heroVideo from "../../assets/videos/hero-video.mp4";
import highlightBg from "../../assets/images/highlight-bg.png";

/* =========================================
   ECOSYSTEM HIGHLIGHTS DATA
========================================= */

const HIGHLIGHTS = [
  {
    id: "01",
    title: "Fixed Token Supply",
    text: "A predefined supply of 21,000,000 $AETHX, with no mint function specified in the token design.",
    Icon: Coins,
  },
  {
    id: "02",
    title: "BNB Smart Chain",
    text: "Built using the BEP-20 token standard.",
    Icon: Box,
  },
  {
    id: "03",
    title: "Decentralized Liquidity",
    text: "PancakeSwap V3 integration with concentrated liquidity architecture.",
    Icon: Repeat,
  },
  {
    id: "04",
    title: "Smart Contract Staking",
    text: "On-chain staking positions with defined durations and reward calculations.",
    Icon: Layers,
  },
];

/* =========================================
   RESPONSIVE FLIP CARD
========================================= */

function HighlightFlipBeamCard({
  id,
  title,
  text,
  Icon,
  index,
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <li
      className="relative h-[230px] min-w-0 aetheris-card group list-none [perspective:1200px] sm:h-[250px] lg:h-[230px]"
      style={{
        animation: "fadeSlideUp 0.65s ease-out both",
        animationDelay: `${index * 120}ms`,
      }}
    >
      <button
        type="button"
        onClick={() => setIsFlipped((prev) => !prev)}
        aria-label={`${title}. Flip card for details`}
        aria-pressed={isFlipped}
        className="block h-full w-full text-left rounded-2xl cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3bf47]"
      >
        <div
          className={`
            aetheris-card-inner
            relative h-full w-full
            transition-transform duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            [transform-style:preserve-3d]
            ${
              isFlipped
                ? "[transform:rotateY(180deg)]"
                : "[@media(hover:hover)]:group-hover:[transform:rotateY(180deg)]"
            }
          `}
        >
          {/* =================================
              FRONT FACE
          ================================= */}

          <div
            className="overflow-hidden absolute inset-0 p-[1.5px] bg-[#f3bf47]/70 rounded-2xl [backface-visibility:hidden]"
          >
            

            {/* FRONT CARD BODY */}

            <div
              className="overflow-hidden relative flex flex-col items-center justify-between p-4 h-full w-full text-center bg-[#0C1525] rounded-[15px] sm:p-5"
            >
              <img
                src={highlightBg}
                alt=""
                aria-hidden="true"
                className="object-cover object-center absolute inset-0 h-full w-full pointer-events-none"
              />

              {/* CARD BACKGROUND OVERLAY */}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#122236]/55 via-[#0C1525]/65 to-[#050812]/85 pointer-events-none"
              />

              {/* CARD NUMBER */}

              <span
                className="z-10 relative self-end font-mono text-xs tracking-widest text-[#f3bf47]"
              >
                {id}
              </span>

              {/* ICON + TITLE */}

              <div
                className="z-10 relative flex flex-col items-center"
              >
                <div
                  className="flex items-center justify-center h-12 w-12 w-14 bg-[#080F1C] rounded-full border-[#f3bf47] shadow-[0_0_20px_rgba(255,215,0,0.25)] shrink-0 border sm:h-14"
                >
                  <Icon
                    className="h-6 w-6 w-7 text-[#f3bf47] sm:h-7"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <h3
                  className="mt-3.5 max-w-full text-[17px] font-semibold leading-snug text-[#f3bf47] text-xl sm:mt-4 lg:text-lg xl:text-xl"
                >
                  {title}
                </h3>
              </div>

              <span
                className="z-10 relative text-[10px] font-medium tracking-[0.16em] text-white tracking-[0.2em] uppercase sm:text-[11px]"
              >
                Tap or hover to inspect
              </span>
            </div>
          </div>

          {/* =================================
              BACK FACE
          ================================= */}

          <div
            className="overflow-hidden absolute inset-0 p-[1.5px] bg-[#f3bf47]/70 rounded-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            

            {/* BACK CARD BODY */}

            <div
              className="overflow-hidden relative flex flex-col justify-between p-4 h-full w-full bg-[#0C1525] rounded-[15px] sm:p-5"
            >
              <img
                src={highlightBg}
                alt=""
                aria-hidden="true"
                className="object-cover object-center absolute inset-0 h-full w-full pointer-events-none"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#122236]/80 to-[#050812]/95 pointer-events-none"
              />

              {/* CARD HEADER */}

              <div
                className="z-10 relative flex items-start justify-between gap-2 pb-3 border-b border-[#f3bf47]/30"
              >
                <div
                  className="flex items-start gap-2 min-w-0"
                >
                  <Icon
                    className="mt-0.5 h-5 w-5 text-[#f3bf47] shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <h4
                    className="min-w-0 text-[14px] font-bold leading-snug text-[#f3bf47] sm:text-base"
                  >
                    {title}
                  </h4>
                </div>

                <span
                  className="font-mono text-xs text-[#f3bf47] shrink-0"
                >
                  {id}
                </span>
              </div>

              {/* DESCRIPTION */}

              <p
                className="z-10 relative my-auto text-[13px] leading-[1.55] text-white sm:text-[14px] lg:text-sm"
              >
                {text}
              </p>

              {/* GOLD DECORATION */}

              <div
                className="z-10 relative h-0.5 w-12 bg-gradient-to-r from-[#f3bf47] to-transparent rounded-full"
              />
            </div>
          </div>
        </div>
      </button>
    </li>
  );
}

/* =========================================
   DIAMOND DECORATION
========================================= */

function Diamond() {
  return (
    <span
      aria-hidden="true"
      className="h-2.5 w-2.5 border-[#f3bf47] rotate-45 shrink-0 border"
    />
  );
}

/* =========================================
   HERO BACKGROUND VIDEO

   BELOW 700px: HIDDEN
   700px AND ABOVE: VISIBLE
========================================= */

function HeroBackgroundVideo() {
  return (
    <div
      className="z-0 overflow-hidden absolute inset-0 hidden items-center justify-center min-[700px]:flex bg-[#050812] pointer-events-none"
      aria-hidden="true"
    >
      <video
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        className="object-cover object-center block h-full w-full"
      />
    </div>
  );
}

/* =========================================
   MAIN HERO COMPONENT
========================================= */

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="overflow-x-clip relative w-full font-sans text-white bg-[linear-gradient(135deg,#050812_0%,#0C1525_50%,#122236_100%)]"
    >
      {/* CUSTOM ANIMATIONS */}

      <style>
        {`
          @keyframes fadeSlideUp {
            from {
              opacity: 0;
              transform: translateY(22px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .aetheris-card {
              animation: none !important;
            }

            .aetheris-card-inner {
              transition-duration: 0.01ms !important;
            }
          }
        `}
      </style>

      {/* =================================
          HERO AREA
      ================================= */}

      <div
        className="relative flex flex-col items-center w-full min-w-0 min-[700px]:min-h-[720px] min-[700px]:flex-row min-[700px]:overflow-hidden bg-[linear-gradient(135deg,#050812_0%,#0C1525_50%,#122236_100%)] isolate"
      >
        {/* BACKGROUND VIDEO */}

        <HeroBackgroundVideo />

        {/* =================================
            HERO CONTENT
        ================================= */}

        <div
          className="z-10 relative flex items-center mx-auto px-4 pb-10 pt-14 pb-12 pt-16 w-full min-w-0 max-w-[1600px] min-[400px]:px-5 min-[700px]:min-h-[720px] min-[700px]:px-16 min-[700px]:py-24 sm:px-8 lg:py-16 xl:px-20"
        >
          {/* CONTENT WRAPPER */}

          <div
            className="flex flex-col items-center mx-auto w-full min-w-0 max-w-[760px] min-[700px]:mx-0 min-[700px]:items-start min-[700px]:text-left text-center"
          >
            {/* =================================
                BADGE
            ================================= */}

          <div
  className="inline-flex items-center justify-center gap-2 px-3 py-2 max-w-full min-[400px]:gap-2.5 min-[400px]:px-4 text-[11px] font-medium text-[#E9C778] bg-[#0C1525]/30 rounded-full border-[#f3bf47] backdrop-blur-md border sm:text-sm"
>
  <Box
    className="h-4 w-4 w-[18px] text-[#f3bf47] shrink-0 sm:h-[18px]"
    aria-hidden="true"
  />

  <span className="min-w-0">
    BNB Smart Chain Ecosystem
  </span>
</div>
            {/* =================================
                HERO HEADING
            ================================= */}

            <h1
              id="hero-heading"
              className="mt-5 w-full min-w-0 min-[700px]:text-[clamp(1.8rem,5vw,4.25rem)] min-[700px]:leading-[1.12] text-[clamp(1.75rem,7vw,2.5rem)] font-bold leading-[1.18] tracking-tight text-[clamp(2.4rem,5vw,3.2rem)] sm:mt-6"
            >
              <span
                className="block text-transparent bg-gradient-to-b from-white to-[#b5b5b5] bg-clip-text"
              >
                Decentralized Finance.
              </span>

              <span
                className="block mt-2 pb-2 text-transparent bg-gradient-to-b from-[#FFE4A5] via-[#E9C778] to-[#B58A43] bg-clip-text"
              >
                Built on Transparency.
              </span>
            </h1>

            {/* =================================
                DESCRIPTION
            ================================= */}

            <p
              className="mt-4 w-full max-w-[540px] min-[700px]:max-w-[590px] min-[700px]:text-[17px] max-w-[590px] text-[14px] leading-[1.75] text-white text-[16px] leading-[1.8] sm:mt-5"
            >
              <strong className="font-semibold text-white">
                AETHERIS DEFI
              </strong>{" "}
              is a BNB Smart Chain-based ecosystem bringing
              together a fixed-supply digital asset,
              decentralized exchange liquidity, and smart
              contract-powered staking and token mechanisms.
            </p>

            {/* =================================
                HERO BUTTONS
            ================================= */}

            <div
              className="flex flex-col items-center justify-center gap-3 gap-4 mt-7 mt-8 w-full max-w-[320px] min-[700px]:max-w-none min-[700px]:justify-start max-w-[540px] sm:flex-row"
            >
              {/* PRIMARY BUTTON */}

             {/* PRIMARY BUTTON */}

<a
  href="#ecosystem"
  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[48px] w-full min-w-0 max-w-[260px] min-[700px]:flex-none min-[700px]:px-6 text-center text-sm font-bold text-black bg-gradient-to-b from-[#FFE98A] via-[#f3bf47] to-[#B8860B] rounded-lg border-[#f3bf47] transition-all duration-300 border group hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(255,215,0,0.4)] sm:flex-1"
>
  <span>Explore the Ecosystem</span>

  <ArrowRight
    className="h-4 w-4 transition-transform duration-300 shrink-0 group-hover:translate-x-1"
    aria-hidden="true"
  />
</a>

{/* SECONDARY BUTTON */}

<a
  href="#token"
  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[48px] w-full min-w-0 max-w-[260px] min-[700px]:flex-none min-[700px]:px-6 text-center text-sm font-bold text-black bg-gradient-to-b from-[#FFE98A] via-[#f3bf47] to-[#B8860B] rounded-lg border-[#f3bf47] transition-all duration-300 border group hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(255,215,0,0.4)] sm:flex-1"
>
  <Coins
    className="h-4 w-4 text-black transition-transform duration-300 shrink-0 group-hover:rotate-12"
    aria-hidden="true"
  />

  <span>View $AETHX Token</span>
</a>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          ECOSYSTEM HIGHLIGHTS SECTION
      ========================================= */}

      <div
        id="ecosystem"
        className="z-10 relative mx-auto px-4 pb-14 pt-6 pb-16 pt-8 pt-10 w-full min-w-0 max-w-[1600px] min-[400px]:px-5 bg-transparent sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20"
      >
        {/* SECTION HEADING */}

        <div
          className="flex items-center justify-center gap-2.5 w-full min-w-0 sm:gap-5"
        >
          {/* LEFT LINE */}

          <span
            className="flex-1 h-px min-w-0 bg-gradient-to-r from-transparent to-[#f3bf47]"
          />

          <Diamond />

          {/* HEADING */}

          <h2
            className="whitespace-nowrap text-[clamp(0.95rem,4.2vw,1.5rem)] font-bold text-transparent bg-gradient-to-b from-[#FFE4A5] via-[#E9C778] to-[#B58A43] bg-clip-text shrink-0 lg:text-3xl"
          >
            Ecosystem Highlights
          </h2>

          <Diamond />

          {/* RIGHT LINE */}

          <span
            className="flex-1 h-px min-w-0 bg-gradient-to-l from-transparent to-[#f3bf47]"
          />
        </div>

        {/* =================================
            HIGHLIGHT CARDS
        ================================= */}

        <ul
          className="grid grid-cols-1 gap-4 gap-5 mt-7 mt-8 min-w-0 sm:grid-cols-2 xl:grid-cols-4"
        >
          {HIGHLIGHTS.map((item, index) => (
            <HighlightFlipBeamCard
              key={item.id}
              index={index}
              {...item}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
