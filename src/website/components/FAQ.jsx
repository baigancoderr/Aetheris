import { useState } from "react";
import { ChevronDown } from "lucide-react";

const SERIF = "font-sans";
const SANS = "font-sans";

const GOLD_TEXT =
  "bg-gradient-to-b from-[#FFE4A5] via-[#E9C778] to-[#B58A43] bg-clip-text text-transparent";

const SILVER_TEXT =
  "bg-gradient-to-b from-white to-[#b5b5b5] bg-clip-text text-transparent";

const FAQ_ITEMS = [
  {
    q: "What is AETHERIS DEFI?",
    a: "A semi-decentralized DeFi ecosystem built on BNB Smart Chain.",
  },
  {
    q: "What is $AETHX?",
    a: "The native BEP-20 digital asset of AETHERIS DEFI.",
  },
  {
    q: "What does semi-decentralized mean?",
    a: "The protocol combines smart-contract-based operations with designated administrative and operational controls. Control permissions should be reviewed in the deployed contracts.",
  },
  {
    q: "What is the total supply of $AETHX?",
    a: "The specified fixed supply is 21,000,000 tokens.",
  },
  {
    q: "Does AETHERIS DEFI support staking?",
    a: "The technical specification describes USDT-based staking positions with defined durations and on-chain reward processing.",
  },
  {
    q: "Are staking rewards guaranteed?",
    a: "No. Staking involves risks, and stated rates are not guaranteed returns.",
  },
  {
    q: "Which DEX is specified?",
    a: "PancakeSwap V3 is the designated decentralized exchange integration.",
  },
  {
    q: "Where can I verify transactions?",
    a: "Use the official BscScan contract page once the verified contract address is published.",
  },
];

/* =========================
   INLINE KEYFRAME ANIMATIONS
========================= */

const FAQ_CSS = `
@keyframes faq-fade-up {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes faq-star-pulse {
  0%, 100% {
    transform: scale(1) rotate(0deg);
    opacity: 0.85;
  }
  50% {
    transform: scale(1.18) rotate(45deg);
    opacity: 1;
  }
}

@keyframes faq-edge-glide {
  0% {
    transform: translateX(-120%);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    transform: translateX(120%);
    opacity: 0;
  }
}

.animate-faq-enter {
  animation: faq-fade-up 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.animate-faq-star {
  animation: faq-star-pulse 4s ease-in-out infinite;
}

.animate-faq-glide {
  animation: faq-edge-glide 4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-faq-enter,
  .animate-faq-star,
  .animate-faq-glide {
    animation: none;
  }
}
`;

/* =========================
   DECORATIVE HELPERS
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

/* =========================
   ACCORDION ITEM
========================= */

function FaqAccordionItem({ item, index, isOpen, onToggle }) {
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <div
      style={{ animationDelay: `${100 + index * 55}ms` }}
      className={`animate-faq-enter group relative overflow-hidden rounded-[20px] border transition-all duration-300 ${
        isOpen
          ? "border-[#FFE08A]/80 bg-gradient-to-b from-[#172A3E] via-[#101E30] to-[#0C1626] shadow-[0_4px_14px_rgba(245,197,66,0.08)]"
          : "border-[#E6B94A]/35 bg-gradient-to-b from-[#101E30] via-[#0C1626] to-[#080F1C] hover:border-[#F5C542]/65"
      }`}
    >
      {/* Top edge line when open */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-[18%] top-0 h-[1px] overflow-hidden bg-gradient-to-r from-transparent via-[#FFF0A6]/80 to-transparent transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-45"
        }`}
      >
        {isOpen && (
          <span className="block h-full w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-faq-glide" />
        )}
      </span>

      {/* Question Trigger */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${numberLabel}`}
        id={`faq-trigger-${numberLabel}`}
        className="flex items-center justify-between gap-3.5 px-5 py-5 w-full text-left cursor-pointer sm:px-6"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          {/* Number Badge */}
          <span
            className={`${SANS} flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-xs font-bold transition-all duration-300 sm:h-9 sm:w-9 sm:text-sm ${
              isOpen
                ? "border-[#FFF0A6] bg-gradient-to-b from-[#FFE08A] to-[#C8921F] text-black"
                : "border-[#E6B94A]/40 bg-[#070A14]/60 backdrop-blur-md text-[#F5C542] group-hover:border-[#F5C542]"
            }`}
          >
            {numberLabel}
          </span>

          <span
            className={`${SERIF} text-[15px] font-bold leading-snug transition-colors duration-200 sm:text-base xl:text-[17px] ${
              isOpen
                ? "text-[#FFE08A]"
                : "text-white group-hover:text-[#FFF0A6]"
            }`}
          >
            {item.q}
          </span>
        </div>

        {/* Chevron Indicator */}
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            isOpen
              ? "rotate-180 border-[#F5C542] bg-[#F5C542]/10 text-[#FFE08A]"
              : "border-[#E6B94A]/35 bg-[#070A14]/50 backdrop-blur-md text-[#F5C542] group-hover:border-[#F5C542]"
          }`}
        >
          <ChevronDown className="h-4 w-4" strokeWidth={2} />
        </span>
      </button>

      {/* Smooth CSS Grid Expandable Answer */}
      <div
        id={`faq-panel-${numberLabel}`}
        role="region"
        aria-labelledby={`faq-trigger-${numberLabel}`}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pt-0 pb-6 sm:px-6">
            <div
              aria-hidden="true"
              className="mb-3.5 h-px w-full bg-gradient-to-r from-[#E6B94A]/40 via-[#E6B94A]/15 to-transparent"
            />
            <p
              className={`${SANS} pl-0 text-xs leading-relaxed text-[#dfdfdf] sm:pl-[50px] sm:text-sm`}
            >
              {item.a}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   MAIN FAQ SECTION
========================= */

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const leftColumnItems = FAQ_ITEMS.slice(0, 4);
  const rightColumnItems = FAQ_ITEMS.slice(4);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="overflow-hidden relative px-4 py-8 w-full font-sans bg-[linear-gradient(135deg,#050812_0%,#0C1525_50%,#122236_100%)] sm:px-8 lg:px-10"
    >
      <style>{FAQ_CSS}</style>

      {/* Subtle ambient radial backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(72,119,158,0.12),transparent_55%)] pointer-events-none"
      />

      {/* Outer decorative golden arcs */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 hidden h-[520px] w-[520px] rounded-full border-[#E6B94A]/12 pointer-events-none border -left-44 -translate-y-1/2 xl:block"
      />
      <span
        aria-hidden="true"
        className="absolute top-1/2 hidden h-[520px] w-[520px] rounded-full border-[#E6B94A]/12 pointer-events-none border -right-44 -translate-y-1/2 xl:block"
      />

      <div className="z-10 relative mx-auto w-full max-w-[1280px]">
        {/* =========================
            SECTION HEADER
        ========================= */}
        <header className="mx-auto max-w-[760px] text-center animate-faq-enter">
          <div className="flex items-center gap-3 mx-auto max-w-[540px] sm:gap-4">
            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E6B94A]/70"
            />

            <FourPointStar className="h-4 w-4 h-5 text-[#F5C542] animate-faq-star shrink-0 sm:w-5" />

            <span
              className={`${SANS} whitespace-nowrap rounded-full border border-[#E6B94A]/60 bg-[#101C2E]/40 backdrop-blur-md px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542] sm:px-5 sm:py-1.5 sm:text-sm`}
            >
               FAQ
            </span>

            <FourPointStar
              style={{ animationDelay: "1s" }}
              className="h-4 w-4 h-5 text-[#F5C542] animate-faq-star shrink-0 sm:w-5"
            />

            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-l from-transparent to-[#E6B94A]/70"
            />
          </div>

          <h2
            id="faq-heading"
            className={`${SERIF} mt-4 text-[32px] font-bold leading-tight sm:text-[44px] lg:text-[52px]`}
          >
            <span className={SILVER_TEXT}>Frequently Asked </span>
            <span className={`${GOLD_TEXT} pr-1`}>Questions</span>
          </h2>

          <p
            className={`${SANS} mx-auto mt-3 max-w-[620px] text-sm leading-relaxed text-[#dcdcdc] sm:text-base`}
          >
            Clear answers on the AETHERIS DEFI protocol architecture,{" "}
            <strong className="font-semibold text-white">$AETHX</strong> token
            parameters, staking mechanics, and on-chain verification.
          </p>

          <div
            aria-hidden="true"
            className="flex items-center gap-3 mx-auto mt-4 max-w-[340px]"
          >
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E6B94A]/65" />
            <FourPointStar className="h-3.5 w-3.5 text-[#F5C542]" />
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#E6B94A]/65" />
          </div>
        </header>

        {/* =========================
            TWO-COLUMN ACCORDION GRID
        ========================= */}
        <div className="grid grid-cols-1 items-start gap-6 mt-10 sm:mt-12 lg:grid-cols-2">
          {/* Left Column: Items 01–04 */}
          <div className="space-y-3.5 sm:space-y-4">
            {leftColumnItems.map((item, idx) => (
              <FaqAccordionItem
                key={item.q}
                item={item}
                index={idx}
                isOpen={openIndex === idx}
                onToggle={() => handleToggle(idx)}
              />
            ))}
          </div>

          {/* Right Column: Items 05–08 */}
          <div className="space-y-3.5 sm:space-y-4">
            {rightColumnItems.map((item, idx) => {
              const globalIndex = idx + 4;
              return (
                <FaqAccordionItem
                  key={item.q}
                  item={item}
                  index={globalIndex}
                  isOpen={openIndex === globalIndex}
                  onToggle={() => handleToggle(globalIndex)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}