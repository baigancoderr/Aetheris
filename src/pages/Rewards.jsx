import {
  Gift,
  Coins,
  Users,
  Crown,
  RefreshCw,
  ArrowDownToLine,
} from 'lucide-react';
import PageHero from '../components/common/PageHero';
import StatCard from '../components/common/StatCard';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import EarningsChart from '../components/charts/EarningsChart';
import { useDashboard } from '../context/DashboardContext';
import { EPOCH_HALVING_SCHEDULE, REWARDS_CHART_DATA } from '../data/mockData';
import { formatUSDT } from '../utils/formatCurrency';

export default function Rewards() {
  const {
    unclaimedStakingRewards,
    unclaimedReferralRewards,
    unclaimedLeadershipRewards,
    unclaimedHalvingRewards,
    totalAvailableRewardsUSDT,
    claimedTotalUSDT,
    claimRewardBucket,
    compoundStakingRewards,
  } = useDashboard();

  return (
    <div className="space-y-6">
      <PageHero
        title="REWARDS"
        icon={Gift}
        subtitle="Track daily staking yields, referral commissions, leadership royalties, and Daily Level Halving rewards."
      />

      {/* 6 Reward Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <GlassCard className="flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-[#A5A5A5]">Daily Staking Rewards</p>
              <p className="mt-1 text-2xl font-bold font-mono text-white tabular-nums">
                {formatUSDT(unclaimedStakingRewards)}
              </p>
              <p className="mt-1 text-[11px] text-[#A5A5A5]">0% fee · Compound or Claim</p>
            </div>
            <Coins className="w-5 h-5 text-[#F5B51B]" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <GoldButton
              size="sm"
              fullWidth
              disabled={unclaimedStakingRewards <= 0}
              onClick={() => claimRewardBucket('staking')}
            >
              Claim
            </GoldButton>
            <GoldButton
              size="sm"
              variant="outline"
              fullWidth
              disabled={unclaimedStakingRewards <= 0}
              onClick={compoundStakingRewards}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Compound
            </GoldButton>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-[#A5A5A5]">Referral Commission</p>
              <p className="mt-1 text-2xl font-bold font-mono text-white tabular-nums">
                {formatUSDT(unclaimedReferralRewards)}
              </p>
              <p className="mt-1 text-[11px] text-[#A5A5A5]">2% fee · 70/30 Turbo Split</p>
            </div>
            <Users className="w-5 h-5 text-[#1677FF]" />
          </div>
          <GoldButton
            size="sm"
            fullWidth
            disabled={unclaimedReferralRewards <= 0}
            onClick={() => claimRewardBucket('referral')}
          >
            Claim Referral (2% Fee)
          </GoldButton>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-[#A5A5A5]">Leadership Rank Rewards</p>
              <p className="mt-1 text-2xl font-bold font-mono text-white tabular-nums">
                {formatUSDT(unclaimedLeadershipRewards)}
              </p>
              <p className="mt-1 text-[11px] text-[#A5A5A5]">5% fee · 70/30 Turbo Split</p>
            </div>
            <Crown className="w-5 h-5 text-[#F5B51B]" />
          </div>
          <GoldButton
            size="sm"
            fullWidth
            disabled={unclaimedLeadershipRewards <= 0}
            onClick={() => claimRewardBucket('leadership')}
          >
            Claim Rank Reward (5% Fee)
          </GoldButton>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-[#A5A5A5]">Daily Level Halving Rewards</p>
              <p className="mt-1 text-2xl font-bold font-mono text-[#FFE08A] tabular-nums">
                {formatUSDT(unclaimedHalvingRewards)}
              </p>
              <p className="mt-1 text-[11px] text-[#A5A5A5]">Epoch 1 · 1,750 $AETHX/day pool</p>
            </div>
            <Gift className="w-5 h-5 text-[#A855F7]" />
          </div>
          <GoldButton
            size="sm"
            variant="outline"
            fullWidth
            disabled={unclaimedHalvingRewards <= 0}
            onClick={() => claimRewardBucket('halving')}
          >
            Claim Halving Share
          </GoldButton>
        </GlassCard>

        <StatCard
          label="Total Available Rewards"
          value={formatUSDT(totalAvailableRewardsUSDT)}
          subValue="Across all 4 reward buckets"
          icon={Gift}
          highlight
        />
        <StatCard
          label="Cumulative Claimed Rewards"
          value={formatUSDT(claimedTotalUSDT)}
          subValue="Demo Lifetime Total"
          delta="+12.5%"
          icon={ArrowDownToLine}
        />
      </section>

      {/* Rewards Overview Chart + Daily Level Halving Pool */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <GlassCard className="xl:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Rewards Growth Overview (Demo)</h2>
              <p className="text-xs text-[#A5A5A5]">
                Staking ROI, referral commission, and leadership royalty accumulation
              </p>
            </div>
            <span className="text-xs text-[#FFE08A]">Last 30 Days</span>
          </div>
          <EarningsChart data={REWARDS_CHART_DATA} height={250} />
        </GlassCard>

        <GlassCard className="xl:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Daily Level Halving Pool</h2>
              <p className="text-xs text-[#A5A5A5]">6% Fixed Allocation = 1,260,000 $AETHX</p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#FFE08A]">Epoch 1</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs tabular-nums">
            <div className="rounded-xl bg-[#090909] border border-[#F5B51B]/30 p-3">
              <span className="text-[#A5A5A5] block">Daily Emission</span>
              <span className="text-lg font-bold font-mono text-[#FFE08A]">1,750 AETHX</span>
            </div>
            <div className="rounded-xl bg-[#090909] border border-white/10 p-3">
              <span className="text-[#A5A5A5] block">Days Remaining (Epoch 1)</span>
              <span className="text-lg font-bold font-mono text-white">72 Days</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs tabular-nums">
              <span className="text-[#A5A5A5]">Epoch 1 Progress (108 / 180 Days)</span>
              <span className="font-mono text-white">60%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[60%] bg-gold-gradient rounded-full" />
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            {EPOCH_HALVING_SCHEDULE.map((ep) => (
              <div
                key={ep.epoch}
                className={`flex items-center justify-between px-3 py-2 rounded-lg tabular-nums ${
                  ep.epoch === 1
                    ? 'bg-[#F5B51B]/12 border border-[#F5B51B]/45 text-[#FFE08A] font-semibold'
                    : 'bg-[#090909] text-[#A5A5A5]'
                }`}
              >
                <span>
                  Epoch {ep.epoch} ({ep.days})
                </span>
                <span className="font-mono">{ep.dailyEmission} AETHX/day</span>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[#A5A5A5] leading-relaxed">
            Distribution Formula:{' '}
            <span className="font-mono text-white">
              (User Active Downline Volume ÷ Qualified Network Volume) × Daily Epoch Emission
            </span>
          </p>
        </GlassCard>
      </section>
    </div>
  );
}
