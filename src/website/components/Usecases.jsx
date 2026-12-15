import { useState } from "react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Eye,
  Flame,
  Layers,
  RefreshCw,
  RotateCw,
  ShieldCheck,
} from "lucide-react";
import stakingShowcaseImg from "../../assets/images/staking-usecase.png";
import highlightBg from "../../assets/images/highlight-bg.png";

const SERIF = "font-sans";
const SANS = "font-sans";
const GOLD_TEXT =
  "bg-gradient-to-b from-[#FFE4A5] via-[#EBC477] to-[#B98A3D] bg-clip-text text-transparent";
const SILVER_TEXT =
  "bg-gradient-to-b from-[#FFFFFF] via-[#E8EAF0] to-[#AAB4C3] bg-clip-text text-transparent";

const USE_CASES = [
  {
    number: "01",
    category: "Digital Asset Transactions",
    title: "Digital Asset Transactions",
    text: "BEP-20 token transfers and interactions on BNB Smart Chain.",
    backText:
      "Fast, low-latency BEP-20 token settlement across BNB Smart Chain wallets and smart contracts.",
    tag: "BEP-20 Standard",
    bgImage: highlightBg,
    bgPosition: "object-left-top",
    Icon: ArrowLeftRight,
  },
  {
    number: "02",
    category: "Decentralized Exchange",
    title: "Decentralized Exchange",
    text: "PancakeSwap V3 integration for decentralized token trading.",
    backText:
      "Non-custodial token swaps routed directly through PancakeSwap V3 decentralized liquidity pools.",
    tag: "PancakeSwap V3",
    bgImage: highlightBg,
    bgPosition: "object-left",
    Icon: RefreshCw,
  },
  {
    number: "03",
    category: "Liquidity Management",
    title: "Liquidity Management",
    text: "Concentrated liquidity architecture and protocol liquidity mechanisms.",
    backText:
      "Capital-efficient V3 tick liquidity provisioning designed for deeper execution across targeted price ranges.",
    tag: "Concentrated Pools",
    bgImage: highlightBg,
    bgPosition: "object-center",
    Icon: Droplet,
  },
  {
    number: "04",
    category: "Staking Infrastructure",
    title: "Staking Infrastructure",
    text: "Smart-contract-recorded staking positions and reward processing.",
    backText:
      "Lock $AETHX into structured on-chain staking vaults with deterministic smart-contract reward accounting.",
    tag: "On-Chain Rewards",
    bgImage: highlightBg,
    bgPosition: "object-center",
    Icon: Layers,
  },
  {
    number: "05",
    category: "Token Mechanism",
    title: "Token Burning",
    text: "Designated tokens can be permanently sent to the specified burn address.",
    backText:
      "Irreversible removal of designated tokens from active supply via verifiable burn address transfers.",
    tag: "Deflationary Burn",
    bgImage: highlightBg,
    bgPosition: "object-right-bottom",
    Icon: Flame,
  },
  {
    number: "06",
    category: "Transparency",
    title: "On-Chain Transparency",
    text: "Public blockchain records allow users to inspect supported transactions and contract activity.",
    backText:
      "Every transfer, stake, liquidity adjustment, and burn transaction is publicly auditable on BscScan.",
    tag: "Verifiable Ledger",
    bgImage: highlightBg,
    bgPosition: "object-right",
    Icon: Eye,
  },
];

const SECTION_CSS = `
@keyframes uc-panel-enter {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes uc-star-twinkle {
  0%, 100% {
    opacity: 0.25;
    transform: scale(0.85) rotate(0deg);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.15) rotate(20deg);
  }
}

.animate-uc-panel-enter {
  animation: uc-panel-enter 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.animate-uc-star {
  animation: uc-star-twinkle 4.5s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-uc-panel-enter,
  .animate-uc-star {
    animation: none;
  }
}
`;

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


export default function UseCases() {
  const [activeIndex, setActiveIndex] = useState(3);
  const [flippedCards, setFlippedCards] = useState({});
  const activeItem = USE_CASES[activeIndex];
  const ActiveIcon = activeItem.Icon;

  const handleCardClick = (idx) => {
    setActiveIndex(idx);
    setFlippedCards((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? USE_CASES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === USE_CASES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="use-cases"
      aria-labelledby="use-cases-heading"
      className="overflow-hidden relative px-4 py-5 w-full font-sans text-white bg-[linear-gradient(180deg,#050812_0%,#0C1525_45%,#122236_75%,#080C18_100%)] sm:px-8 lg:px-12 xl:px-20"
    >
      <style>{SECTION_CSS}</style>

      

      <div className="z-10 relative mx-auto w-full max-w-[1320px]">
        {/* TOP CENTERED SECTION BADGE + HEADER */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3 w-full max-w-[680px] sm:gap-4">
            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E6B94A]/75"
            />
            <FourPointStar className="h-4 w-4 text-[#F5C542] animate-uc-star shrink-0" />
            <span
              className={`${SANS} whitespace-nowrap rounded-full border border-[#E6B94A]/70 bg-[#0C1525]/60 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C542]`}
            >
               Use Cases
            </span>
            <FourPointStar
              style={{ animationDelay: "1.2s" }}
              className="h-4 w-4 text-[#F5C542] animate-uc-star shrink-0"
            />
            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-l from-transparent to-[#E6B94A]/75"
            />
          </div>

          <h2
            id="use-cases-heading"
            className={`${SERIF} mt-6 text-[1.9rem] font-bold leading-[1.15] sm:text-[2.65rem] lg:text-[3.25rem]`}
          >
            <span className={SILVER_TEXT}>Explore the </span>
            <span className={GOLD_TEXT}>$AETHX</span>
            <span className={SILVER_TEXT}> Ecosystem.</span>
          </h2>

          <p
            className={`${SANS} mt-3.5 max-w-[640px] text-sm leading-relaxed text-white/80 sm:text-base`}
          >
            Discover the core utilities and on-chain mechanisms that power the
            AETHERIS DEFI ecosystem on BNB Smart Chain.
          </p>
        </div>

        {/* MAIN BENTO SPLIT LAYOUT */}
        <div className="grid grid-cols-1 items-stretch gap-6 gap-8 mt-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* LEFT PANEL: 6 INTERACTIVE FLIP UTILITY TILES WITH BG IMAGES */}
          <div className="flex flex-col justify-between gap-4">
            <div
              role="tablist"
              aria-label="Aetheris DeFi Ecosystem Use Cases"
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
            >
              {USE_CASES.map((item, idx) => {
                const Icon = item.Icon;
                const isSelected = idx === activeIndex;
                const isFlipped = !!flippedCards[idx];

                return (
                  <button
                    key={item.number}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCardClick(idx)}
                    className="relative h-[176px] w-full text-left cursor-pointer select-none focus-visible:outline-none group [perspective:1100px]"
                  >
                    <div
                      className={`relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
                        isFlipped ? "[transform:rotateY(180deg)]" : ""
                      }`}
                    >
                      {/* FRONT FACE */}
                      <div
                        className={`overflow-hidden absolute inset-0 flex flex-col justify-between p-5 rounded-2xl border bg-[#0A111D] [backface-visibility:hidden] transition-colors duration-300 ${
                          isSelected
                            ? "border-[#F5C542]"
                            : "border-white/15 group-hover:border-[#E6B94A]/60"
                        }`}
                      >
                        <img
                          src={item.bgImage}
                          alt=""
                          aria-hidden="true"
                          className={`object-cover ${item.bgPosition} absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-110 ${
                            isSelected ? "opacity-90" : "opacity-80 group-hover:opacity-90"
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#050812]/85 via-[#0C1525]/50 to-[#122236]/35"
                        />

                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="z-10 absolute inset-x-6 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFE08A] to-transparent"
                          />
                        )}

                        <div className="z-10 relative flex items-center justify-between gap-3 w-full">
                          <span
                            className={`${SANS} font-mono text-xs font-bold tracking-widest ${
                              isSelected
                                ? "text-[#F5C542]"
                                : "text-white/80 group-hover:text-[#F5C542]"
                            }`}
                          >
                            {item.number}
                          </span>

                          <span
                            className={`flex items-center justify-center h-10 w-10 rounded-xl border transition-all duration-300 bg-[#0A111D]/75 ${
                              isSelected
                                ? "border-[#F5C542] text-[#FFE08A]"
                                : "border-white/25 text-[#F5C542]/85 group-hover:border-[#E6B94A]/75 group-hover:text-[#F5C542]"
                            }`}
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.8} />
                          </span>
                        </div>

                        <div className="z-10 relative">
                          <span
                            className={`${SANS} block text-[10px] font-semibold uppercase tracking-[0.2em] ${
                              isSelected ? "text-[#F5C542]" : "text-white/80"
                            }`}
                          >
                            {item.tag}
                          </span>
                          <div className="flex items-center justify-between gap-2 mt-1">
                            <h3
                              className={`${SERIF} text-lg font-bold leading-snug drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] ${
                                isSelected
                                  ? "text-white"
                                  : "text-white/95 group-hover:text-white"
                              }`}
                            >
                              {item.title}
                            </h3>
                            <ArrowUpRight
                              className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                                isSelected
                                  ? "text-[#F5C542] translate-x-0.5 -translate-y-0.5"
                                  : "text-white/65 group-hover:text-[#F5C542]"
                              }`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* BACK FACE */}
                      <div
                        className={`overflow-hidden absolute inset-0 flex flex-col justify-between p-5 rounded-2xl border bg-[#0A111D] [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                          isSelected ? "border-[#F5C542]" : "border-[#E6B94A]/70"
                        }`}
                      >
                        <img
                          src={item.bgImage}
                          alt=""
                          aria-hidden="true"
                          className={`object-cover ${item.bgPosition} absolute inset-0 h-full w-full opacity-55 scale-105`}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-[#050812]/70"
                        />

                        <div className="z-10 relative flex items-center justify-between gap-2 pb-2 border-b border-[#E6B94A]/35">
                          <span
                            className={`${SANS} text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5C542]`}
                          >
                            {item.number} • {item.tag}
                          </span>
                          <RotateCw className="h-3.5 w-3.5 text-[#F5C542]/80 shrink-0" />
                        </div>

                        <p
                          className={`${SANS} z-10 relative my-auto text-xs leading-relaxed text-white sm:text-[13px]`}
                        >
                          {item.backText}
                        </p>

                        <div className="z-10 relative flex items-center justify-between pt-2 border-t border-white/15">
                          <span
                            className={`${SANS} text-[10px] font-medium uppercase tracking-widest text-[#FFE08A]`}
                          >
                            {item.category}
                          </span>
                          <span className="h-1 w-8 bg-gradient-to-r from-[#F5C542] to-transparent rounded-full" />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* BOTTOM NETWORK FOOTER BAR */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#0A111D] rounded-2xl border-[#E6B94A]/35 border">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#F5C542] shrink-0" />
                <span
                  className={`${SANS} text-xs font-semibold uppercase tracking-[0.18em] text-white/85`}
                >
                  Built on BNB Smart Chain
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className={`${SANS} font-mono text-xs text-[#F5C542]`}>
                  {activeItem.number} / 06
                </span>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous use case"
                  className="flex items-center justify-center h-8 w-8 text-[#F5C542] bg-[#101B2B] rounded-lg border-[#E6B94A]/45 transition-colors cursor-pointer border hover:border-[#F5C542]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next use case"
                  className="flex items-center justify-center h-8 w-8 text-[#F5C542] bg-[#101B2B] rounded-lg border-[#E6B94A]/45 transition-colors cursor-pointer border hover:border-[#F5C542]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: SPOTLIGHT STAGE + STAKING VISUAL SHOWCASE */}
          <div className="overflow-hidden relative p-[1.5px] bg-gradient-to-br from-[#F5C542]/75 via-[#E6B94A]/45 to-[#B8860B]/70 rounded-[24px]">
            {/* Static gold border — rotating beam removed */}
            <div className="relative flex flex-col justify-between p-5 h-full bg-gradient-to-b from-[#152337] via-[#101B2B] to-[#0A111D] rounded-[23px] sm:p-6">
              {/* VISUAL SHOWCASE IMAGE */}
              <figure className="overflow-hidden relative w-full bg-[#0A111D] rounded-2xl border-[#E6B94A]/50 aspect-[16/10] border group">
                <img
                  src={stakingShowcaseImg}
                  alt="Aetheris DeFi $AETHX golden coins on marble pedestal with Staking and Earn Rewards chart"
                  className="object-cover object-center h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Top-Left Live Module Pill Overlay */}
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2 px-3 py-1 bg-[#0A111D]/90 rounded-full border-[#F5C542]/60 border">
                  <span className="h-2 w-2 bg-[#F5C542] rounded-full" />
                  <span
                    className={`${SANS} text-[11px] font-semibold uppercase tracking-wider text-[#FFE08A]`}
                  >
                    {activeItem.tag}
                  </span>
                </div>
              </figure>

              {/* ACTIVE MODULE DETAILS */}
              <div
                key={activeItem.number}
                role="tabpanel"
                className="flex flex-col flex-1 justify-between pt-6 animate-uc-panel-enter"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center h-11 w-11 text-[#F5C542] bg-[#101B2B] rounded-xl border-[#F5C542]/60 border">
                        <ActiveIcon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <div>
                        <p
                          className={`${SANS} text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C542]`}
                        >
                          Module {activeItem.number} — {activeItem.category}
                        </p>
                        <h3
                          className={`${SERIF} mt-0.5 text-2xl font-bold text-white sm:text-[1.75rem]`}
                        >
                          {activeItem.title}.
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p
                    className={`${SANS} mt-4 text-sm leading-relaxed text-white/85 sm:text-[15.5px]`}
                  >
                    {activeItem.text}
                  </p>
                </div>

                {/* INTERACTIVE STEP PROGRESS BAR */}
                <div className="pt-6 mt-6 border-t border-white/10">
                  <div className="flex items-center justify-between mb-2.5 text-xs">
                    <span className={`${SANS} text-white/60`}>
                      Ecosystem Utility Progress
                    </span>
                    <span className={`${SANS} font-mono font-semibold text-[#F5C542]`}>
                      {Math.round(((activeIndex + 1) / USE_CASES.length) * 100)}%
                    </span>
                  </div>

                  <div className="grid grid-cols-6 gap-2">
                    {USE_CASES.map((step, idx) => (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Select ${step.title}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx <= activeIndex
                            ? "bg-gradient-to-r from-[#F5C542] to-[#FFE08A]"
                            : "bg-white/15 hover:bg-white/30"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}