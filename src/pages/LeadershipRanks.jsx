import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Crown,
  Shield,
  Sword,
  Star,
  Gem,
  Sparkles,
  ArrowRight,
  Info,
  TrendingUp,
  Users,
  DollarSign,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Zap,
  Trophy,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHero from '../components/common/PageHero';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import StatCard from '../components/common/StatCard';
import { useAuth } from '../context/AuthContext';

/* ──────────────────────────── Rank Data ──────────────────────────── */
const RANKS = [
  {
    id: 'v1',
    name: 'Pioneer',
    tier: 'V1',
    totalVolume: 25_000,
    strongLeg: 12_500,
    otherLegs: 12_500,
    benefit: '1.5% daily team ROI share',
    color: '#A5A5A5',
    borderColor: 'rgba(165,165,165,0.45)',
    bgGlow: 'rgba(165,165,165,0.08)',
    icon: Shield,
    gradient: 'from-[#2a2a2a]/40 to-[#1a1a1a]/60',
  },
  {
    id: 'v2',
    name: 'Sentinel',
    tier: 'V2',
    totalVolume: 75_000,
    strongLeg: 37_500,
    otherLegs: 37_500,
    benefit: '2% cumulative ROI',
    color: '#60A5FA',
    borderColor: 'rgba(96,165,250,0.45)',
    bgGlow: 'rgba(96,165,250,0.08)',
    icon: Sword,
    gradient: 'from-[#0c1a2e]/50 to-[#0a1420]/60',
  },
  {
    id: 'v3',
    name: 'Sovereign',
    tier: 'V3',
    totalVolume: 150_000,
    strongLeg: 75_000,
    otherLegs: 75_000,
    benefit: '3% cumulative ROI + 10% sell-tax discount',
    color: '#FFE08A',
    borderColor: 'rgba(245,181,27,0.55)',
    bgGlow: 'rgba(245,181,27,0.12)',
    icon: Crown,
    gradient: 'from-[#2a1f08]/50 to-[#1a1408]/60',
  },
  {
    id: 'v4',
    name: 'Vanguard',
    tier: 'V4',
    totalVolume: 300_000,
    strongLeg: 150_000,
    otherLegs: 150_000,
    benefit: '4% cumulative ROI + 25% sell-tax discount',
    color: '#C084FC',
    borderColor: 'rgba(192,132,252,0.5)',
    bgGlow: 'rgba(192,132,252,0.1)',
    icon: Star,
    gradient: 'from-[#1e0a30]/50 to-[#140820]/60',
  },
  {
    id: 'v5',
    name: 'Apex Celestial',
    tier: 'V5',
    totalVolume: 600_000,
    strongLeg: 300_000,
    otherLegs: 300_000,
    benefit: '5% ROI + R5 Quarterly V3 Royalty Pool',
    color: '#38BDF8',
    borderColor: 'rgba(56,189,248,0.55)',
    bgGlow: 'rgba(56,189,248,0.12)',
    icon: Gem,
    gradient: 'from-[#0a1e2e]/50 to-[#081520]/60',
    isApex: true,
  },
];

const KEY_RULES = [
  {
    icon: Trophy,
    title: 'R5 Qualification Rule',
    description:
      'Requires at least one R4 in the Strong Leg and one R4 in the Other Legs.',
    color: '#FFE08A',
  },
  {
    icon: DollarSign,
    title: 'R5 Quarterly Royalty Pool',
    description:
      'Funded directly from 20% of real PancakeSwap V3 trading fees (paid in USDT/BNB every 90 days, with zero token inflation).',
    color: '#38BDF8',
  },
  {
    icon: CheckCircle2,
    title: 'Minimum Personal Deposit',
    description:
      'Every Rank Holder must maintain a personal deposit minimum of $500 USDT.',
    color: '#16C784',
  },
];

/* ──────────────────────────── Helper ──────────────────────────── */
function formatVolume(n) {
  if (n >= 100_000) return `$${(n / 100_000).toFixed(0)},${String(n % 100_000).padStart(2, '0')},000`;
  return `$${n.toLocaleString()}`;
}

/* ──────────────────────────── Rank Card (Mobile) ─────────────── */
function RankCard({ rank, index, expanded, onToggle }) {
  const Icon = rank.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <div
        className={`relative rounded-2xl overflow-hidden border transition-all duration-300 ${
          rank.isApex
            ? 'shadow-[0_0_32px_-8px_rgba(56,189,248,0.4)]'
            : ''
        }`}
        style={{
          borderColor: rank.borderColor,
          background: `linear-gradient(180deg, rgba(20,18,14,0.92) 0%, rgba(12,12,12,0.96) 100%)`,
        }}
      >
        {/* Glow overlay */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${rank.bgGlow}, transparent 70%)`,
          }}
        />

        <button
          type="button"
          onClick={onToggle}
          className="relative z-10 w-full px-4 py-4 flex items-center gap-4 cursor-pointer"
        >
          {/* Rank Badge */}
          <div
            className="w-14 h-14 rounded-xl border flex flex-col items-center justify-center shrink-0"
            style={{
              borderColor: rank.borderColor,
              background: `linear-gradient(135deg, ${rank.bgGlow}, transparent 70%)`,
              boxShadow: `0 0 20px -6px ${rank.bgGlow}`,
            }}
          >
            <span
              className="font-display text-lg font-bold"
              style={{ color: rank.color }}
            >
              {rank.tier}
            </span>
          </div>

          <div className="flex-1 text-left min-w-0">
            <div className="flex items-center gap-2">
              <h3
                className="text-base font-bold truncate"
                style={{ color: rank.color }}
              >
                {rank.name}
              </h3>
              {rank.isApex && (
                <Sparkles className="w-4 h-4 text-[#38BDF8] shrink-0" />
              )}
            </div>
            <p className="text-xs text-[#A5A5A5] mt-0.5 truncate">
              {rank.benefit}
            </p>
          </div>

          <div className="text-right shrink-0">
            <p className="text-sm font-bold text-white font-mono tabular-nums">
              {formatVolume(rank.totalVolume)}
            </p>
            <p className="text-[10px] text-[#A5A5A5]">Total Volume</p>
          </div>

          {expanded ? (
            <ChevronUp className="w-4 h-4 text-[#A5A5A5] shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#A5A5A5] shrink-0" />
          )}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="relative z-10 px-4 pb-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#090909] border border-white/10 p-3">
                  <span className="text-[10px] text-[#A5A5A5] block">Strong Leg</span>
                  <span className="text-sm font-bold font-mono text-white tabular-nums">
                    {formatVolume(rank.strongLeg)}
                  </span>
                </div>
                <div className="rounded-xl bg-[#090909] border border-white/10 p-3">
                  <span className="text-[10px] text-[#A5A5A5] block">Other Legs</span>
                  <span className="text-sm font-bold font-mono text-white tabular-nums">
                    {formatVolume(rank.otherLegs)}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ────────────────────────── Desktop Rank Row ─────────────────── */
function RankRow({ rank, index }) {
  const Icon = rank.icon;
  return (
    <motion.tr
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className={`group relative ${
        rank.isApex ? 'bg-[#0a1e2e]/30' : index % 2 === 0 ? 'bg-[#090909]/40' : 'bg-transparent'
      }`}
    >
      {/* Rank Badge */}
      <td className="py-4 pl-5 pr-3">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl border flex flex-col items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105"
            style={{
              borderColor: rank.borderColor,
              background: `linear-gradient(135deg, ${rank.bgGlow}, transparent 70%)`,
              boxShadow: `0 0 20px -6px ${rank.bgGlow}`,
            }}
          >
            <span
              className="font-display text-base font-bold"
              style={{ color: rank.color }}
            >
              {rank.tier}
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span
                className="font-bold text-sm"
                style={{ color: rank.color }}
              >
                {rank.name}
              </span>
              {rank.isApex && (
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              )}
            </div>
            <span className="text-[10px] text-[#A5A5A5]">{rank.tier}</span>
          </div>
        </div>
      </td>

      {/* Total Volume */}
      <td className="py-4 px-3 text-right">
        <span
          className="font-mono font-bold text-sm tabular-nums"
          style={{ color: rank.color }}
        >
          {formatVolume(rank.totalVolume)}
        </span>
      </td>

      {/* Strong Leg */}
      <td className="py-4 px-3 text-right">
        <span className="font-mono text-sm text-white tabular-nums">
          {formatVolume(rank.strongLeg)}
        </span>
      </td>

      {/* Other Legs */}
      <td className="py-4 px-3 text-right">
        <span className="font-mono text-sm text-white tabular-nums">
          {formatVolume(rank.otherLegs)}
        </span>
      </td>

      {/* ROI / Benefit */}
      <td className="py-4 pl-3 pr-5">
        <span className="text-xs text-[#D4D4D8] leading-relaxed">
          {rank.benefit}
        </span>
      </td>
    </motion.tr>
  );
}

/* ──────────────────────────── Main Page ──────────────────────── */
export default function LeadershipRanks() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [expandedCard, setExpandedCard] = useState(null);

  return (
    <div className="space-y-6">
      {/* Hero */}
      <PageHero
        title="LEADERSHIP RANKS"
        icon={Crown}
        subtitle="Build Leadership. Achieve New Milestones. The leadership system follows a 50:50 balanced-volume requirement across Strong Leg and Other Legs."
        actions={
          <>
            <GoldButton
              size="sm"
              variant="outline"
              onClick={() => navigate('/leaderboard')}
            >
              <Trophy className="w-3.5 h-3.5" />
              Leaderboard
            </GoldButton>
            <GoldButton size="sm" onClick={() => navigate('/my-team')}>
              View My Team
              <ArrowRight className="w-3.5 h-3.5" />
            </GoldButton>
          </>
        }
      />

      {/* KPI Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Your Current Rank"
          value={user.rank}
          subValue="3.0% cumulative ROI"
          icon={Crown}
          highlight
        />
        <StatCard
          label="Team Volume"
          value="$125,750"
          subValue="50:50 Balanced"
          icon={Users}
        />
        <StatCard
          label="Next Rank Target"
          value="$300,000"
          subValue="V4 · Vanguard"
          icon={TrendingUp}
        />
        <StatCard
          label="Min. Personal Deposit"
          value="$500"
          subValue="Requirement Met ✓"
          icon={DollarSign}
        />
      </section>

      {/* Main Content: Rank Table + Progress */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Ranks Table (Desktop) / Cards (Mobile) */}
        <GlassCard className="xl:col-span-8 space-y-5" padding="p-0 sm:p-0">
          {/* Header */}
          <div className="px-5 pt-5 flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FFE08A]/25 to-[#D99000]/10 border border-[#F5B51B]/40 flex items-center justify-center">
                  <Crown className="w-4.5 h-4.5 text-[#F5B51B]" />
                </div>
                <h2 className="text-base font-semibold text-white">
                  Royalty Rewards Tiers
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#A5A5A5]">
                5 Leadership ranks with progressive ROI shares and exclusive benefits
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5B51B]/10 border border-[#F5B51B]/30">
              <Zap className="w-3 h-3 text-[#FFE08A]" />
              <span className="text-[11px] font-semibold text-[#FFE08A]">
                50:50 Volume Rule
              </span>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[11px] text-[#A5A5A5] uppercase tracking-wider">
                  <th className="py-3 pl-5 pr-3 text-left font-medium">Rank</th>
                  <th className="py-3 px-3 text-right font-medium">Total Volume</th>
                  <th className="py-3 px-3 text-right font-medium">Strong Leg</th>
                  <th className="py-3 px-3 text-right font-medium">Other Legs</th>
                  <th className="py-3 pl-3 pr-5 text-left font-medium">ROI Share / Benefit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {RANKS.map((rank, idx) => (
                  <RankRow key={rank.id} rank={rank} index={idx} />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden px-4 pb-4 space-y-3">
            {RANKS.map((rank, idx) => (
              <RankCard
                key={rank.id}
                rank={rank}
                index={idx}
                expanded={expandedCard === rank.id}
                onToggle={() =>
                  setExpandedCard(expandedCard === rank.id ? null : rank.id)
                }
              />
            ))}
          </div>
        </GlassCard>

        {/* Right Column: Progress + Rules */}
        <div className="xl:col-span-4 flex flex-col gap-5">
          {/* Your Rank Progress */}
          <GlassCard className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#F5B51B]" />
                <h2 className="text-base font-semibold text-white">
                  Your Rank Progress
                </h2>
              </div>
              <span className="text-xs font-mono text-[#FFE08A]">50 : 50</span>
            </div>

            {/* Current Rank Badge */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#FFE08A]/30 via-[#F5B51B]/20 to-[#8F5A00]/20 border border-[#F5B51B]/65 flex flex-col items-center justify-center shrink-0 shadow-[0_0_26px_-6px_rgba(245,181,27,0.55)]">
                <span className="font-display text-xl font-bold text-[#FFE08A]">
                  V3
                </span>
                <span className="text-[9px] font-semibold tracking-wider text-[#F5B51B]">
                  SOVEREIGN
                </span>
              </div>
              <div className="space-y-0.5 min-w-0">
                <p className="text-sm font-bold text-white">{user.rank}</p>
                <p className="text-xs text-[#A5A5A5]">
                  3% cumulative ROI + 10% sell-tax discount
                </p>
              </div>
            </div>

            {/* Progress to V4 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#C084FC] font-semibold">
                  Next: V4 – Vanguard
                </span>
                <span className="font-mono text-white tabular-nums">50%</span>
              </div>
              <div className="h-3 rounded-full bg-white/10 overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '50%' }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="h-full bg-gold-gradient rounded-full"
                />
              </div>
              <div className="flex justify-between text-[11px] tabular-nums">
                <span className="text-[#A5A5A5]">$150,000 current</span>
                <span className="text-white font-mono">$300,000 target</span>
              </div>
            </div>

            {/* Leg Split */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
              <div className="rounded-xl bg-[#090909] border border-[#16C784]/30 p-3">
                <span className="text-[10px] text-[#A5A5A5] block">
                  Strong Leg
                </span>
                <span className="text-sm font-bold font-mono text-[#16C784] tabular-nums">
                  $75,000
                </span>
                <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-1/2 bg-[#16C784] rounded-full" />
                </div>
              </div>
              <div className="rounded-xl bg-[#090909] border border-[#60A5FA]/30 p-3">
                <span className="text-[10px] text-[#A5A5A5] block">
                  Other Legs
                </span>
                <span className="text-sm font-bold font-mono text-[#60A5FA] tabular-nums">
                  $75,000
                </span>
                <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-1/2 bg-[#60A5FA] rounded-full" />
                </div>
              </div>
            </div>

            <GoldButton
              size="sm"
              fullWidth
              onClick={() => navigate('/my-team')}
            >
              Inspect Team Tree & Legs
            </GoldButton>
          </GlassCard>

          {/* Key Rules */}
          <GlassCard className="space-y-4">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-[#F5B51B]" />
              <h2 className="text-base font-semibold text-white">
                Key Rules & Benefits
              </h2>
            </div>

            <div className="space-y-3">
              {KEY_RULES.map((rule, idx) => {
                const RuleIcon = rule.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1, duration: 0.4 }}
                    className="rounded-xl bg-[#090909] border border-white/10 p-3.5 hover:border-[#F5B51B]/30 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          borderColor: `${rule.color}44`,
                          background: `${rule.color}15`,
                        }}
                      >
                        <RuleIcon
                          className="w-4 h-4"
                          style={{ color: rule.color }}
                        />
                      </div>
                      <div>
                        <h3
                          className="text-xs font-semibold"
                          style={{ color: rule.color }}
                        >
                          {rule.title}
                        </h3>
                        <p className="mt-1 text-[11px] text-[#A5A5A5] leading-relaxed">
                          {rule.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Visual Rank Progression (Full Width) */}
      <GlassCard className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">
              Rank Progression Journey
            </h2>
            <p className="text-xs text-[#A5A5A5]">
              Your path from Pioneer to Apex Celestial
            </p>
          </div>
          <span className="text-xs text-[#FFE08A] font-mono">V1 → V5</span>
        </div>

        {/* Horizontal progression steps */}
        <div className="flex flex-col sm:flex-row items-stretch gap-3">
          {RANKS.map((rank, idx) => {
            const Icon = rank.icon;
            const isCurrentOrPast = idx <= 2; // V3 is current
            const isCurrent = idx === 2;
            return (
              <motion.div
                key={rank.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                className={`relative flex-1 rounded-xl border p-4 text-center transition-all duration-300 ${
                  isCurrent
                    ? 'border-[#F5B51B] shadow-[0_0_28px_-8px_rgba(245,181,27,0.55)] bg-gradient-to-b from-[#2a1f08]/50 to-[#0D0A04]'
                    : rank.isApex
                    ? 'border-[#38BDF8]/40 bg-[#0a1e2e]/20'
                    : isCurrentOrPast
                    ? 'border-[#16C784]/35 bg-[#090909]'
                    : 'border-white/10 bg-[#090909]'
                }`}
              >
                {isCurrent && (
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-gold-gradient text-[9px] font-bold text-[#0A0804] uppercase tracking-wider">
                    Current
                  </div>
                )}

                <div
                  className="w-10 h-10 mx-auto rounded-lg border flex items-center justify-center mb-2"
                  style={{
                    borderColor: rank.borderColor,
                    background: `${rank.bgGlow}`,
                  }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: rank.color }}
                  />
                </div>
                <p
                  className="font-display text-sm font-bold"
                  style={{ color: rank.color }}
                >
                  {rank.tier}
                </p>
                <p className="text-[10px] text-[#A5A5A5] mt-0.5">{rank.name}</p>
                <p className="text-xs font-mono text-white mt-1.5 tabular-nums">
                  {formatVolume(rank.totalVolume)}
                </p>

                {isCurrentOrPast && !isCurrent && (
                  <CheckCircle2
                    className="absolute top-2 right-2 w-4 h-4 text-[#16C784]"
                  />
                )}

                {/* Connector line (desktop only) */}
                {idx < RANKS.length - 1 && (
                  <div className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-[2px] bg-gradient-to-r from-white/20 to-white/5 z-10" />
                )}
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
