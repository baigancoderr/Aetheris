import { useEffect, useState } from 'react';
import {
  Gift,
  Coins,
  Users,
  Crown,
  Clock,
  RefreshCw,
  ArrowDownToLine,
  Send,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import StatCard from '../components/common/StatCard';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import EarningsChart from '../components/charts/EarningsChart';
import { useDashboard } from '../context/DashboardContext';
import useWallet from '../hooks/useWallet';
import { EPOCH_HALVING_SCHEDULE, REWARDS_CHART_DATA } from '../data/mockData';
import { STAKING_PLANS } from '../data/stakingPlans';
import { formatUSDT } from '../utils/formatCurrency';
import { formatCountdown } from '../utils/formatDate';

export default function Rewards() {
  const { walletAddress } = useWallet();
  const {
    unclaimedStakingRewards,
    unclaimedReferralRewards,
    unclaimedLeadershipRewards,
    unclaimedHalvingRewards,
    totalAvailableRewardsUSDT,
    claimedTotalUSDT,
    turboWithdrawableUSDT,
    activationWalletUSDT,
    withdrawals,
    claimRewardBucket,
    compoundStakingRewards,
    createWithdrawal,
    cancelCoolingWithdrawal,
    addDemoStake,
  } = useDashboard();

  const [withdrawAmount, setWithdrawAmount] = useState('200');
  const [downlineAddress, setDownlineAddress] = useState('');
  const [downlineAmount, setDownlineAmount] = useState('100');
  const [downlinePlanId, setDownlinePlanId] = useState(STAKING_PLANS[1].id);
  const [nowTick, setNowTick] = useState(Date.now());

  // Tick every second for active 24-hour cooling timers
  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const numericWithdraw = Number(withdrawAmount) || 0;
  const triggersCooling = numericWithdraw >= 500;

  const handleWithdrawSubmit = (e) => {
    e.preventDefault();
    if (numericWithdraw <= 0) {
      toast.error('Enter a withdrawal amount greater than $0.');
      return;
    }
    const ok = createWithdrawal({ amountUSDT: numericWithdraw });
    if (ok) setWithdrawAmount('');
  };

  const handleDownlineActivation = (e) => {
    e.preventDefault();
    const cleaned = downlineAddress.trim();
    if (!cleaned || cleaned.length < 8) {
      toast.error('Enter a valid downline member wallet address.');
      return;
    }
    // Enforce downline-only rule: strictly block self-activation!
    if (
      walletAddress &&
      cleaned.toLowerCase() === walletAddress.toLowerCase()
    ) {
      toast.error(
        'Self-activation is strictly blocked by protocol rules. Activation Wallet funds can only activate downline members.'
      );
      return;
    }
    if (Number(downlineAmount) < 10) {
      toast.error('Minimum package activation is $10 USDT.');
      return;
    }
    const ok = addDemoStake({
      planId: downlinePlanId,
      amountUSDT: Number(downlineAmount),
      autoCompound: true,
      forDownlineWallet: cleaned,
    });
    if (ok) {
      setDownlineAddress('');
      setDownlineAmount('50');
    }
  };

  const withdrawalColumns = [
    { header: 'ID', accessor: 'id', render: (row) => <span className="font-mono text-white">{row.id}</span> },
    { header: 'Date', accessor: 'date' },
    { header: 'Source', accessor: 'source' },
    {
      header: 'Requested',
      accessor: 'requestedUSDT',
      align: 'right',
      render: (row) => <span className="font-semibold text-white">{formatUSDT(row.requestedUSDT)}</span>,
    },
    {
      header: 'Fee',
      accessor: 'feeUSDT',
      align: 'right',
      render: (row) => <span className="text-[#FF8080]">{formatUSDT(row.feeUSDT)}</span>,
    },
    {
      header: 'Net Withdrawable',
      accessor: 'netWithdrawableUSDT',
      align: 'right',
      render: (row) => (
        <span className="font-semibold text-[#16C784]">{formatUSDT(row.netWithdrawableUSDT)}</span>
      ),
    },
    {
      header: 'Status / Cooling',
      accessor: 'status',
      render: (row) => (
        <div className="space-y-0.5">
          <StatusBadge status={row.status} />
          {row.status === 'Cooling (24h)' && row.coolingEndsAt && (
            <p className="text-[11px] font-mono text-[#FFE08A] tabular-nums">
              {formatCountdown(row.coolingEndsAt)}
              <span className="sr-only">{nowTick}</span>
            </p>
          )}
        </div>
      ),
    },
    {
      header: 'Action / Ref',
      accessor: 'txLabel',
      align: 'right',
      render: (row) =>
        row.status === 'Cooling (24h)' ? (
          <button
            type="button"
            onClick={() => cancelCoolingWithdrawal(row.id)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF8080] hover:text-white cursor-pointer"
          >
            <XCircle className="w-3.5 h-3.5" />
            Cancel Cooling
          </button>
        ) : (
          <span className="text-xs text-[#A5A5A5]">{row.txLabel}</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        title="REWARDS & WITHDRAWALS"
        icon={Gift}
        subtitle="Manage daily staking yields, referral commissions, leadership royalties, Daily Level Halving emissions, and your 70/30 Turbo Wallet withdrawals."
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
          <div className="flex gap-2">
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

      {/* Section 17: Withdrawal System & 70/30 Turbo Wallet */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Withdrawal Request Form */}
        <GlassCard className="xl:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Withdraw Funds (Turbo 70% Withdrawable Balance)
              </h2>
              <p className="text-xs text-[#A5A5A5]">
                Below $500 (24h cumulative): Instant · $500 & above: 24-hour cooling with cancel option
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#090909] border border-[#F5B51B]/35 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-[#A5A5A5]">Available Withdrawable Balance</span>
              <p className="text-2xl font-bold font-mono text-[#16C784] tabular-nums">
                {formatUSDT(turboWithdrawableUSDT)}
              </p>
            </div>
            <Clock className="w-6 h-6 text-[#F5B51B]" />
          </div>

          <form onSubmit={handleWithdrawSubmit} className="space-y-3.5">
            <div>
              <label htmlFor="withdraw-amt" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                Withdrawal Amount (USDT)
              </label>
              <div className="relative">
                <input
                  id="withdraw-amt"
                  type="number"
                  min="1"
                  step="0.01"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="Enter USDT amount"
                  className="w-full rounded-xl bg-[#090909] border border-[#F5B51B]/40 px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#F5B51B]"
                />
                <button
                  type="button"
                  onClick={() => setWithdrawAmount(String(turboWithdrawableUSDT))}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#F5B51B]/15 text-[#FFE08A] text-xs font-semibold cursor-pointer"
                >
                  Max
                </button>
              </div>
            </div>

            <div
              className={`rounded-xl p-3 text-xs border ${
                triggersCooling
                  ? 'bg-[#F5B51B]/10 border-[#F5B51B]/45 text-[#FFE08A]'
                  : 'bg-[#16C784]/10 border-[#16C784]/35 text-[#86EFAC]'
              }`}
            >
              {triggersCooling
                ? 'Amount is $500 USDT or above: this request will enter a 24-hour cooling period (cancellable before timer expiry).'
                : 'Amount is below $500 USDT: qualifies for Instant Withdrawal processing (Demo Preview).'}
            </div>

            <GoldButton
              type="submit"
              fullWidth
              disabled={numericWithdraw <= 0 || numericWithdraw > turboWithdrawableUSDT}
            >
              <ArrowDownToLine className="w-4 h-4" />
              {triggersCooling ? 'Queue 24h Cooling Withdrawal (Demo)' : 'Request Instant Withdrawal (Demo)'}
            </GoldButton>
          </form>
        </GlassCard>

        {/* 30% Activation Wallet (Downline-Only, Self-Activation Blocked) */}
        <GlassCard className="xl:col-span-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-white">
              30% Activation Wallet (Downline-Only)
            </h2>
            <p className="text-xs text-[#A5A5A5]">
              Activate new staking packages exclusively for downline members. Self-activation is
              enforced as blocked.
            </p>
          </div>

          <div className="rounded-xl bg-[#090909] border border-[#1677FF]/40 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-[#A5A5A5]">Activation Wallet Balance</span>
              <p className="text-2xl font-bold font-mono text-[#60A5FA] tabular-nums">
                {formatUSDT(activationWalletUSDT)}
              </p>
            </div>
            <Send className="w-6 h-6 text-[#60A5FA]" />
          </div>

          <form onSubmit={handleDownlineActivation} className="space-y-3">
            <div>
              <label htmlFor="downline-wallet" className="block text-xs font-medium text-[#D4D4D8] mb-1">
                Downline Member Wallet Address
              </label>
              <input
                id="downline-wallet"
                type="text"
                value={downlineAddress}
                onChange={(e) => setDownlineAddress(e.target.value)}
                placeholder="e.g. 0xDemo...4a18 (your own wallet is blocked)"
                className="w-full rounded-xl bg-[#090909] border border-white/15 px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#F5B51B]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="downline-plan" className="block text-xs font-medium text-[#D4D4D8] mb-1">
                  Package Plan
                </label>
                <select
                  id="downline-plan"
                  value={downlinePlanId}
                  onChange={(e) => setDownlinePlanId(e.target.value)}
                  className="w-full rounded-xl bg-[#090909] border border-white/15 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5B51B]"
                >
                  {STAKING_PLANS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.durationDays}d)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="downline-amt" className="block text-xs font-medium text-[#D4D4D8] mb-1">
                  Amount (USDT)
                </label>
                <input
                  id="downline-amt"
                  type="number"
                  min="10"
                  value={downlineAmount}
                  onChange={(e) => setDownlineAmount(e.target.value)}
                  className="w-full rounded-xl bg-[#090909] border border-white/15 px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#F5B51B]"
                />
              </div>
            </div>

            <div className="flex items-start gap-2 text-[11px] text-[#A5A5A5]">
              <ShieldAlert className="w-4 h-4 text-[#F5B51B] shrink-0 mt-0.5" />
              <span>
                Contract rule enforced: attempting to enter your connected wallet ({walletAddress || 'disconnected'}) is blocked.
              </span>
            </div>

            <GoldButton
              type="submit"
              variant="outline"
              fullWidth
              disabled={activationWalletUSDT < 10}
            >
              Activate Downline Package (Demo)
            </GoldButton>
          </form>
        </GlassCard>
      </section>

      {/* Withdrawal History Table */}
      <GlassCard className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Withdrawal History & Cooling Queue</h2>
          <p className="text-xs text-[#A5A5A5]">
            Active 24-hour cooling withdrawals can be cancelled before the countdown finishes
          </p>
        </div>
        <DataTable columns={withdrawalColumns} data={withdrawals} />
      </GlassCard>
    </div>
  );
}
