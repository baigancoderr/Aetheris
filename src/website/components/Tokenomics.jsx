import { useState } from "react";
import {
  BadgeDollarSign,
  Ban,
  Coins,
  Droplet,
  Flame,
  Layers,
  Network,
  PieChart as PieChartIcon,
  RefreshCw,
  Shield,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";

import coinImage from "../../assets/images/aetheris-coin.png";

const SERIF = "font-sans";
const SANS = "font-sans";

const GOLD_TEXT =
  "bg-gradient-to-b from-[#FFE4A5] via-[#E9C778] to-[#B58A43] bg-clip-text text-transparent";

const SILVER_TEXT =
  "bg-gradient-to-b from-white to-[#b5b5b5] bg-clip-text text-transparent";

/* =========================
   TOKENOMICS DATA
========================= */

const OVERVIEW_LEFT = [
  { label: "Token Name", value: "AETHERIS DEFI", Icon: Coins },
  { label: "Token Symbol", value: "$AETHX", Icon: Tag },
  { label: "Network", value: "BNB Smart Chain", Icon: Network },
  { label: "Standard", value: "BEP-20", Icon: ShieldCheck },
];

const OVERVIEW_RIGHT = [
  { label: "Total Fixed Supply", value: "21,000,000 $AETHX", Icon: Layers },
  { label: "Initial Reference Price", value: "$0.25 USDT", Icon: BadgeDollarSign },
  { label: "DEX Integration", value: "PancakeSwap V3", Icon: RefreshCw },
  {
    label: "Mint Function",
    value: "Not included in the specified token design",
    Icon: Ban,
  },
];

const ALLOCATIONS = [
  {
    category: "DEX Liquidity",
    share: 40,
    tokens: "8,400,000",
    color: "#F5C542",
  },
  {
    category: "Community Yield Staking",
    share: 30,
    tokens: "6,300,000",
    color: "#FFE08A",
  },
  {
    category: "Core Team & Development",
    share: 14,
    tokens: "2,940,000",
    color: "#D49B27",
  },
  {
    category: "Daily Level Halving Rewards",
    share: 6,
    tokens: "1,260,000",
    color: "#A87412",
  },
  {
    category: "Protocol & Security Reserve",
    share: 5,
    tokens: "1,050,000",
    color: "#805609",
  },
  {
    category: "Rank Holders & Royalty Vault",
    share: 5,
    tokens: "1,050,000",
    color: "#5C3D06",
  },
];

const SELL_TAX_ITEMS = [
  {
    percent: "3%",
    title: "Token Burn",
    Icon: Flame,
  },
  {
    percent: "2%",
    title: "DEX Liquidity Reinforcement",
    Icon: Droplet,
  },
  {
    percent: "1%",
    title: "Protocol Reserve Fund",
    Icon: Shield,
  },
];

/* =========================
   INLINE KEYFRAME ANIMATIONS
========================= */

const TOKENOMICS_CSS = `
@keyframes tok-fade-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes tok-coin-float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg) scale(1);
    filter: drop-shadow(0 0 24px rgba(245, 197, 66, 0.35));
  }
  50% {
    transform: translateY(-10px) rotate(1.5deg) scale(1.02);
    filter: drop-shadow(0 16px 36px rgba(245, 197, 66, 0.6));
  }
}

@keyframes tok-orbit-cw {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes tok-orbit-ccw {
  from {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0deg);
  }
}

@keyframes tok-edge-glide {
  0% {
    transform: translateX(-120%);
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
  75% {
    opacity: 1;
  }
  100% {
    transform: translateX(120%);
    opacity: 0;
  }
}

@keyframes tok-star-pulse {
  0%, 100% {
    transform: scale(1) rotate(0deg);
    opacity: 0.85;
  }
  50% {
    transform: scale(1.18) rotate(45deg);
    opacity: 1;
  }
}

.animate-tok-enter {
  animation: tok-fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.animate-tok-coin {
  animation: tok-coin-float 5.2s ease-in-out infinite;
}

.animate-tok-orbit-cw {
  animation: tok-orbit-cw 18s linear infinite;
}

.animate-tok-orbit-ccw {
  animation: tok-orbit-ccw 24s linear infinite;
}

.animate-tok-glide {
  animation: tok-edge-glide 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

.animate-tok-star {
  animation: tok-star-pulse 3.6s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-tok-enter,
  .animate-tok-coin,
  .animate-tok-orbit-cw,
  .animate-tok-orbit-ccw,
  .animate-tok-glide,
  .animate-tok-star {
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

function GlassPanel({ children, className = "", glideDelay = "0s" }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[22px] border border-[#E6B94A]/55 bg-gradient-to-b from-[#142438] via-[#0C1525] to-[#080F1C] shadow-[0_0_28px_rgba(230,185,74,0.12),inset_0_-20px_34px_-26px_rgba(245,197,66,0.4)] transition-all duration-300 hover:border-[#FFE08A] hover:shadow-[0_0_36px_rgba(245,197,66,0.22)] ${className}`}
    >
      {/* Top glowing edge + traveling spark */}
      <span
        aria-hidden="true"
        className="overflow-hidden absolute inset-x-[20%] top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FFF0A6] to-transparent shadow-[0_0_12px_2px_rgba(245,197,66,0.65)] pointer-events-none"
      >
        <span
          style={{ animationDelay: glideDelay }}
          className="block h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent animate-tok-glide"
        />
      </span>

      {/* Bottom glowing edge */}
      <span
        aria-hidden="true"
        className="absolute inset-x-[22%] bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FFD76A] to-transparent shadow-[0_0_10px_2px_rgba(245,197,66,0.5)] pointer-events-none"
      />

      {children}
    </div>
  );
}

/* =========================
   INTERACTIVE DONUT CHART
========================= */

function AllocationDonutChart({ activeIndex, onHover }) {
  const size = 210;
  const strokeWidth = 28;
  const center = size / 2;
  const radius = center - strokeWidth / 2 - 4;
  const circumference = 2 * Math.PI * radius;

  let accumulatedPercent = 0;
  const activeItem = activeIndex !== null ? ALLOCATIONS[activeIndex] : null;

  return (
    <div className="relative flex items-center justify-center mx-auto w-full max-w-[195px] aspect-square shrink-0 sm:max-w-[210px]">
      {/* Subtle outer halo */}
      <span
        aria-hidden="true"
        className="absolute inset-3 bg-[#F5C542]/10 rounded-full blur-xl pointer-events-none"
      />

      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible h-full w-full -rotate-90"
        role="img"
        aria-label="Token allocation donut chart totaling 100%"
      >
        {/* Base ring track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#142438"
          strokeWidth={strokeWidth}
        />

        {ALLOCATIONS.map((item, idx) => {
          const dashLength = (item.share / 100) * circumference;
          const gapLength = circumference - dashLength;
          const dashOffset = -(accumulatedPercent / 100) * circumference;
          accumulatedPercent += item.share;

          const isSelected = activeIndex === idx;
          const isDimmed = activeIndex !== null && !isSelected;

          return (
            <circle
              key={item.category}
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={item.color}
              strokeWidth={isSelected ? strokeWidth + 5 : strokeWidth}
              strokeDasharray={`${Math.max(dashLength - 2.5, 0)} ${gapLength + 2.5}`}
              strokeDashoffset={dashOffset}
              onMouseEnter={() => onHover(idx)}
              onMouseLeave={() => onHover(null)}
              onClick={() => onHover(isSelected ? null : idx)}
              style={{
                opacity: isDimmed ? 0.45 : 1,
                filter: isSelected
                  ? "drop-shadow(0 0 10px rgba(245, 197, 66, 0.85))"
                  : "none",
              }}
              className="transition-all duration-300 cursor-pointer"
            />
          );
        })}
      </svg>

      {/* Center Readout */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        <span
          className={`${SANS} text-2xl font-extrabold leading-none tracking-tight text-white sm:text-[28px]`}
        >
          {activeItem ? `${activeItem.share}%` : "100%"}
        </span>
        <span
          className={`${SANS} mt-1.5 line-clamp-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5C542]`}
        >
          {activeItem ? activeItem.category : "TOTAL"}
        </span>
      </div>
    </div>
  );
}

/* =========================
   COIN SHOWCASE MEDALLION
========================= */

function TokenMedallion() {
  return (
    <div className="relative flex items-center justify-center mx-auto w-full max-w-[260px] aspect-square sm:max-w-[340px] xl:max-w-[420px]">
      {/* Ambient radial gold aura */}
      <span
        aria-hidden="true"
        className="absolute inset-2 bg-[radial-gradient(circle,rgba(245,197,66,0.28)_0%,rgba(230,185,74,0.08)_50%,transparent_72%)] rounded-full blur-xl pointer-events-none"
      />

      {/* Outer orbital ring */}
      <span
        aria-hidden="true"
        className="absolute inset-1 rounded-full border-dashed border-[#F5C542]/45 shadow-[0_0_24px_rgba(245,197,66,0.2)] pointer-events-none border animate-tok-orbit-cw"
      />

      {/* Inner counter-rotating orbital ring */}
      <span
        aria-hidden="true"
        className="absolute inset-6 rounded-full border-[#FFE08A]/35 pointer-events-none border animate-tok-orbit-ccw"
      />

      {/* Subtle golden pedestal glow at bottom */}
      <span
        aria-hidden="true"
        className="absolute bottom-3 h-6 w-[65%] bg-[#F5C542]/35 rounded-full blur-md pointer-events-none"
      />

      <img
        src={coinImage}
        alt="$AETHX AETHERIS DEFI Gold Token"
        className="z-10 object-contain relative h-auto w-[85%] max-w-full animate-tok-coin"
      />
    </div>
  );
}

/* =========================
   MAIN TOKENOMICS SECTION
========================= */

export default function Tokenomics() {
  const [hoveredSlice, setHoveredSlice] = useState(null);

  return (
    <section
      id="tokenomics"
      aria-labelledby="tokenomics-heading"
      className="overflow-hidden relative px-3 py-8 w-full min-w-0 font-sans bg-[linear-gradient(135deg,#050812_0%,#0C1525_50%,#122236_100%)] sm:px-8 lg:px-10 xl:px-14"
    >
      <style>{TOKENOMICS_CSS}</style>

      {/* Ambient radial & circuit-inspired background lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_28%,rgba(245,197,66,0.06),transparent_48%),radial-gradient(ellipse_at_15%_75%,rgba(42,79,120,0.12),transparent_50%)] pointer-events-none"
      />

      {/* Outer corner golden arc accents */}
      <span
        aria-hidden="true"
        className="absolute hidden h-[340px] w-[340px] rounded-full border-[#E6B94A]/30 shadow-[0_0_40px_rgba(245,197,66,0.15)] pointer-events-none -top-28 -left-28 border lg:block"
      />
      <span
        aria-hidden="true"
        className="absolute hidden h-[340px] w-[340px] rounded-full border-[#E6B94A]/30 shadow-[0_0_40px_rgba(245,197,66,0.15)] pointer-events-none -right-28 -bottom-28 border lg:block"
      />

      <div className="z-10 relative mx-auto w-full max-w-[1380px]">
        {/* =========================
            SECTION HEADER (Flanked Pill Style)
        ========================= */}
        <header className="mx-auto max-w-[850px] text-center animate-tok-enter">
          <div className="flex items-center gap-1.5 mx-auto w-full sm:gap-4">
            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E6B94A]/80"
            />

            <FourPointStar className="h-4 w-4 h-5 text-[#F5C542] animate-tok-star shrink-0 drop-shadow-[0_0_8px_rgba(245,197,66,0.85)] sm:w-5" />

            <span
              className={`${SANS} whitespace-nowrap rounded-full border border-[#E6B94A]/70 bg-[#0C1525]/50 backdrop-blur-md px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[#F5C542] shadow-[0_0_18px_rgba(245,197,66,0.18)] sm:px-5 sm:py-1.5 sm:text-sm`}
            >
               TOKENOMICS
            </span>

            <FourPointStar
              style={{ animationDelay: "1s" }}
              className="h-4 w-4 h-5 text-[#F5C542] animate-tok-star shrink-0 drop-shadow-[0_0_8px_rgba(245,197,66,0.85)] sm:w-5"
            />

            <span
              aria-hidden="true"
              className="flex-1 h-px bg-gradient-to-l from-transparent to-[#E6B94A]/80"
            />
          </div>

          <h2
            id="tokenomics-heading"
            className={`${SERIF} mt-5 text-[clamp(1.5rem,6vw,1.875rem)] font-bold leading-tight sm:text-[42px] lg:text-[50px]`}
          >
            <span className={SILVER_TEXT}>A Fixed Supply. </span>
            <span className={GOLD_TEXT}>
              A Defined Token Structure.
            </span>
          </h2>

          <p
            className={`${SANS} mx-auto mt-3 max-w-[680px] text-sm leading-relaxed text-[#e2e2e2] sm:text-base`}
          >
            The <strong className="font-semibold text-white">$AETHX</strong>{" "}
            token is the native BEP-20 digital asset of the AETHERIS DEFI
            ecosystem.
          </p>

          <div
            aria-hidden="true"
            className="flex items-center gap-3 mx-auto mt-4 max-w-[340px]"
          >
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E6B94A]/75" />
            <FourPointStar className="h-3.5 w-3.5 text-[#F5C542]" />
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#E6B94A]/75" />
          </div>
        </header>

        {/* =========================
            TOP ROW: TOKEN OVERVIEW + COIN MEDALLION
        ========================= */}
        <div className="grid grid-cols-1 items-center gap-5 mt-7 mt-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.75fr)] xl:gap-10">
          <div
            style={{ animationDelay: "100ms" }}
            className="min-w-0 animate-tok-enter"
          >
            <GlassPanel className="p-3 min-[400px]:p-4 sm:p-6 lg:p-7" glideDelay="0s">
              {/* Card Header */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-[#E6B94A]/25">
                <div className="flex items-center justify-center h-10 w-10 bg-[#0C1525]/80 rounded-xl border-[#E6B94A]/55 shadow-[0_0_14px_rgba(245,197,66,0.2)] shrink-0 border">
                  <Coins className="h-5 w-5 text-[#F5C542]" strokeWidth={1.7} />
                </div>
                <h3
                  className={`${SERIF} text-xl font-bold text-[#FFE08A] sm:text-2xl`}
                >
                  Token Overview
                </h3>
              </div>

              {/* 2-Column Parameter Grid */}
              <div className="grid grid-cols-1 gap-x-5 gap-y-3.5 mt-5 min-[600px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {/* Left 4 Parameters */}
                <dl className="space-y-3.5">
                  {OVERVIEW_LEFT.map(({ label, value, Icon }) => (
                    <div
                      key={label}
                      className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 pb-2.5 border-b border-white/[0.06] group last:border-0 last:pb-0"
                    >
                      <dt
                        className={`${SANS} flex min-w-0 items-center gap-1.5 text-xs text-[#d6d6d6] sm:text-sm`}
                      >
                        <span className="flex items-center justify-center h-7 w-7 bg-[#080F1C]/80 rounded-full border-[#E6B94A]/45 transition-colors shrink-0 border group-hover:border-[#F5C542]">
                          <Icon
                            className="h-3.5 w-3.5 text-[#F5C542]"
                            strokeWidth={1.8}
                          />
                        </span>
                        <span>{label}</span>
                      </dt>
                      <dd
                        className={`${SANS} min-w-0 break-words text-right text-xs font-semibold text-white sm:text-sm`}
                      >
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Right 4 Parameters */}
                <dl className="pt-3.5 pl-5 min-w-0 min-[600px]:border-t-0 min-[600px]:pt-0 min-[600px]:border-l min-[600px]:pl-5 border-t border-[#E6B94A]/20 border-l-0 border-t-0 border-l space-y-3.5 lg:pl-0 xl:pt-0">
                  {OVERVIEW_RIGHT.map(({ label, value, Icon }) => (
                    <div
                      key={label}
                      className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-2 pb-2.5 border-b border-white/[0.06] group last:border-0 last:pb-0"
                    >
                      <dt
                        className={`${SANS} flex min-w-0 items-center gap-1.5 text-xs text-[#d6d6d6] sm:text-sm`}
                      >
                        <span className="flex items-center justify-center h-7 w-7 bg-[#080F1C]/80 rounded-full border-[#E6B94A]/45 transition-colors shrink-0 border group-hover:border-[#F5C542]">
                          <Icon
                            className="h-3.5 w-3.5 text-[#F5C542]"
                            strokeWidth={1.8}
                          />
                        </span>
                        <span>{label}</span>
                      </dt>
                      <dd
                        className={`${SANS} min-w-0 break-words text-right text-xs font-semibold leading-snug text-white sm:text-sm`}
                      >
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </GlassPanel>
          </div>

          {/* Right Floating Coin Artwork */}
          <div
            style={{ animationDelay: "180ms" }}
            className="flex items-center justify-center min-w-0 animate-tok-enter"
          >
            <TokenMedallion />
          </div>
        </div>

        {/* =========================
            BOTTOM ROW: TOKEN ALLOCATION + DEFLATIONARY SELL-TAX
        ========================= */}
        <div className="grid grid-cols-1 items-stretch gap-5 mt-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)]">
          {/* LEFT: TOKEN ALLOCATION */}
          <div
            style={{ animationDelay: "260ms" }}
            className="min-w-0 animate-tok-enter"
          >
            <GlassPanel
              className="flex flex-col justify-between p-3 min-[400px]:p-4 h-full min-w-0 sm:p-6 lg:p-7"
              glideDelay="1.2s"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex items-center justify-center h-10 w-10 bg-[#0C1525]/80 rounded-xl border-[#E6B94A]/55 shadow-[0_0_14px_rgba(245,197,66,0.2)] shrink-0 border">
                    <PieChartIcon
                      className="h-5 w-5 text-[#F5C542]"
                      strokeWidth={1.7}
                    />
                  </div>
                  <div>
                    <h3
                      className={`${SERIF} text-xl font-bold text-[#FFE08A] sm:text-2xl`}
                    >
                      Token Allocation
                    </h3>
                    <p className={`${SANS} text-xs text-gray-400`}>
                      Distribution of the 21 million $AETHX fixed supply.
                    </p>
                  </div>
                </div>

                {/* Chart + Breakdown Table */}
                <div className="flex flex-col items-center gap-5 mt-5 min-[700px]:flex-row xl:flex-col 2xl:flex-row">
                  <AllocationDonutChart
                    activeIndex={hoveredSlice}
                    onHover={setHoveredSlice}
                  />

                  <div className="flex-1 w-full min-w-0">
                    <table className="w-full text-left border-collapse table-fixed">
                      <thead>
                        <tr className="text-[11px] font-semibold tracking-wider text-[#F5C542] border-b border-[#E6B94A]/35 uppercase sm:text-xs">
                          <th scope="col" className="pb-2.5 pr-1 w-[48%] break-words">
                            Allocation Category
                          </th>
                          <th scope="col" className="pb-2.5 w-[18%] text-center">
                            Share
                          </th>
                          <th scope="col" className="pb-2.5 w-[34%] text-right break-words">
                            Token Quantity
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-white/[0.07]">
                        {ALLOCATIONS.map((item, idx) => {
                          const isActive = hoveredSlice === idx;
                          return (
                            <tr
                              key={item.category}
                              onMouseEnter={() => setHoveredSlice(idx)}
                              onMouseLeave={() => setHoveredSlice(null)}
                              onClick={() => setHoveredSlice(isActive ? null : idx)}
                              className={`cursor-pointer transition-colors duration-200 ${
                                isActive
                                  ? "bg-[#F5C542]/12"
                                  : "hover:bg-white/[0.03]"
                              }`}
                            >
                              <td
                                className={`${SANS} py-2.5 pr-1 text-[11px] text-[#ececec] sm:text-[13px]`}
                              >
                                <div className="flex items-center gap-1.5 min-w-0">
                                <span
                                  style={{ backgroundColor: item.color }}
                                  className="h-2.5 w-2.5 rounded-full shadow-[0_0_6px_rgba(245,197,66,0.6)] shrink-0"
                                />
                                <span className="min-w-0 break-words">{item.category}</span>
                                </div>
                              </td>
                              <td
                                className={`${SANS} py-2.5 text-center text-xs font-bold tabular-nums text-white sm:text-[13px]`}
                              >
                                {item.share}%
                              </td>
                              <td
                                className={`${SANS} py-2.5 text-right text-[11px] font-medium tabular-nums text-[#e4e4e4] sm:text-[13px]`}
                              >
                                {item.tokens}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>

                      <tfoot>
                        <tr className="border-t border-[#E6B94A]/45">
                          <th
                            scope="row"
                            className={`${SANS} pt-3 text-xs font-extrabold uppercase tracking-wider text-[#F5C542] sm:text-sm`}
                          >
                            TOTAL
                          </th>
                          <td
                            className={`${SANS} pt-3 text-center text-xs font-extrabold tabular-nums text-[#F5C542] sm:text-sm`}
                          >
                            100%
                          </td>
                          <td
                            className={`${SANS} pt-3 text-right text-[11px] font-extrabold tabular-nums text-[#F5C542] sm:text-sm`}
                          >
                            21,000,000
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </div>
            </GlassPanel>
          </div>

          {/* RIGHT: DEFLATIONARY SELL-TAX MECHANISM */}
          <div
            style={{ animationDelay: "340ms" }}
            className="min-w-0 animate-tok-enter"
          >
            <GlassPanel
              className="flex flex-col justify-between p-3 min-[400px]:p-4 h-full min-w-0 sm:p-6 lg:p-7"
              glideDelay="2.4s"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex items-center justify-center h-10 w-10 bg-[#0C1525]/80 rounded-xl border-[#E6B94A]/55 shadow-[0_0_14px_rgba(245,197,66,0.2)] shrink-0 border">
                    <Flame className="h-5 w-5 text-[#F5C542]" strokeWidth={1.7} />
                  </div>
                  <h3
                    className={`${SERIF} text-xl font-bold text-[#FFE08A] sm:text-2xl`}
                  >
                    Deflationary Sell-Tax Mechanism
                  </h3>
                </div>

                <p
                  className={`${SANS} mt-4 text-xs leading-relaxed text-[#dcdcdc] sm:text-sm`}
                >
                  The technical specification describes a{" "}
                  <strong className="font-semibold text-[#F5C542]">
                    6% tax
                  </strong>{" "}
                  on eligible DEX sell transactions, allocated as follows:
                </p>

                {/* 3 Sell-Tax Cards */}
                <div className="grid grid-cols-1 gap-2.5 mt-5 min-[400px]:grid-cols-3 sm:gap-3.5">
                  {SELL_TAX_ITEMS.map(({ percent, title, Icon }) => (
                    <div
                      key={title}
                      className="flex flex-col items-center justify-start px-2 py-3 min-w-0 text-center bg-gradient-to-b from-[#172A3E] via-[#101E30] to-[#080F1C] rounded-2xl border-[#E6B94A]/45 shadow-[0_6px_18px_rgba(0,0,0,0.7)] transition-all duration-300 group border hover:-translate-y-1 hover:border-[#FFE08A] hover:shadow-[0_0_20px_rgba(245,197,66,0.25)] sm:py-4"
                    >
                      <div className="flex items-center justify-center h-11 w-11 bg-[#0C1525]/80 rounded-full border-[#E6B94A]/60 shadow-[0_0_14px_rgba(245,197,66,0.22)] transition-transform duration-300 border group-hover:scale-110">
                        <Icon
                          className="h-5 w-5 text-[#F5C542]"
                          strokeWidth={1.8}
                        />
                      </div>

                      <span
                        className={`${SANS} mt-3 text-xl font-extrabold leading-none text-white sm:text-2xl`}
                      >
                        {percent}
                      </span>

                      <span
                        className={`${SANS} mt-2 text-[11px] font-medium leading-tight text-[#d8d8d8] sm:text-xs`}
                      >
                        {title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Sell-Tax Footer Bar */}
              <div className="flex items-center justify-center gap-2 mt-6 py-2.5 text-center bg-gradient-to-r from-transparent via-[#E6B94A]/12 to-transparent rounded-xl border-[#E6B94A]/40 border">
                <Sparkles className="h-4 w-4 text-[#F5C542]" />
                <span className={`${SERIF} text-base font-bold text-white sm:text-lg`}>
                  Total Sell-Tax:{" "}
                  <span className="text-[#F5C542]">6%</span>
                </span>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}