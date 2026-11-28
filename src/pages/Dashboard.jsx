import { useNavigate } from 'react-router-dom';
import {
  Coins,
  Shield,
  Layers,
  Wallet,
  Crown,
  ArrowRight,
  Gift,
  Users,
  Calendar,
  Flame,
  Gem,
  Bell,
} from 'lucide-react';
import PageHero from '../components/common/PageHero';
import StatCard from '../components/common/StatCard';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import PriceChart from '../components/charts/PriceChart';
import { useDashboard } from '../context/DashboardContext';
import { useAuth } from '../context/AuthContext';
import { PROTOCOL_METRICS, PROTOCOL_UPDATES } from '../data/mockData';
import { STAKING_PLANS } from '../data/stakingPlans';
import { formatToken, formatUSDT } from '../utils/formatCurrency';

const PLAN_ICONS = [Calendar, Flame, Gem, Crown];

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    totalStakedUSDT,
    totalAvailableRewardsUSDT,
    unclaimedReferralRewards,
    availableUsdtBalance,
    platformStakingVolume,
    halvingInfo,
  } = useDashboard();

  const totalPortfolioUSDT = +(
    totalStakedUSDT +
    totalAvailableRewardsUSDT +
    availableUsdtBalance
  ).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Cinematic Hero Section */}
      <PageHero
        showLogo
        title="THE FUTURE OF DECENTRALIZED FINANCE"
        subtitle="Fixed 21,000,000 $AETHX BEP-20 supply, PancakeSwap V3 ascending liquidity floor architecture, automated 70/15/10/5 deposit routing, and 5-level yield governance on BNB Smart Chain."
        actions={
          <>
            <GoldButton size="md" onClick={() => navigate('/staking')}>
              Stake Now
              <ArrowRight className="w-4 h-4" />
            </GoldButton>
            <GoldButton variant="outline" size="md" onClick={() => navigate('/rewards')}>
              Claim Rewards
            </GoldButton>
          </>
        }
      />

      {/* 5 Primary KPI Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatCard
          label="Total Supply"
          value={formatToken(PROTOCOL_METRICS.totalFixedSupply, 0, '')}
          subValue="$AETHX · Fixed (Zero Mint)"
          icon={Layers}
        />
        <StatCard
          label="Initial Floor Design"
          value={`$${PROTOCOL_METRICS.floorPriceDesign.toFixed(4)}`}
          subValue="USDT · V3 Liquidity Floor"
          icon={Shield}
          onClick={() => navigate('/liquidity')}
        />
        <StatCard
          label="Total Staking Volume"
          value={formatUSDT(platformStakingVolume, 0)}
          subValue={`Demo · Tier ${halvingInfo.multiplierPercent}%`}
          delta="+14.2%"
          icon={Coins}
          onClick={() => navigate('/staking')}
        />
        <StatCard
          label="Total Deposited"
          value={formatUSDT(PROTOCOL_METRICS.totalDeposited, 0)}
          subValue="USDT · Cumulative Demo"
          delta="+8.6%"
          icon={Wallet}
        />
        <StatCard
          label="Current Leadership Rank"
          value={user.rank}
          subValue="50:50 Balanced Qualified"
          icon={Crown}
          highlight
          onClick={() => navigate('/my-team')}
        />
      </section>

      {/* Price Chart + Portfolio Breakdown */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-7">
          <PriceChart />
        </div>

        <div className="xl:col-span-5">
          <GlassCard className="h-full flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#A5A5A5]">Your Portfolio · Demo Account</p>
                <p className="mt-1.5 text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  {formatUSDT(totalPortfolioUSDT)}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#16C784] tabular-nums">
                  +12.5% projected 30d demo yield
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFE08A]/25 to-[#D99000]/10 border border-[#F5B51B]/50 flex items-center justify-center text-[#F5B51B] shrink-0">
                <Wallet className="w-6 h-6" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#0A0A0A] border border-[#F5B51B]/25 p-3.5">
                <div className="flex items-center gap-2 text-xs text-[#A5A5A5]">
                  <Coins className="w-3.5 h-3.5 text-[#F5B51B]" />
                  <span>Staked</span>
                </div>
                <p className="mt-1.5 text-base font-bold text-white tabular-nums">
                  {formatUSDT(totalStakedUSDT)}
                </p>
              </div>

              <div className="rounded-xl bg-[#0A0A0A] border border-[#F5B51B]/25 p-3.5">
                <div className="flex items-center gap-2 text-xs text-[#A5A5A5]">
                  <Gift className="w-3.5 h-3.5 text-[#F5B51B]" />
                  <span>Unclaimed Rewards</span>
                </div>
                <p className="mt-1.5 text-base font-bold text-[#FFE08A] tabular-nums">
                  {formatUSDT(totalAvailableRewardsUSDT)}
                </p>
              </div>

              <div className="rounded-xl bg-[#0A0A0A] border border-[#F5B51B]/25 p-3.5">
                <div className="flex items-center gap-2 text-xs text-[#A5A5A5]">
                  <Users className="w-3.5 h-3.5 text-[#1677FF]" />
                  <span>Referral Income</span>
                </div>
                <p className="mt-1.5 text-base font-bold text-white tabular-nums">
                  {formatUSDT(unclaimedReferralRewards)}
                </p>
              </div>

              <div className="rounded-xl bg-[#0A0A0A] border border-[#F5B51B]/25 p-3.5">
                <div className="flex items-center gap-2 text-xs text-[#A5A5A5]">
                  <Wallet className="w-3.5 h-3.5 text-[#16C784]" />
                  <span>Available USDT</span>
                </div>
                <p className="mt-1.5 text-base font-bold text-white tabular-nums">
                  {formatUSDT(availableUsdtBalance)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <GoldButton size="sm" onClick={() => navigate('/staking')}>
                Deposit & Stake
              </GoldButton>
              <GoldButton size="sm" variant="outline" onClick={() => navigate('/rewards')}>
                Manage Withdrawals
              </GoldButton>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Staking Plans Preview + Leadership Rank Progress */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-8">
          <GlassCard className="h-full space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">Staking Plans Preview</h2>
                <p className="text-xs text-[#A5A5A5]">
                  Min $10 USDT · Base entry rates before $500K volume halving multiplier
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/staking')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5B51B] hover:text-[#FFE08A] cursor-pointer whitespace-nowrap"
              >
                View All
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {STAKING_PLANS.map((plan, idx) => {
                const Icon = PLAN_ICONS[idx] || Coins;
                return (
                  <div
                    key={plan.id}
                    className={`relative rounded-xl p-4 bg-[#090909] border flex flex-col justify-between gap-4 transition-colors ${
                      plan.popular
                        ? 'border-[#F5B51B]/75 shadow-[0_0_24px_-10px_rgba(245,181,27,0.45)]'
                        : 'border-[#F5B51B]/25 hover:border-[#F5B51B]/55'
                    }`}
                  >
                    <div className="space-y-2.5 text-center">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#A5A5A5]">{plan.name}</span>
                        {plan.popular && (
                          <span className="font-semibold text-[#FFE08A]">Popular</span>
                        )}
                      </div>
                      <div className="w-10 h-10 mx-auto rounded-xl bg-[#F5B51B]/12 border border-[#F5B51B]/35 flex items-center justify-center text-[#F5B51B]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-lg font-bold text-white tabular-nums">
                          {plan.durationDays} Days
                        </p>
                        <p className="text-xs text-[#A5A5A5] tabular-nums">
                          {plan.dailyRate.toFixed(3)}% / day
                        </p>
                      </div>
                      <div className="pt-1 space-y-0.5 text-xs tabular-nums">
                        <p className="text-[#FFE08A] font-semibold">
                          {plan.simpleROI.toFixed(2)}% Simple ROI
                        </p>
                        <p className="text-[#16C784]">
                          {plan.compoundedROI.toFixed(2)}% Compounded
                        </p>
                      </div>
                    </div>

                    <GoldButton
                      size="sm"
                      fullWidth
                      onClick={() => navigate(`/staking?plan=${plan.id}`)}
                    >
                      Stake Now
                    </GoldButton>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        <div className="xl:col-span-4">
          <GlassCard className="h-full flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-base font-semibold text-white">
                <Crown className="w-4 h-4 text-[#F5B51B]" />
                <span>Leadership Rank</span>
              </div>
              <button
                type="button"
                onClick={() => navigate('/leaderboard')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5B51B] hover:text-[#FFE08A] cursor-pointer"
              >
                Leaderboard
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FFE08A]/30 via-[#F5B51B]/20 to-[#8F5A00]/20 border border-[#F5B51B]/65 flex flex-col items-center justify-center shrink-0 shadow-[0_0_26px_-6px_rgba(245,181,27,0.55)]">
                <span className="font-display text-2xl font-bold text-[#FFE08A]">R3</span>
                <span className="text-[10px] font-semibold tracking-wider text-[#F5B51B]">
                  GOLD
                </span>
              </div>
              <div className="space-y-1 min-w-0">
                <p className="text-lg font-bold text-white">{user.rank}</p>
                <p className="text-xs text-[#A5A5A5]">
                  3.0% cumulative daily team ROI share
                </p>
                <p className="text-xs text-[#FFE08A] font-medium tabular-nums">
                  Qualifying Volume: $50,000 USDT
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#A5A5A5]">Next Rank: R4 – Platinum</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  $50,000 / $100,000
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-1/2 bg-gold-gradient rounded-full" />
              </div>
              <p className="text-[11px] text-[#A5A5A5]">
                50:50 Balanced Volume Rule: Strong Leg max $50,000 · Other Legs min $50,000
              </p>
            </div>

            <GoldButton variant="outline" size="sm" fullWidth onClick={() => navigate('/my-team')}>
              Inspect Team Tree & Legs
            </GoldButton>
          </GlassCard>
        </div>
      </section>

      {/* Latest Protocol Updates */}
      <GlassCard>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#F5B51B]" />
            <h2 className="text-base font-semibold text-white">Latest Protocol Architecture Updates</h2>
          </div>
          <span className="text-xs text-[#A5A5A5]">Specification v2.0</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROTOCOL_UPDATES.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-[#0A0A0A] border border-white/10 hover:border-[#F5B51B]/45 p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div>
                <p className="text-[11px] font-medium text-[#F5B51B]">{item.date}</p>
                <h3 className="mt-1 text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs text-[#A5A5A5] leading-relaxed">{item.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate(item.route)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFE08A] hover:text-[#F5B51B] self-start cursor-pointer"
              >
                Explore Details
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
