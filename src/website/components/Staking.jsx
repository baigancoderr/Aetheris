import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  Clock3,
  Coins,
  LockKeyhole,
  ShieldCheck,
  TrendingUp,
  Wallet,
  UserRoundPlus,
  Gift,
  Activity,
  UsersRound,
  LayoutDashboard,
  History,
  ClipboardList,
  X,
} from "lucide-react";

import coinImage from "../../assets/images/aetheris-coin.png";

/* ==================================================
   MANAGE COIN SIZE AND SECTION WIDTH HERE
================================================== */

const COIN_SETTINGS = {
  desktopSize: 330,
  tabletSize: 250,
  mobileSize: 160,
  imageScale: 1.15,
  desktopOffsetX: 0,
  desktopOffsetY: 0,
  tiltStrength: 10,
};

const SECTION_MAX_WIDTH = 1320;

/* ==================================================
   SCROLL REVEAL WRAPPER (INTERSECTION OBSERVER)
================================================== */

function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const initialTransform = {
    up: "translate-y-7 scale-[0.98]",
    down: "-translate-y-7 scale-[0.98]",
    left: "translate-x-7",
    right: "-translate-x-7",
    zoom: "scale-95",
  }[direction];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0 scale-100"
          : `opacity-0 ${initialTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ==================================================
   STAKING PLANS
================================================== */

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    days: 90,
    daily: 0.099,
    apr: 36.0,
    apy: 43.3,
  },
  {
    id: "classic",
    name: "Classic",
    days: 180,
    daily: 0.164,
    apr: 60.0,
    apy: 82.1,
  },
  {
    id: "growth",
    name: "Growth",
    days: 300,
    daily: 0.263,
    apr: 96.0,
    apy: 160.8,
  },
  {
    id: "infinity",
    name: "Infinity",
    days: 600,
    daily: 0.384,
    apr: 140.0,
    apy: 304.4,
  },
];

const QUICK_AMOUNTS = ["500", "1000", "5000", "10000"];

const GOLD_TEXT =
  "bg-[length:200%_200%] bg-gradient-to-r from-[#B8860B] via-[#FFF3B3] to-[#F5C542] bg-clip-text text-transparent animate-[goldFlow_5s_ease-in-out_infinite]";

const GOLD_BUTTON =
  "bg-gradient-to-r from-[#FFE08A] via-[#F5C542] to-[#B8860B] text-black";

const format = (value) =>
  Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

/* ==================================================
   SECTION HEADER BADGE (PILL + SPARKLES + LINES)
================================================== */

function SectionBadge({ label = " STAKING" }) {
  return (
    <Reveal direction="down">
      <div className="flex items-center justify-center gap-3 mb-5 w-full sm:gap-5">
        <div className="flex-1 h-[1px] max-w-[260px] bg-gradient-to-r from-transparent via-[#D4AF37]/55 to-[#F5C542]" />

        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 fill-[#F5C542] drop-shadow-[0_0_8px_rgba(245,197,66,0.65)]"
          style={{ animation: "sparkleTwinkle 3.2s ease-in-out infinite" }}
        >
          <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
        </svg>

        <div className="inline-flex items-center justify-center px-5 py-1.5 bg-[#0C1525]/60 rounded-full border-[#F5C542]/75 shadow-[0_0_20px_rgba(245,197,66,0.16)] transition-shadow duration-300 backdrop-blur-md border hover:shadow-[0_0_28px_rgba(245,197,66,0.35)]">
          <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F5C542] uppercase sm:text-xs">
            {label}
          </span>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 fill-[#F5C542] drop-shadow-[0_0_8px_rgba(245,197,66,0.65)]"
          style={{
            animation: "sparkleTwinkle 3.2s ease-in-out 1.6s infinite",
          }}
        >
          <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
        </svg>

        <div className="flex-1 h-[1px] max-w-[260px] bg-gradient-to-l from-transparent via-[#D4AF37]/55 to-[#F5C542]" />
      </div>
    </Reveal>
  );
}

/* ==================================================
   ANIMATED NUMBER
================================================== */

function AnimatedNumber({ value, suffix = "" }) {
  const [display, setDisplay] = useState(value);
  const previous = useRef(value);

  useEffect(() => {
    const start = previous.current;
    const end = value;

    if (start === end) return;

    let frame;
    let startTime = null;

    const animate = (time) => {
      if (startTime === null) startTime = time;

      const progress = Math.min((time - startTime) / 420, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplay(start + (end - start) * eased);

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        previous.current = end;
      }
    };

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      previous.current = end;
    };
  }, [value]);

  return (
    <span>
      {format(display)}
      {suffix}
    </span>
  );
}

/* ==================================================
   3D TILT + SPOTLIGHT CURSOR GLOW
================================================== */

function useTilt3D(maxTilt = 7) {
  const [tilt, setTilt] = useState({
    x: 0,
    y: 0,
    spotX: 50,
    spotY: 50,
  });

  const onMove = (event) => {
    if (event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const x = relX - 0.5;
    const y = relY - 0.5;

    setTilt({
      x: -y * maxTilt,
      y: x * maxTilt,
      spotX: relX * 100,
      spotY: relY * 100,
    });
  };

  const onLeave = () => setTilt({ x: 0, y: 0, spotX: 50, spotY: 50 });

  return {
    onMove,
    onLeave,
    spotX: tilt.spotX,
    spotY: tilt.spotY,
    style: {
      transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      transformStyle: "preserve-3d",
    },
  };
}

/* ==================================================
   STAKING CARD
================================================== */

function VaultCard({ plan, selected, onClick }) {
  const tilt = useTilt3D(6);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={tilt.onMove}
      onMouseLeave={tilt.onLeave}
      style={tilt.style}
      aria-pressed={selected}
      className={`
        group relative w-full min-w-0 overflow-hidden
        rounded-xl border p-3.5 text-left
        transition-[box-shadow,transform,border-color] duration-300
        hover:-translate-y-1.5 active:scale-[0.98]
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-[#F5C542]
        ${
          selected
            ? "border-[#F5C542] bg-gradient-to-br from-[#192C42]/95 via-[#101B2B]/95 to-[#0A111D]/95 shadow-[0_12px_30px_rgba(245,197,66,0.25)]"
            : "border-[#F5C542]/25 bg-[#0C1626]/90 hover:border-[#F5C542]/60 hover:shadow-[0_10px_25px_rgba(245,197,66,0.14)]"
        }
      `}
    >
      {/* Dynamic Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none group-hover:opacity-100"
        style={{
          background: `radial-gradient(240px circle at ${tilt.spotX}% ${tilt.spotY}%, rgba(245,197,66,0.16), transparent 70%)`,
        }}
      />

      {/* Selected Pulse Ring */}
      {selected && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-xl border-[#F5C542]/70 pointer-events-none border animate-[pulseBorder_2.4s_ease-in-out_infinite]"
        />
      )}

      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#F5C542] blur-3xl transition-opacity duration-500 ${
          selected ? "opacity-30" : "opacity-[0.06] group-hover:opacity-20"
        }`}
      />

      <div className="relative flex items-start justify-between gap-2">
        <div>
          <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FFF3B3]">
            {plan.name}
          </h3>

          <p className="flex items-center gap-1.5 mt-1 text-[11px] text-[#AAA398]">
            <Clock3
              size={12}
              className="text-[#F5C542] transition-transform duration-500 group-hover:rotate-[360deg]"
            />
            {plan.days} Days Lock
          </p>
        </div>

        <div
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            selected
              ? "scale-105 border-[#F5C542] bg-[#F5C542] text-black shadow-[0_0_14px_rgba(245,197,66,0.65)]"
              : "border-[#F5C542]/40 text-[#F5C542] group-hover:bg-[#F5C542]/15"
          }`}
        >
          {selected ? (
            <Check size={14} className="animate-[popCheck_0.25s_ease-out]" />
          ) : (
            <ArrowRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          )}
        </div>
      </div>

      <div className="relative flex items-end justify-between gap-2 mt-3 pt-3 border-t border-[#F5C542]/15">
        <div>
          <p className="text-[10px] font-semibold tracking-wider text-[#AFA99F]">
            STATED APY
          </p>

          <p
            className={`mt-1 text-[clamp(1.5rem,2.2vw,1.9rem)] font-extrabold leading-none transition-transform duration-300 origin-left group-hover:scale-[1.04] ${GOLD_TEXT}`}
          >
            {plan.apy}%
          </p>
        </div>

        <div className="text-right">
          <p className="text-[11px] text-[#AAA398]">Daily {plan.daily}%</p>

          <p className="mt-1 text-[11px] text-[#AAA398]">
            APR {plan.apr.toFixed(1)}%
          </p>
        </div>
      </div>
    </button>
  );
}

/* ==================================================
   COIN — ORBITING RINGS + FLOATING + SHIMMER
================================================== */

function StakingCoin() {
  const tilt = useTilt3D(COIN_SETTINGS.tiltStrength);

  return (
    <Reveal direction="zoom" delay={150}>
      <div
        onMouseMove={tilt.onMove}
        onMouseLeave={tilt.onLeave}
        className="relative flex items-center justify-center mx-auto w-full min-w-0 md:ml-auto"
      >
        <div
          className="relative flex items-center justify-center staking-coin-frame aspect-square shrink-0"
          style={{
            width: "min(var(--coin-size), 95vw)",
            maxWidth: "none",
          }}
        >
          {/* Ambient Gold Aura */}
          <div
            className="absolute h-[72%] w-[72%] bg-[#F5C542]/20 rounded-full blur-[55px] pointer-events-none"
            style={{ animation: "auraBreathe 4.5s ease-in-out infinite" }}
          />

          {/* Inner Ring */}
          <div
            aria-hidden="true"
            className="absolute h-[74%] w-[74%] rounded-full border-[#F5C542]/45 pointer-events-none border"
          />

          {/* Orbiting Ring 1 (Clockwise) */}
          <div
            aria-hidden="true"
            style={{ animation: "orbitClockwise 14s linear infinite" }}
            className="absolute h-[80%] w-[80%] rounded-full border-[#F5C542]/30 pointer-events-none border"
          >
            <span className="absolute left-1/2 h-3 w-3 bg-gradient-to-tr from-[#B8860B] to-[#FFF3B3] rounded-full shadow-[0_0_14px_#F5C542] -top-1.5 -translate-x-1/2" />
            <span className="absolute bottom-1/4 right-0 h-1.5 w-1.5 bg-[#FFF3B3] rounded-full shadow-[0_0_8px_#FFF3B3]" />
          </div>

          {/* Orbiting Ring 2 (Counter-Clockwise) */}
          <div
            aria-hidden="true"
            style={{ animation: "orbitCounter 22s linear infinite" }}
            className="absolute h-[95%] w-[95%] rounded-full border-dashed border-[#F5C542]/25 pointer-events-none border"
          >
            <span className="absolute top-1/2 h-2.5 w-2.5 bg-[#FFE08A] rounded-full shadow-[0_0_10px_#FFE08A] -right-1.5 -translate-y-1/2" />
            <span className="absolute top-1/2 h-1.5 w-1.5 bg-[#F5C542] rounded-full shadow-[0_0_8px_#F5C542] -left-1 -translate-y-1/2" />
          </div>

          {/* Coin Container with 3D Tilt & Levitation */}
          <div
            style={tilt.style}
            className="z-10 relative flex items-center justify-center h-full w-full transition-transform duration-200"
          >
            <div
              className="relative flex items-center justify-center h-full w-full"
              style={{
                animation: "coinLevitate 4.8s ease-in-out infinite",
              }}
            >
              <img
                src={coinImage}
                alt="AETHERIS gold token"
                draggable={false}
                style={{
                  transform: `scale(${COIN_SETTINGS.imageScale})`,
                }}
                className="object-contain h-full w-full transition-transform duration-500 select-none drop-shadow-[0_14px_28px_rgba(245,197,66,0.34)] hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ==================================================
   DEXNEX FEATURES — STAGGERED REVEAL + HOVER BEAM
================================================== */

const DEXNEX_FEATURES = [
  { title: "Wallet Connect", description: "Connect a supported wallet to access platform functions.", icon: Wallet },
  { title: "User Registration", description: "Complete the required registration process, where applicable.", icon: UserRoundPlus },
  { title: "Staking Plans", description: "Review the available plans and their stated participation conditions.", icon: LockKeyhole },
  { title: "Reward Information", description: "View reward calculations and applicable terms as defined by the platform.", icon: Gift },
  { title: "Daily Activity Tracking", description: "Track displayed activity and relevant records through the dashboard.", icon: Activity },
  { title: "Referral System", description: "Access referral tools and review the rules for eligible referrals.", icon: UsersRound },
  { title: "Multi-Level Referral Structure", description: "Review the published referral-level structure and qualification requirements.", icon: ClipboardList },
  { title: "User Dashboard", description: "Access available account details, plan information and platform activity.", icon: LayoutDashboard },
  { title: "Transaction History", description: "Review transaction records and verify on-chain activity using the relevant blockchain explorer.", icon: History },
];

function DexnexFeatures() {
  return (
    <div id="dexnex-features" className="mt-12 scroll-mt-24 sm:mt-14">
      <SectionBadge label=" FEATURES" />
      <Reveal className="mx-auto mb-7 max-w-[690px] text-center">
        <p className="text-[11px] font-bold tracking-[0.2em] text-[#F5C542] uppercase">THE PLATFORM</p>
        <h2 className="mt-2 text-[clamp(1.8rem,3.2vw,2.8rem)] font-extrabold leading-tight">
          Explore <span className={GOLD_TEXT}>DEXNEX Features</span>
        </h2>
        <p className="mt-3 text-[13px] leading-6 text-[#AAA398] sm:text-[14px]">
          DEXNEX brings its key user-facing functions together in one platform interface.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DEXNEX_FEATURES.map(({ title, description, icon: Icon }, index) => (
          <Reveal key={title} delay={(index % 3) * 90 + Math.floor(index / 3) * 60}>
            <article className="overflow-hidden relative p-4 h-full min-w-0 rounded-2xl border-[#F5C542]/30 transition-all duration-300 isolate group border hover:-translate-y-1.5 hover:border-[#F5C542]/70 hover:shadow-[0_14px_34px_rgba(245,197,66,0.18)] sm:p-5">
              {/* Dark tint ensures descriptions remain readable */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#122236] via-[#0C1525] to-[#050812] pointer-events-none -z-10" />
              <div className="absolute h-36 w-36 bg-[#F5C542]/0 rounded-full blur-3xl transition-all duration-500 pointer-events-none -right-10 -top-12 group-hover:bg-[#F5C542]/15" />

              <div className="relative flex items-start justify-between gap-3">
                <span className="flex items-center justify-center h-11 w-11 text-[#F5C542] bg-[#F5C542]/10 rounded-xl border-[#F5C542]/35 transition-all duration-300 shrink-0 border group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#F5C542]/20 group-hover:shadow-[0_0_20px_rgba(245,197,66,0.28)]">
                  <Icon size={21} strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-bold tracking-[0.12em] text-[#F5C542]/45 transition-colors group-hover:text-[#F5C542]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative mt-4 text-[16px] font-bold leading-snug text-[#FFF5D6] transition-colors group-hover:text-white sm:text-[17px]">
                {title}
              </h3>

              <p className="relative mt-2 text-[12px] leading-[1.8] text-[#AAA398] sm:text-[13px]">
                {description}
              </p>

              {/* Animated Gold Underline */}
              <div className="overflow-hidden relative mt-4 h-px w-full bg-[#F5C542]/15">
                <span className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#B8860B] via-[#FFE08A] to-[#F5C542] transition-all duration-500 ease-out group-hover:w-full" />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ==================================================
   PORTFOLIO DASHBOARD — ANIMATED CHART LINE & CARDS
================================================== */

function PortfolioDashboard({ onClaim }) {
  const [period, setPeriod] = useState("1D");
  const paths = {
    "1D": "M0 180 C45 135 65 130 100 145 S155 160 195 120 S250 100 290 110 S350 125 390 85 S450 65 490 80 S560 65 600 15",
    "1W": "M0 185 C60 170 85 100 145 125 S230 160 290 95 S380 115 440 65 S530 90 600 20",
    "1M": "M0 190 C80 180 90 145 150 155 S230 80 300 110 S400 65 470 75 S550 40 600 12",
    "1Y": "M0 195 C90 190 100 150 180 160 S280 130 330 90 S430 110 480 50 S550 55 600 10",
    ALL: "M0 198 C100 190 130 180 200 140 S300 155 380 85 S490 90 600 8",
  };
  const card =
    "min-w-0 rounded-xl border border-[#E9C778]/40 bg-gradient-to-br from-[#19283a]/80 to-[#0a111d]/90 p-4 sm:p-5 transition-all duration-300 hover:border-[#E9C778]/75 hover:shadow-[0_10px_28px_rgba(233,199,120,0.12)]";
  const gold = "text-[#E9C778]";
  const btn =
    "luxury-cta rounded-lg px-3 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 hover:brightness-110 active:scale-95 " +
    GOLD_BUTTON;

  return (
    <div id="portfolio-dashboard" className="mb-12 py-5 scroll-mt-24">
      <SectionBadge label="PORTFOLIO" />
      <Reveal>
        <h2 className="mb-2 text-center text-[clamp(1.8rem,3.5vw,3rem)] font-extrabold">
          Your <span className={GOLD_TEXT}>Portfolio</span> Dashboard
        </h2>
        <p className="mb-6 text-center text-xs text-[#AAA398]">
          Demo portfolio · Illustrative values, not live wallet data
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal delay={50} className="sm:col-span-2">
          <div className={`${card} h-full`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-gray-200">Net Portfolio Value</span>
              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs text-green-400 bg-green-500/10 rounded">
                <span className="h-1.5 w-1.5 bg-green-400 rounded-full animate-ping" />
                ↗ +12.4% past 24h
              </span>
            </div>
            <p className={`my-3 text-[clamp(1.9rem,3.5vw,3.2rem)] font-bold ${gold}`}>
              $142,580.45
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <a href="#staking-vaults" className={`${btn} text-center`}>
                Stake $AETHX
              </a>
              <button type="button" onClick={onClaim} className={btn}>
                Claim Yield ($340.21)
              </button>
            </div>
          </div>
        </Reveal>

        {[
          ["Staked Assets", "$85,420.00", "APY: 24.5%"],
          ["Liquidity Pool", "$57,160.45", "+8.1% earn"],
        ].map(([label, value, detail], i) => (
          <Reveal key={label} delay={130 + i * 80}>
            <div className={`${card} flex flex-col justify-center h-full hover:-translate-y-1`}>
              <p className="text-sm text-gray-200">{label}</p>
              <p className={`my-2 text-[clamp(1.4rem,2vw,2rem)] font-bold ${gold}`}>
                {value}
              </p>
              <p className={`text-sm ${i ? "text-green-400" : gold}`}>{detail}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="grid gap-3 mt-3 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <Reveal delay={150}>
          <div className={`${card} flex flex-col h-full`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-semibold">Portfolio Performance</h3>
              <div className="flex gap-3">
                {Object.keys(paths).map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={period === p}
                    onClick={() => setPeriod(p)}
                    className={`border-b pb-1 text-xs transition-all duration-200 ${
                      period === p
                        ? "border-[#E9C778] text-[#E9C778] scale-105 font-bold"
                        : "border-transparent text-gray-400 hover:text-gray-200"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-1 items-end mt-5">
              <svg
                key={period}
                viewBox="0 0 600 210"
                className="h-auto w-full"
                role="img"
                aria-label="Illustrative portfolio performance chart"
              >
                <defs>
                  <linearGradient id="portfolioArea" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#E9C778" stopOpacity=".45" />
                    <stop offset="1" stopColor="#E9C778" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[40, 90, 140, 190].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    x2="600"
                    y1={y}
                    y2={y}
                    stroke="white"
                    strokeOpacity=".07"
                  />
                ))}
                <path
                  d={`${paths[period]} L600 210 H0 Z`}
                  fill="url(#portfolioArea)"
                  className="animate-[fadeInArea_0.7s_ease-out_forwards]"
                />
                <path
                  d={paths[period]}
                  fill="none"
                  stroke="#E9C778"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray="100"
                  className="animate-[drawChartLine_0.85s_cubic-bezier(0.22,1,0.36,1)_forwards]"
                />
              </svg>
            </div>
          </div>
        </Reveal>

        <Reveal delay={230}>
          <div className="grid gap-3 min-w-0">
            <div className={`${card} hover:-translate-y-0.5`}>
              <p className="text-sm text-gray-300">$AETHX Balance</p>
              <div className="flex flex-wrap items-baseline gap-2 mt-2">
                <strong className="text-xl">12,500.80 AETHX</strong>
                <span className="text-xs text-gray-400">($4,125.00)</span>
              </div>
            </div>
            <h3 className={`flex items-center gap-2 text-base font-semibold ${gold}`}>
              <Activity size={17} className="animate-pulse" /> Ecosystem Highlights
            </h3>
            <div className={`${card} hover:-translate-y-0.5`}>
              <div className="flex items-center gap-2">
                <LockKeyhole size={17} className={gold} /> Sovereign Vault
              </div>
              <div className="overflow-hidden my-3 h-2 bg-white/10 rounded-full">
                <div className="h-full w-[32%] bg-gradient-to-r from-[#FFE08A] via-[#FFF3B3] to-[#B8860B] rounded-full animate-[shimmerBar_2.5s_infinite]" />
              </div>
              <div className="flex flex-wrap justify-between gap-2 text-xs">
                <span className={gold}>32% Completed</span>
                <span className="text-gray-400">Locked: 180 Days</span>
              </div>
            </div>
            <div className={`${card} hover:-translate-y-0.5`}>
              <div className="flex flex-wrap justify-between gap-2 text-sm">
                <span>AETHX Token Price</span>
                <span>
                  $0.33 <span className="text-green-400">(+5.4%)</span>
                </span>
              </div>
              <div className="mt-3 pt-3 text-xs border-t border-[#E9C778]/20 space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="text-gray-400">↗ Staked 5,000 AETHX</span>
                  <span className={gold}>5,000 AETHX</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-400">↗ Earned</span>
                  <span className={gold}>24.18 AETHX</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ==================================================
   MAIN COMPONENT
================================================== */

export default function Staking() {
  const [selectedId, setSelectedId] = useState("growth");
  const [amount, setAmount] = useState("1000");
  const [method, setMethod] = useState("simple");
  const [showNotice, setShowNotice] = useState(false);

  const selectedPlan =
    PLANS.find((plan) => plan.id === selectedId) || PLANS[0];

  const principal = Math.max(0, Number(amount) || 0);

  const result = useMemo(() => {
    const rate = selectedPlan.daily / 100;
    const days = selectedPlan.days;

    const simple = principal * rate * days;
    const compound = principal * (Math.pow(1 + rate, days) - 1);

    const reward = method === "compound" ? compound : simple;
    const roi = principal > 0 ? (reward / principal) * 100 : 0;

    return {
      reward,
      total: principal + reward,
      roi,
      gaugeWidth: Math.min(100, Math.max(0, roi / 3.5)),
    };
  }, [principal, selectedPlan, method]);

  useEffect(() => {
    if (!showNotice) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setShowNotice(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showNotice]);

  return (
    <section
      id="staking"
      className="overflow-hidden relative px-4 py-10 w-full font-sans text-white bg-[linear-gradient(135deg,#050812_0%,#0C1525_50%,#122236_100%)] isolate sm:px-6 lg:px-10"
    >
      {/* Ambient Floating Background Orbs */}
      <div
        aria-hidden="true"
        style={{ animation: "floatSlow 9s ease-in-out infinite" }}
        className="absolute h-96 w-96 bg-[#F5C542]/[0.06] rounded-full blur-[110px] pointer-events-none -top-24 -left-24 -z-10"
      />
      <div
        aria-hidden="true"
        style={{ animation: "floatSlow 11s ease-in-out 3s infinite reverse" }}
        className="absolute top-1/2 h-[420px] w-[420px] bg-[#1C3B5E]/30 rounded-full blur-[120px] pointer-events-none -right-28 -z-10"
      />

      <style>{`
        #staking {
          --coin-size: ${COIN_SETTINGS.mobileSize}px;
        }

        @media (min-width: 640px) {
          #staking {
            --coin-size: ${COIN_SETTINGS.tabletSize}px;
          }
        }

        @media (min-width: 1024px) {
          #staking {
            --coin-size: ${COIN_SETTINGS.desktopSize}px;
          }

          #staking .staking-coin-frame {
            translate:
              ${COIN_SETTINGS.desktopOffsetX}px
              ${COIN_SETTINGS.desktopOffsetY}px;
          }
        }

        @keyframes goldFlow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes sparkleTwinkle {
          0%, 100% { transform: scale(0.92) rotate(0deg); opacity: 0.8; }
          50% { transform: scale(1.18) rotate(15deg); opacity: 1; }
        }

        @keyframes auraBreathe {
          0%, 100% { transform: scale(0.95); opacity: 0.65; }
          50% { transform: scale(1.1); opacity: 1; }
        }

        @keyframes orbitClockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes orbitCounter {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes coinLevitate {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(25px, -25px) scale(1.06); }
        }

        @keyframes pulseBorder {
          0%, 100% { opacity: 0.85; transform: scale(1); }
          50% { opacity: 0.25; transform: scale(1.015); }
        }

        @keyframes drawChartLine {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }

        @keyframes fadeInArea {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes shimmerBar {
          0% { filter: brightness(0.95); }
          50% { filter: brightness(1.25); }
          100% { filter: brightness(0.95); }
        }

        @keyframes popCheck {
          0% { transform: scale(0.4) rotate(-20deg); opacity: 0; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }

        @keyframes modalZoomIn {
          from { opacity: 0; transform: scale(0.9) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes shineBeam {
          from { left: -60%; }
          to { left: 130%; }
        }

        #staking .luxury-cta {
          position: relative;
          overflow: hidden;
        }

        #staking .luxury-cta::before {
          content: "";
          position: absolute;
          top: -20%;
          left: -60%;
          width: 35%;
          height: 140%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,0.55),
            transparent
          );
          transform: skewX(-22deg);
        }

        #staking .luxury-cta:hover::before {
          animation: shineBeam 0.75s ease-out forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          #staking *,
          #staking *::before,
          #staking *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div
        className="z-10 relative mx-auto w-full"
        style={{
          maxWidth: SECTION_MAX_WIDTH,
        }}
      >
        {/* TOP SECTION DIVIDER BADGE */}
        <SectionBadge label=" STAKING" />

        {/* =====================================
            HERO SECTION
        ===================================== */}

        <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <Reveal direction="right" className="min-w-0 text-center md:text-left">
            <h2 className="mt-2 text-[clamp(1.85rem,3.6vw,3rem)] font-extrabold leading-[1.12] tracking-tight">
              Stake Smarter.
              <span className={`mt-1 block ${GOLD_TEXT}`}>
                Explore Your Rewards.
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-[520px] text-[13px] leading-6 text-[#AAA398] sm:text-[14px] md:mx-0">
              Choose from four long-term staking vaults. Compare their stated
              APYs and calculate illustrative returns in one place.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4 md:justify-start">
              <a
                href="#staking-vaults"
                className={`luxury-cta group inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 text-[12px] font-bold shadow-[0_6px_18px_rgba(245,197,66,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(245,197,66,0.3)] active:scale-95 ${GOLD_BUTTON}`}
              >
                Explore Vaults
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#staking-calculator"
                className={`luxury-cta group inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 text-[12px] font-bold shadow-[0_6px_18px_rgba(245,197,66,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(245,197,66,0.3)] active:scale-95 ${GOLD_BUTTON}`}
              >
                <Calculator size={15} className="transition-transform group-hover:rotate-12" />
                APY Calculator
              </a>
            </div>
          </Reveal>

          <StakingCoin />
        </div>

        {/* =====================================
            STAKING VAULTS
        ===================================== */}

        <div id="staking-vaults" className="mt-6 scroll-mt-24">
          <Reveal>
            <div className="flex flex-col items-end justify-between gap-2 mb-3 sm:flex-row">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#F5C542]">
                  STAKING OPTIONS
                </p>

                <h3 className="mt-1 text-[23px] font-extrabold sm:text-[25px]">
                  Choose Your <span className={GOLD_TEXT}>Vault</span>
                </h3>
              </div>

              <p className="text-[11px] text-[#AAA398]">
                Click to select a staking vault
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan, idx) => (
              <Reveal key={plan.id} delay={idx * 90}>
                <VaultCard
                  plan={plan}
                  selected={selectedId === plan.id}
                  onClick={() => setSelectedId(plan.id)}
                />
              </Reveal>
            ))}
          </div>
        </div>

        {/* =====================================
            APY CALCULATOR
        ===================================== */}

        <Reveal delay={100}>
          <div
            id="staking-calculator"
            className="overflow-hidden mt-5 p-4 bg-gradient-to-br from-[#152337]/95 via-[#101B2B]/95 to-[#0A111D]/95 rounded-[18px] border-[#F5C542]/30 shadow-[0_18px_45px_rgba(0,0,0,0.55)] transition-colors duration-300 hover:border-[#F5C542]/50 scroll-mt-24 border sm:p-5"
          >
            {/* HEADER */}

            <div className="flex flex-col items-center justify-between gap-2 mb-4 sm:flex-row">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.15em] text-[#F5C542]">
                  <Calculator size={14} />
                  STAKING CALCULATOR
                </div>

                <h3 className="mt-1 text-[21px] font-extrabold sm:text-[23px]">
                  Estimate Your <span className={GOLD_TEXT}>Returns</span>
                </h3>
              </div>

              <div className="inline-flex items-center self-start gap-2 px-3 py-1.5 text-[12px] font-bold text-[#F5C542] bg-[#F5C542]/[0.08] rounded-lg border-[#F5C542]/30 shadow-[0_0_16px_rgba(245,197,66,0.12)] border">
                <TrendingUp size={15} />
                {selectedPlan.apy}% Stated APY
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* LEFT SIDE */}

              <div className="space-y-3">
                {/* AMOUNT */}

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="stake-amount"
                      className="text-[12px] font-semibold text-[#D0C3AB]"
                    >
                      Staking Amount
                    </label>

                    <div className="flex flex-wrap gap-1">
                      {QUICK_AMOUNTS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setAmount(preset)}
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-90 ${
                            amount === preset
                              ? "border-[#F5C542] bg-[#F5C542]/20 text-[#FFF3B3] shadow-[0_0_10px_rgba(245,197,66,0.22)]"
                              : "border-[#F5C542]/15 bg-[#050812]/40 text-[#AAA398] hover:border-[#F5C542]/40 hover:text-white"
                          }`}
                        >
                          {Number(preset).toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 px-3 h-11 bg-[#050812]/60 rounded-lg border-[#F5C542]/25 transition-all duration-300 focus-within:border-[#F5C542] focus-within:shadow-[0_0_15px_rgba(245,197,66,0.18)] border">
                    <Coins size={17} className="text-[#F5C542]" />

                    <input
                      id="stake-amount"
                      type="number"
                      min="0"
                      step="any"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="flex-1 w-full min-w-0 text-[13px] text-white bg-transparent outline-none"
                    />

                    <span className="text-[11px] font-bold text-[#F5C542]">
                      USDT
                    </span>
                  </div>
                </div>

                {/* VAULT SELECT */}

                <div>
                  <label
                    htmlFor="stake-vault"
                    className="block mb-2 text-[12px] font-semibold text-[#D0C3AB]"
                  >
                    Select Vault
                  </label>

                  <div className="relative flex items-center gap-2.5 px-3 h-11 bg-[#050812]/60 rounded-lg border-[#F5C542]/25 transition-all duration-300 focus-within:border-[#F5C542] focus-within:shadow-[0_0_15px_rgba(245,197,66,0.18)] border">
                    <LockKeyhole size={17} className="text-[#F5C542]" />

                    <select
                      id="stake-vault"
                      value={selectedId}
                      onChange={(e) => setSelectedId(e.target.value)}
                      className="flex-1 pr-5 w-full min-w-0 text-[13px] text-white bg-transparent cursor-pointer appearance-none outline-none [&>option]:bg-[#101B2B]"
                    >
                      {PLANS.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name} — {plan.days} Days
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={15}
                      className="text-[#F5C542] pointer-events-none"
                    />
                  </div>
                </div>

                {/* METHOD */}

                <div>
                  <p className="mb-2 text-[12px] font-semibold text-[#D0C3AB]">
                    Calculation Method
                  </p>

                  <div className="relative grid grid-cols-2 p-1 bg-[#050812]/60 rounded-lg border-[#F5C542]/20 border">
                    <div
                      aria-hidden="true"
                      className={`absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-md transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${GOLD_BUTTON} ${
                        method === "compound"
                          ? "translate-x-[calc(100%+4px)]"
                          : "translate-x-0"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setMethod("simple")}
                      className={`relative z-10 min-h-10 rounded-md px-2 text-[12px] font-bold transition-colors ${
                        method === "simple"
                          ? "text-black"
                          : "text-[#AAA398] hover:text-white"
                      }`}
                    >
                      Simple Return
                    </button>

                    <button
                      type="button"
                      onClick={() => setMethod("compound")}
                      className={`relative z-10 min-h-10 rounded-md px-2 text-[12px] font-bold transition-colors ${
                        method === "compound"
                          ? "text-black"
                          : "text-[#AAA398] hover:text-white"
                      }`}
                    >
                      Daily Compound
                    </button>
                  </div>
                </div>

                {/* PLAN DETAILS */}

                <div className="flex flex-wrap gap-2 text-[11px] text-[#C4B89F]">
                  <span className="px-2.5 py-1 bg-[#F5C542]/[0.04] rounded-full border-[#F5C542]/20 transition-colors hover:border-[#F5C542]/50 border">
                    {selectedPlan.days} Days
                  </span>

                  <span className="px-2.5 py-1 bg-[#F5C542]/[0.04] rounded-full border-[#F5C542]/20 transition-colors hover:border-[#F5C542]/50 border">
                    Daily {selectedPlan.daily}%
                  </span>

                  <span className="px-2.5 py-1 bg-[#F5C542]/[0.04] rounded-full border-[#F5C542]/20 transition-colors hover:border-[#F5C542]/50 border">
                    APR {selectedPlan.apr.toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* RIGHT RESULTS */}

              <div className="overflow-hidden relative p-4 bg-gradient-to-br from-[#172A3E] to-[#0A111D] rounded-xl border-[#F5C542]/25 transition-all duration-300 hover:border-[#F5C542]/50 border">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold tracking-[0.13em] text-[#D7BC80]">
                    ESTIMATED REWARDS
                  </span>

                  <TrendingUp size={17} className="text-[#F5C542]" />
                </div>

                <p
                  className={`mt-2 break-words text-[clamp(1.65rem,2.7vw,2.2rem)] font-black leading-tight ${GOLD_TEXT}`}
                >
                  <AnimatedNumber value={result.reward} />
                  <span className="ml-2 text-[13px]">USDT</span>
                </p>

                <p className="mt-1 text-[11px] text-[#AAA398]">
                  Over {selectedPlan.days} days
                </p>

                {/* YIELD METER */}

                <div className="mt-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5 text-[10px] font-semibold tracking-wider text-[#C8B58A]">
                    <span>YIELD INTENSITY</span>

                    <span>
                      <AnimatedNumber value={result.roi} suffix="% ROI" />
                    </span>
                  </div>

                  <div className="overflow-hidden h-1.5 w-full bg-[#050812]/60 rounded-full ring-1 ring-[#F5C542]/20">
                    <div
                      style={{
                        width: `${result.gaugeWidth}%`,
                      }}
                      className="h-full bg-gradient-to-r from-[#B8860B] via-[#F5C542] to-[#FFF3B3] rounded-full shadow-[0_0_12px_rgba(245,197,66,0.75)] transition-all duration-700"
                    />
                  </div>
                </div>

                <div className="my-3 h-px bg-[#F5C542]/20" />

                {/* RESULTS */}

                <div className="text-[12px] space-y-2">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#AAA398]">Principal</span>

                    <strong>
                      <AnimatedNumber value={principal} suffix=" USDT" />
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-[#AAA398]">Period ROI</span>

                    <strong className="text-[#F5C542]">
                      <AnimatedNumber value={result.roi} suffix="%" />
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-[#AAA398]">Selected Vault</span>

                    <strong>{selectedPlan.name}</strong>
                  </div>
                </div>

                {/* TOTAL */}

                <div className="flex flex-wrap items-center justify-between gap-2 mt-3 p-2.5 bg-[#F5C542]/[0.06] rounded-lg border-[#F5C542]/25 border">
                  <span className="text-[12px] text-[#D5C4A3]">
                    Projected Total
                  </span>

                  <strong className="break-words text-[16px] text-[#F5C542]">
                    <AnimatedNumber value={result.total} suffix=" USDT" />
                  </strong>
                </div>
              </div>
            </div>

            {/* FOOTER */}

            <div className="flex flex-col items-center justify-between gap-3 mt-4 pt-4 border-t border-[#F5C542]/15 lg:flex-row">
              <div className="flex items-start gap-2 max-w-[650px]">
                <ShieldCheck
                  size={16}
                  className="mt-0.5 text-[#F5C542] shrink-0"
                />

                <p className="text-[10px] leading-5 text-[#AAA398]">
                  Illustrative calculations use the stated daily rate.
                  Compounding assumes daily reinvestment. Actual rewards depend on
                  verified staking contract rules.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowNotice(true)}
                className={`luxury-cta group inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-2 rounded-lg px-4 text-[12px] font-extrabold shadow-[0_6px_20px_rgba(245,197,66,0.22)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(245,197,66,0.35)] active:scale-95 lg:w-auto ${GOLD_BUTTON}`}
              >
                <Wallet size={16} />
                Connect Wallet to Stake
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </Reveal>

        {/* PORTFOLIO DASHBOARD */}
        <PortfolioDashboard onClaim={() => setShowNotice(true)} />

        {/* DEXNEX FEATURES */}
        <DexnexFeatures />

        {/* RISK NOTE */}
        <Reveal>
          <p className="mx-auto mt-3 max-w-[850px] text-center text-[10px] leading-5 text-[#817B70]">
            Staking involves market, liquidity, lock-up, and smart-contract risks.
            Displayed APYs are supplied figures, not independently verified live
            rates or guaranteed returns.
          </p>
        </Reveal>
      </div>

      {/* WALLET NOTICE */}

      {showNotice && (
        <div
          className="z-[9999] fixed inset-0 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-[fadeInArea_0.2s_ease-out]"
          onClick={() => setShowNotice(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="stake-wallet-title"
            onClick={(e) => e.stopPropagation()}
            style={{
              animation: "modalZoomIn 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards",
            }}
            className="relative p-6 w-full max-w-[380px] text-center bg-[#101B2B] rounded-2xl border-[#F5C542]/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)] border"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setShowNotice(false)}
              className="absolute right-4 top-4 p-1 text-[#AAA398] rounded-lg transition-transform hover:rotate-90 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="flex items-center justify-center mx-auto h-12 w-12 text-[#F5C542] bg-[#152337] rounded-xl border-[#F5C542]/35 shadow-[0_0_20px_rgba(245,197,66,0.2)] border">
              <Wallet size={22} />
            </div>

            <h3
              id="stake-wallet-title"
              className="mt-4 text-[19px] font-bold"
            >
              Wallet Integration Required
            </h3>

            <p className="mt-3 text-[13px] leading-6 text-[#AAA398]">
              Connect your existing wallet provider and verified staking
              contract to enable real staking transactions.
            </p>

            <button
              type="button"
              onClick={() => setShowNotice(false)}
              className={`luxury-cta mt-5 min-h-10 w-full rounded-lg text-[12px] font-bold ${GOLD_BUTTON}`}
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </section>
  );
}