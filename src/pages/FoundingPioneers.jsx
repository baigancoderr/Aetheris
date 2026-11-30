import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Sparkles,
  Users,
  DollarSign,
  Coins,
  TrendingUp,
  Unlock,
  Percent,
  ShieldCheck,
  Flame,
  ArrowRight,
  CheckCircle2,
  Calendar,
  BadgeCheck,
} from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import StatCard from '../components/common/StatCard';

const PARTICIPATION_DETAILS = [
  {
    label: 'Maximum Participants',
    value: '250',
    sub: 'Hard-capped foundational cohort',
    accent: '#FFE08A',
  },
  {
    label: 'Contribution per Participant',
    value: '$250 USDT',
    sub: 'One-time Pioneer entry contribution',
    accent: '#16C784',
  },
  {
    label: 'Total Proposed Collection',
    value: '$62,500 USDT',
    sub: '250 × $250 USDT foundational pool',
    accent: '#38BDF8',
  },
];

const EXCLUSIVE_BENEFITS = [
  {
    id: 'referral-unlock',
    icon: Unlock,
    badge: 'Day 1 Access',
    title: 'Instant L1 & L2 Referral Unlock',
    description:
      'Normally L2 requires a $325 self-stake. Founding Pioneers unlock L1 + L2 commissions (13% combined daily ROI share) from Day 1.',
    highlight: '13% Combined Daily ROI Share',
    color: '#FFE08A',
  },
  {
    id: 'royalty-pool',
    icon: Coins,
    badge: 'Real Yield',
    title: '5% Pioneer Royalty Pool',
    description:
      '5% of all PancakeSwap V3 trading fees are distributed monthly in USDT/BNB exclusively among the 250 Pioneers, as long as they maintain an active stake.',
    highlight: 'Monthly USDT / BNB Payouts',
    color: '#38BDF8',
  },
  {
    id: 'sell-tax-discount',
    icon: Percent,
    badge: '7.425% Core Tax',
    title: '25% Discount on Sell Tax on Vault Rewards',
    description:
      'Pioneers pay only 50% sell tax when claiming and selling matured staking rewards, while still contributing to the 30% Activation Wallet on referral earnings.',
    highlight: 'Reduced Vault Exit Tax',
    color: '#16C784',
  },
  {
    id: 'pioneer-badge',
    icon: BadgeCheck,
    badge: 'SBT / NFT',
    title: 'Pioneer Badge (SBT / NFT)',
    description:
      'An on-chain badge grants a permanent share of real protocol trading fees, without token inflation.',
    highlight: 'Zero Token Inflation',
    color: '#C084FC',
  },
];

export default function FoundingPioneers() {
  const navigate = useNavigate();
  const [claimedSlots, setClaimedSlots] = useState(184);
  const [hasClaimedDemo, setHasClaimedDemo] = useState(false);
  const [simDay, setSimDay] = useState(300);

  const maxSlots = 250;
  const fillPercent = Math.round((claimedSlots / maxSlots) * 100);

  // Daily Growth (600 Days): $125 stake (500 $AETHX) compounds at 0.2682%/day up to $625.00 (5.00x)
  const projectedValue = useMemo(() => {
    const principal = 125;
    const rate = 0.002682;
    const compounded = principal * Math.pow(1 + rate, simDay);
    return Math.min(compounded, 625);
  }, [simDay]);

  const projectedMultiplier = (projectedValue / 125).toFixed(2);

  const handleReserveSlot = () => {
    if (hasClaimedDemo) {
      toast('You already reserved Pioneer Slot #' + claimedSlots + ' (Demo)', {
        icon: '🏅',
      });
      return;
    }
    setClaimedSlots((prev) => Math.min(prev + 1, maxSlots));
    setHasClaimedDemo(true);
    toast.success(`Founding Pioneer Slot #${claimedSlots + 1} reserved (Demo)!`);
  };

  return (
    <div className="space-y-6">
      {/* Hero */}
      <PageHero
        title="250 FOUNDING PIONEERS"
        icon={Award}
        subtitle="Be Part of the Foundational Ecosystem. AETHERIS DEFI introduces an exclusive 250-member participation structure with Day-1 L1 & L2 unlock, 5% V3 fee real yield, and an on-chain SBT/NFT badge."
        actions={
          <>
            <GoldButton size="sm" onClick={handleReserveSlot}>
              <Sparkles className="w-3.5 h-3.5" />
              {hasClaimedDemo ? `Slot #${claimedSlots} Reserved` : 'Reserve Pioneer Slot'}
            </GoldButton>
            <GoldButton size="sm" variant="outline" onClick={() => navigate('/staking')}>
              Go to Staking
              <ArrowRight className="w-3.5 h-3.5" />
            </GoldButton>
          </>
        }
      />

      {/* Top 4 KPI Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Maximum Participants"
          value="250"
          subValue={`${maxSlots - claimedSlots} Slots Remaining`}
          icon={Users}
          highlight
        />
        <StatCard
          label="Contribution per Participant"
          value="$250 USDT"
          subValue="Includes $125 Stake (500 $AETHX)"
          icon={DollarSign}
        />
        <StatCard
          label="Total Proposed Collection"
          value="$62,500"
          subValue="USDT Foundational Pool"
          icon={Coins}
        />
        <StatCard
          label="Pioneer Royalty Pool"
          value="5% Fees"
          subValue="PancakeSwap V3 · Monthly USDT/BNB"
          icon={TrendingUp}
        />
      </section>

      {/* Participation Structure + 600-Day Daily Growth Simulator */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left: Participation Structure & Cohort Progress */}
        <GlassCard className="xl:col-span-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FFE08A]/25 to-[#D99000]/10 border border-[#F5B51B]/45 flex items-center justify-center">
                  <ShieldCheck className="w-4.5 h-4.5 text-[#F5B51B]" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Participation Structure
                  </h2>
                  <p className="text-xs text-[#A5A5A5]">
                    Initial foundational cohort allocation
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F5B51B]/15 border border-[#F5B51B]/40 text-[#FFE08A] font-mono tabular-nums">
                {claimedSlots} / {maxSlots} Filled
              </span>
            </div>

            {/* Cohort Progress Bar */}
            <div className="space-y-2 rounded-xl bg-[#090909] border border-white/10 p-4">
              <div className="flex items-center justify-between text-xs tabular-nums">
                <span className="text-[#A5A5A5]">Founding Cohort Capacity</span>
                <span className="font-mono font-semibold text-[#FFE08A]">
                  {fillPercent}% Claimed
                </span>
              </div>
              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${fillPercent}%` }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="h-full bg-gold-gradient rounded-full"
                />
              </div>
              <p className="text-[11px] text-[#A5A5A5] tabular-nums">
                Collected so far:{' '}
                <strong className="text-white font-mono">
                  ${(claimedSlots * 250).toLocaleString()} USDT
                </strong>{' '}
                of $62,500 USDT target
              </p>
            </div>

            {/* Participation Detail Table */}
            <div className="rounded-xl border border-white/10 overflow-hidden divide-y divide-white/10">
              {PARTICIPATION_DETAILS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 px-4 py-3.5 bg-[#090909]/80 hover:bg-[#12100C] transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="text-[11px] text-[#A5A5A5]">{item.sub}</p>
                  </div>
                  <span
                    className="font-mono text-base font-bold tabular-nums shrink-0"
                    style={{ color: item.accent }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs">
            <span className="text-[#A5A5A5]">
              {hasClaimedDemo
                ? 'Your demo Pioneer SBT badge is active.'
                : 'Limited to the first 250 wallets only.'}
            </span>
            <GoldButton size="sm" onClick={handleReserveSlot}>
              {hasClaimedDemo ? 'Reserved ✓' : 'Join Cohort'}
            </GoldButton>
          </div>
        </GlassCard>

        {/* Right: Daily Growth (600 Days) Interactive Calculator */}
        <GlassCard className="xl:col-span-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#16C784]/25 to-[#16C784]/5 border border-[#16C784]/40 flex items-center justify-center">
                  <Flame className="w-4.5 h-4.5 text-[#16C784]" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Daily Growth (600 Days)
                  </h2>
                  <p className="text-xs text-[#A5A5A5]">
                    Automated compounding up to 5.00x dollar cap
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#16C784]/15 border border-[#16C784]/40 text-[#5BF0B5] font-mono">
                0.2682% / day
              </span>
            </div>

            <p className="text-xs text-[#D4D4D8] leading-relaxed rounded-xl bg-[#090909] border border-white/10 p-3.5">
              Your <strong className="text-white">$125 stake (500 $AETHX)</strong> compounds at{' '}
              <strong className="text-[#FFE08A]">0.2682% per day</strong> for{' '}
              <strong className="text-white">600 days</strong> until it hits a fixed{' '}
              <strong className="text-[#16C784]">$625.00 (5.00x)</strong> dollar cap, principal
              included.
            </p>

            {/* Interactive Day Slider */}
            <div className="rounded-xl bg-[#090909] border border-[#F5B51B]/25 p-4 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#A5A5A5]">
                  <Calendar className="w-3.5 h-3.5 text-[#F5B51B]" />
                  Compounding Day Preview
                </span>
                <span className="font-mono font-bold text-[#FFE08A] tabular-nums">
                  Day {simDay} / 600
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={600}
                value={simDay}
                onChange={(e) => setSimDay(Number(e.target.value))}
                aria-label="Simulate compounding day"
                className="w-full accent-[#F5B51B] cursor-pointer"
              />

              <div className="grid grid-cols-3 gap-3 text-center tabular-nums">
                <div className="rounded-lg bg-[#12100C] border border-white/10 p-2.5">
                  <span className="text-[10px] text-[#A5A5A5] block">Initial Stake</span>
                  <span className="text-sm font-bold font-mono text-white">$125.00</span>
                </div>
                <div className="rounded-lg bg-[#12100C] border border-[#F5B51B]/35 p-2.5">
                  <span className="text-[10px] text-[#A5A5A5] block">Projected Value</span>
                  <span className="text-sm font-bold font-mono text-[#FFE08A]">
                    ${projectedValue.toFixed(2)}
                  </span>
                </div>
                <div className="rounded-lg bg-[#12100C] border border-[#16C784]/35 p-2.5">
                  <span className="text-[10px] text-[#A5A5A5] block">Multiplier</span>
                  <span className="text-sm font-bold font-mono text-[#16C784]">
                    {projectedMultiplier}x / 5.00x
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#A5A5A5] pt-2 border-t border-white/10 tabular-nums">
            <span>Token Backing: 500 $AETHX</span>
            <span className="font-mono text-[#16C784]">Max Cap: $625.00 (Principal Included)</span>
          </div>
        </GlassCard>
      </section>

      {/* Exclusive Benefits for the 250 Core Founding Pioneers */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-white">
              Exclusive Benefits for the 250 Core Founding Pioneers
            </h2>
            <p className="text-xs text-[#A5A5A5]">
              Permanent protocol privileges engineered for zero token inflation
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXCLUSIVE_BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.35 }}
              >
                <GlassCard hoverable className="h-full flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                          style={{
                            borderColor: `${benefit.color}55`,
                            background: `${benefit.color}18`,
                          }}
                        >
                          <Icon className="w-5 h-5" style={{ color: benefit.color }} />
                        </div>
                        <h3 className="text-sm font-bold text-white">{benefit.title}</h3>
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-full text-[10px] font-semibold border shrink-0"
                        style={{
                          color: benefit.color,
                          borderColor: `${benefit.color}44`,
                          background: `${benefit.color}12`,
                        }}
                      >
                        {benefit.badge}
                      </span>
                    </div>

                    <p className="text-xs text-[#A5A5A5] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: benefit.color }}>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {benefit.highlight}
                    </span>
                    <span className="text-[11px] text-[#737373]">Core Pioneer Perk</span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Pioneer SBT / NFT Badge Showcase */}
      <GlassCard className="relative overflow-hidden border-[#F5B51B]/50">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FFE08A]/35 via-[#F5B51B]/20 to-[#8F5A00]/25 border border-[#F5B51B] flex flex-col items-center justify-center shrink-0 shadow-[0_0_30px_-6px_rgba(245,181,27,0.65)]">
              <Award className="w-8 h-8 text-[#FFE08A]" />
              <span className="font-mono text-[10px] font-bold text-[#FFE08A] mt-1">
                #{hasClaimedDemo ? claimedSlots : '185'} / 250
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-gold-gradient">
                  AETHERIS FOUNDING PIONEER SBT
                </h3>
              </div>
              <p className="text-xs text-[#D4D4D8] max-w-xl leading-relaxed">
                Non-transferable Soulbound on-chain credential verifying your status among the
                250 Core Founding Pioneers, granting lifetime eligibility for the 5% PancakeSwap V3
                fee pool while staked.
              </p>
            </div>
          </div>

          <GoldButton size="md" onClick={handleReserveSlot}>
            <Sparkles className="w-4 h-4" />
            {hasClaimedDemo ? 'Pioneer Badge Active' : 'Claim Pioneer SBT (Demo)'}
          </GoldButton>
        </div>
      </GlassCard>
    </div>
  );
}
