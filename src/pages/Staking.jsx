import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Coins,
  Calendar,
  Flame,
  Gem,
  Crown,
  ArrowRight,
  RefreshCw,
  Gift,
  CheckCircle2,
  ShieldAlert,
  TrendingDown,
  Eye,
  Wallet,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { useDashboard } from '../context/DashboardContext';
import useWallet from '../hooks/useWallet';
import {
  DEPOSIT_SPLITTER,
  HALVING_MILESTONES,
  HOLDING_BONUSES,
  STAKING_PLANS,
} from '../data/stakingPlans';
import { prepareStakingDeposit } from '../services/contractService';
import { formatUSDT } from '../utils/formatCurrency';

const PLAN_ICONS = [Calendar, Flame, Gem, Crown];
const QUICK_AMOUNTS = [50, 100, 500, 1000];

export default function Staking() {
  const [searchParams] = useSearchParams();
  const { isConnected, walletAddress, setWalletModalOpen } = useWallet();
  const {
    stakes,
    availableUsdtBalance,
    unclaimedStakingRewards,
    platformStakingVolume,
    halvingInfo,
    addDemoStake,
    toggleStakeAutoCompound,
    claimRewardBucket,
    compoundStakingRewards,
  } = useDashboard();

  const [selectedPlanId, setSelectedPlanId] = useState(
    searchParams.get('plan') || STAKING_PLANS[1].id
  );
  const [depositInput, setDepositInput] = useState('250');
  const [autoCompound, setAutoCompound] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [preparedPayload, setPreparedPayload] = useState(null);
  const [detailStake, setDetailStake] = useState(null);

  useEffect(() => {
    const planParam = searchParams.get('plan');
    if (planParam && STAKING_PLANS.some((p) => p.id === planParam)) {
      setSelectedPlanId(planParam);
    }
  }, [searchParams]);

  const selectedPlan = useMemo(
    () => STAKING_PLANS.find((p) => p.id === selectedPlanId) || STAKING_PLANS[1],
    [selectedPlanId]
  );

  const numericAmount = Number(depositInput) || 0;
  const effectiveDailyRate = +(selectedPlan.dailyRate * halvingInfo.multiplier).toFixed(4);
  const estimatedDailyUsdt = +((numericAmount * effectiveDailyRate) / 100).toFixed(3);
  const amountError =
    depositInput !== '' && numericAmount < 10
      ? 'Minimum staking deposit is $10 USDT.'
      : numericAmount > availableUsdtBalance
      ? `Exceeds available demo USDT balance (${formatUSDT(availableUsdtBalance)}).`
      : '';

  const handleOpenConfirm = async () => {
    if (!isConnected) {
      setWalletModalOpen(true);
      return;
    }
    if (numericAmount < 10 || numericAmount > availableUsdtBalance) {
      toast.error(amountError || 'Enter a valid staking amount.');
      return;
    }
    setSubmitting(true);
    try {
      const payload = await prepareStakingDeposit({
        walletAddress,
        planId: selectedPlan.id,
        amountUSDT: numericAmount,
        autoCompound,
      });
      setPreparedPayload(payload);
      setConfirmOpen(true);
    } catch (err) {
      toast.error(err.message || 'Unable to prepare deposit.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDeposit = () => {
    const ok = addDemoStake({
      planId: selectedPlan.id,
      amountUSDT: numericAmount,
      autoCompound,
    });
    if (ok) {
      setConfirmOpen(false);
      setDepositInput('100');
    }
  };

  const activeStakeColumns = [
    {
      header: 'Plan',
      accessor: 'planName',
      render: (row) => (
        <div>
          <p className="font-semibold text-white">{row.planName}</p>
          <p className="text-[11px] text-[#A5A5A5] font-mono">
            {row.id} · Locked {row.lockedDailyRate}%/d
          </p>
        </div>
      ),
    },
    {
      header: 'Deposit',
      accessor: 'amountUSDT',
      align: 'right',
      render: (row) => <span className="font-semibold text-white">{formatUSDT(row.amountUSDT)}</span>,
    },
    { header: 'Start Date', accessor: 'startDate' },
    { header: 'End Date', accessor: 'endDate' },
    {
      header: 'Daily Reward',
      accessor: 'dailyRewardUSDT',
      align: 'right',
      render: (row) => (
        <span className="text-[#FFE08A] font-medium">{formatUSDT(row.dailyRewardUSDT, 3)}</span>
      ),
    },
    {
      header: 'Accumulated',
      accessor: 'accumulatedRewardUSDT',
      align: 'right',
      render: (row) => (
        <span className="text-[#16C784] font-semibold">
          {formatUSDT(row.accumulatedRewardUSDT)}
        </span>
      ),
    },
    {
      header: 'Auto-Compound',
      accessor: 'autoCompound',
      align: 'center',
      render: (row) => (
        <button
          type="button"
          onClick={() => toggleStakeAutoCompound(row.id)}
          className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
            row.autoCompound
              ? 'bg-[#F5B51B]/18 border-[#F5B51B]/55 text-[#FFE08A]'
              : 'bg-white/5 border-white/15 text-[#A5A5A5]'
          }`}
        >
          {row.autoCompound ? 'Enabled' : 'Off'}
        </button>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Details',
      accessor: 'id',
      align: 'right',
      render: (row) => (
        <button
          type="button"
          onClick={() => setDetailStake(row)}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#F5B51B] hover:text-[#FFE08A] cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          View
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        title="STAKING VAULTS"
        icon={Coins}
        subtitle="Stake USDT through the automated 70/15/10/5 Buy-and-Pair Router. Lock your entry daily rate permanently before the next $500,000 cumulative volume halving."
        rightContent={
          <div className="rounded-xl bg-[#0A0A0A]/80 border border-[#F5B51B]/40 px-4 py-2.5 text-right">
            <p className="text-[11px] text-[#A5A5A5]">Active New-Deposit Multiplier</p>
            <p className="text-lg font-bold text-[#FFE08A] font-mono tabular-nums">
              {halvingInfo.multiplierPercent}%
            </p>
          </div>
        }
      />

      {/* 4 Staking Plan Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STAKING_PLANS.map((plan, idx) => {
          const Icon = PLAN_ICONS[idx] || Coins;
          const isSelected = selectedPlanId === plan.id;
          const adjustedRate = +(plan.dailyRate * halvingInfo.multiplier).toFixed(4);
          return (
            <GlassCard
              key={plan.id}
              hoverable
              onClick={() => setSelectedPlanId(plan.id)}
              className={`relative cursor-pointer flex flex-col justify-between gap-4 ${
                isSelected
                  ? 'border-[#F5B51B] shadow-[0_0_28px_-8px_rgba(245,181,27,0.45)]'
                  : plan.popular
                  ? 'border-[#1677FF]/60'
                  : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#FFE08A]">{plan.name}</span>
                  {plan.popular ? (
                    <span className="text-[11px] font-semibold text-[#60A5FA]">Most Popular</span>
                  ) : (
                    <span className="text-[11px] text-[#A5A5A5]">Min $10 USDT</span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FFE08A]/25 to-[#D99000]/10 border border-[#F5B51B]/45 flex items-center justify-center text-[#F5B51B] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tabular-nums">
                      {plan.durationDays} Days
                    </h3>
                    <p className="text-xs text-[#A5A5A5]">Fixed Lock Term</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-[#A5A5A5]">Initial Daily Rate</span>
                    <span className="font-semibold text-white">{plan.dailyRate.toFixed(3)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A5A5A5]">Current Tier Rate</span>
                    <span className="font-semibold text-[#FFE08A]">{adjustedRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A5A5A5]">Simple Term ROI</span>
                    <span className="font-semibold text-white">{plan.simpleROI.toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A5A5A5]">Compounded ROI</span>
                    <span className="font-semibold text-[#16C784]">
                      {plan.compoundedROI.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>

              <GoldButton
                size="sm"
                fullWidth
                variant={isSelected ? 'primary' : 'outline'}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPlanId(plan.id);
                }}
              >
                {isSelected ? 'Selected Plan' : 'Select Plan'}
                <ArrowRight className="w-3.5 h-3.5" />
              </GoldButton>
            </GlassCard>
          );
        })}
      </section>

      {/* Deposit Section + Daily Rewards & Holding Bonuses */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Deposit & 70/15/10/5 Splitter */}
        <GlassCard className="xl:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-white">Deposit & Stake USDT</h2>
              <p className="text-xs text-[#A5A5A5]">
                Selected: <strong className="text-[#FFE08A]">{selectedPlan.name} ({selectedPlan.durationDays} Days)</strong> · Min $10 USDT
              </p>
            </div>
            <span className="text-xs text-[#A5A5A5] font-mono tabular-nums">
              Demo Balance: <strong className="text-white">{formatUSDT(availableUsdtBalance)}</strong>
            </span>
          </div>

          <div className="space-y-3">
            <label htmlFor="stake-amount" className="block text-xs font-medium text-[#D4D4D8]">
              Enter Deposit Amount (USDT)
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  id="stake-amount"
                  type="number"
                  min="10"
                  step="10"
                  value={depositInput}
                  onChange={(e) => setDepositInput(e.target.value)}
                  placeholder="e.g. 250"
                  className="w-full rounded-xl bg-[#090909] border border-[#F5B51B]/40 px-4 py-3 text-base font-mono font-semibold text-white placeholder:text-[#737373] focus:outline-none focus:border-[#F5B51B] tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => setDepositInput(String(Math.floor(availableUsdtBalance)))}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#F5B51B]/15 text-[#FFE08A] text-xs font-semibold hover:bg-[#F5B51B]/25 cursor-pointer"
                >
                  Max
                </button>
              </div>
            </div>

            {amountError && <p className="text-xs text-[#FF6B6B]">{amountError}</p>}

            <div className="grid grid-cols-4 gap-2">
              {QUICK_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setDepositInput(String(amt))}
                  className={`py-2 rounded-xl text-xs font-semibold font-mono tabular-nums border transition-colors cursor-pointer ${
                    Number(depositInput) === amt
                      ? 'bg-[#F5B51B]/20 border-[#F5B51B] text-[#FFE08A]'
                      : 'bg-[#090909] border-white/10 text-[#D4D4D8] hover:border-[#F5B51B]/45'
                  }`}
                >
                  ${amt.toLocaleString()}
                </button>
              ))}
            </div>

            {/* Auto-Compounding Toggle */}
            <div className="flex items-center justify-between rounded-xl bg-[#090909] border border-white/10 p-3.5">
              <div>
                <p className="text-sm font-medium text-white">Auto-Compounding (00:00 UTC)</p>
                <p className="text-xs text-[#A5A5A5]">
                  Automatically compounds daily earned rewards into your active staking principal.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoCompound}
                onClick={() => setAutoCompound((v) => !v)}
                className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
                  autoCompound ? 'bg-[#F5B51B]' : 'bg-white/15'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-[#050505] transition-transform ${
                    autoCompound ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="rounded-xl bg-[#090909] border border-[#F5B51B]/25 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs tabular-nums">
              <div>
                <span className="text-[#A5A5A5]">Est. Daily Reward (Current Tier):</span>
                <span className="ml-2 font-mono font-bold text-[#FFE08A]">
                  {formatUSDT(estimatedDailyUsdt, 3)} / day
                </span>
              </div>
              <div>
                <span className="text-[#A5A5A5]">Locked Rate:</span>
                <span className="ml-1.5 font-mono font-semibold text-white">
                  {effectiveDailyRate}%
                </span>
              </div>
            </div>

            <GoldButton
              fullWidth
              size="lg"
              loading={submitting}
              disabled={Boolean(amountError) || numericAmount < 10}
              onClick={handleOpenConfirm}
            >
              {isConnected ? (
                <>
                  Prepare Staking Deposit (Demo Preview)
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <Wallet className="w-4 h-4" />
                  Connect Wallet to Stake
                </>
              )}
            </GoldButton>
          </div>

          {/* 70 / 15 / 10 / 5 Automated Deposit Distribution */}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">
                Automated Deposit Splitter (70 / 15 / 10 / 5)
              </span>
              <span className="text-[#FFE08A]">85% Upward Market Buy Pressure</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {DEPOSIT_SPLITTER.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#090909] border border-white/10 p-3 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-base font-bold font-mono tabular-nums"
                      style={{ color: item.color }}
                    >
                      {item.percentage}%
                    </span>
                    <span className="text-[11px] font-mono text-[#A5A5A5] tabular-nums">
                      {formatUSDT((numericAmount * item.percentage) / 100)}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-white">{item.label}</p>
                  <p className="text-[11px] text-[#A5A5A5] leading-snug">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Right Column: Daily Earned Rewards + Holding Bonuses */}
        <div className="xl:col-span-5 flex flex-col gap-5">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-[#F5B51B]" />
                <h2 className="text-base font-semibold text-white">Daily Staking Rewards</h2>
              </div>
              <span className="text-xs text-[#A5A5A5]">Demo Accrual</span>
            </div>

            <div>
              <p className="text-3xl font-bold text-[#FFE08A] font-mono tabular-nums">
                {formatUSDT(unclaimedStakingRewards)}
              </p>
              <p className="mt-1 text-xs text-[#A5A5A5]">
                Available to claim directly or compound into your active stake at 00:00 UTC.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <GoldButton
                size="md"
                fullWidth
                disabled={unclaimedStakingRewards <= 0}
                onClick={() => claimRewardBucket('staking')}
              >
                Claim Rewards
              </GoldButton>
              <GoldButton
                size="md"
                variant="outline"
                fullWidth
                disabled={unclaimedStakingRewards <= 0}
                onClick={compoundStakingRewards}
              >
                <RefreshCw className="w-4 h-4" />
                Compound
              </GoldButton>
            </div>
          </GlassCard>

          <GlassCard className="flex-1 space-y-4">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-[#F5B51B]" />
              <h2 className="text-base font-semibold text-white">
                Unclaimed Reward Holding Bonuses
              </h2>
            </div>

            <div className="space-y-3">
              {HOLDING_BONUSES.map((bonus) => (
                <div
                  key={bonus.days}
                  className="rounded-xl bg-[#090909] border border-[#F5B51B]/25 p-3.5 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#16C784] shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white">{bonus.label}</p>
                      <span className="text-xs font-mono font-bold text-[#FFE08A]">
                        +{bonus.bonusPercent}%
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#A5A5A5] leading-relaxed">
                      {bonus.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-[#1677FF]/10 border border-[#1677FF]/30 p-3 text-xs text-[#BFDBFE] leading-relaxed">
              Existing stakes keep their locked entry rate for the entire duration even after
              platform staking volume crosses future $500,000 halving milestones.
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Active Staking Positions Table */}
      <GlassCard className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-white">Your Active Staking Positions</h2>
            <p className="text-xs text-[#A5A5A5]">
              Demo positions · Click Auto-Compound to toggle daily compounding or inspect lock details
            </p>
          </div>
          <span className="text-xs font-mono text-[#FFE08A] tabular-nums">
            {stakes.length} Active Stakes
          </span>
        </div>

        <DataTable
          columns={activeStakeColumns}
          data={stakes}
          searchable
          searchPlaceholder="Filter by plan or ID..."
          emptyTitle="No active stakes yet"
          emptyDescription="Select a staking plan above and deposit at least $10 USDT to start accruing rewards."
        />
      </GlassCard>

      {/* Section 18: Staking Rate Halving Engine */}
      <GlassCard className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-[#F5B51B]" />
              <h2 className="text-base font-semibold text-white">
                Algorithmic Staking Rate Halving ($500,000 Volume Milestones)
              </h2>
            </div>
            <p className="text-xs text-[#A5A5A5]">
              Formula: <span className="font-mono text-[#FFE08A]">New Rate = Previous Rate × 0.80</span>{' '}
              (20% reduction per $500K cumulative volume). Existing stakes retain their original
              locked entry rate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums">
            <div className="rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2">
              <span className="text-[#A5A5A5] block">Current Multiplier</span>
              <span className="font-mono font-bold text-[#FFE08A] text-sm">
                {halvingInfo.multiplierPercent}%
              </span>
            </div>
            <div className="rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2">
              <span className="text-[#A5A5A5] block">Next Milestone</span>
              <span className="font-mono font-bold text-white text-sm">
                {formatUSDT(halvingInfo.nextMilestone, 0)}
              </span>
            </div>
          </div>
        </div>

        {/* Milestone Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs tabular-nums">
            <span className="text-[#D4D4D8]">
              Cumulative Platform Staking Volume:{' '}
              <strong className="text-white font-mono">
                {formatUSDT(platformStakingVolume, 0)}
              </strong>
            </span>
            <span className="text-[#FFE08A] font-mono">
              {formatUSDT(halvingInfo.remainingToNext, 0)} remaining to next 20% halving
            </span>
          </div>
          <div className="h-3 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gold-gradient rounded-full transition-all duration-300"
              style={{ width: `${halvingInfo.progressPercent}%` }}
            />
          </div>
        </div>

        {/* Historical & Projected Halving Rate Schedule */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[660px] text-xs">
            <thead>
              <tr className="border-b border-[#F5B51B]/25 text-[#A5A5A5]">
                <th className="py-2.5 px-3">Volume Milestone</th>
                <th className="py-2.5 px-3 text-right">Multiplier</th>
                <th className="py-2.5 px-3 text-right">Plan 1 (90d)</th>
                <th className="py-2.5 px-3 text-right">Plan 2 (180d)</th>
                <th className="py-2.5 px-3 text-right">Plan 3 (300d)</th>
                <th className="py-2.5 px-3 text-right">Plan 4 (600d)</th>
                <th className="py-2.5 px-3 text-right">Cumulative LP USDT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] font-mono tabular-nums">
              {HALVING_MILESTONES.map((row) => {
                const isCurrent =
                  platformStakingVolume >= row.milestone &&
                  platformStakingVolume < row.milestone + 500_000;
                return (
                  <tr
                    key={row.label}
                    className={
                      isCurrent ? 'bg-[#F5B51B]/12 text-[#FFE08A] font-semibold' : 'text-[#D4D4D8]'
                    }
                  >
                    <td className="py-2.5 px-3 font-sans">
                      {row.label}{' '}
                      {isCurrent && (
                        <span className="ml-1.5 text-[11px] font-semibold text-[#F5B51B]">
                          · Current Tier
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-right">{row.multiplier.toFixed(2)}%</td>
                    <td className="py-2.5 px-3 text-right">{row.plan1.toFixed(4)}%</td>
                    <td className="py-2.5 px-3 text-right">{row.plan2.toFixed(4)}%</td>
                    <td className="py-2.5 px-3 text-right">{row.plan3.toFixed(4)}%</td>
                    <td className="py-2.5 px-3 text-right">{row.plan4.toFixed(4)}%</td>
                    <td className="py-2.5 px-3 text-right">{formatUSDT(row.cumulativeLpUsdt, 0)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Deposit Confirmation Modal */}
      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDeposit}
        title="Confirm Demo Staking Deposit"
        confirmLabel="Confirm Demo Stake"
      >
        {preparedPayload && (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl bg-[#F5B51B]/10 border border-[#F5B51B]/35 p-3 flex items-start gap-2.5 text-[#FFE08A]">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Demo Preview Only: Smart contracts are not deployed yet. This records a local
                preview stake without submitting a real BSC transaction.
              </span>
            </div>

            <div className="rounded-xl bg-[#0A0A0A] border border-white/10 p-3.5 space-y-2 tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#A5A5A5]">Selected Plan</span>
                <span className="font-semibold text-white">
                  {selectedPlan.name} ({selectedPlan.durationDays} Days)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A5A5A5]">Deposit Amount</span>
                <span className="font-mono font-bold text-[#FFE08A]">
                  {formatUSDT(preparedPayload.amountUSDT)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A5A5A5]">Auto-Compounding</span>
                <span className="text-white">{preparedPayload.autoCompound ? 'Enabled' : 'Disabled'}</span>
              </div>
              <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] text-[#A5A5A5]">
                <div className="flex justify-between">
                  <span>35% LP Market Buy + 35% LP Pair</span>
                  <span className="font-mono text-white">
                    {formatUSDT(
                      preparedPayload.splitterBreakdown.lpMarketBuy +
                        preparedPayload.splitterBreakdown.lpUsdtPair
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>15% Buyback & Burn</span>
                  <span className="font-mono text-white">
                    {formatUSDT(preparedPayload.splitterBreakdown.buybackAndBurn)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>10% Creator / 5% Security Reserve</span>
                  <span className="font-mono text-white">
                    {formatUSDT(
                      preparedPayload.splitterBreakdown.creatorAndOps +
                        preparedPayload.splitterBreakdown.securityReserve
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </ConfirmDialog>

      {/* Active Stake Details Modal */}
      <Modal
        isOpen={Boolean(detailStake)}
        onClose={() => setDetailStake(null)}
        title={detailStake ? `${detailStake.planName} — ${detailStake.id}` : 'Stake Details'}
        subtitle="Locked entry rate & holding bonus tracker (Demo Data)"
      >
        {detailStake && (
          <div className="space-y-4 text-xs tabular-nums">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#0A0A0A] border border-white/10 p-3">
                <span className="text-[#A5A5A5]">Principal Deposited</span>
                <p className="mt-1 text-base font-bold text-white">
                  {formatUSDT(detailStake.amountUSDT)}
                </p>
              </div>
              <div className="rounded-xl bg-[#0A0A0A] border border-white/10 p-3">
                <span className="text-[#A5A5A5]">Accumulated Reward</span>
                <p className="mt-1 text-base font-bold text-[#16C784]">
                  {formatUSDT(detailStake.accumulatedRewardUSDT)}
                </p>
              </div>
              <div className="rounded-xl bg-[#0A0A0A] border border-white/10 p-3">
                <span className="text-[#A5A5A5]">Locked Daily Rate</span>
                <p className="mt-1 text-base font-bold text-[#FFE08A] font-mono">
                  {detailStake.lockedDailyRate}% / day
                </p>
              </div>
              <div className="rounded-xl bg-[#0A0A0A] border border-white/10 p-3">
                <span className="text-[#A5A5A5]">Unclaimed Hold Streak</span>
                <p className="mt-1 text-base font-bold text-white">
                  {detailStake.daysHeldUnclaimed} Days
                </p>
              </div>
            </div>
            <p className="text-[#A5A5A5] leading-relaxed">
              {detailStake.daysHeldUnclaimed >= 90
                ? 'Eligible for the +5% 90-day unclaimed holding bonus. Continue holding until day 180 to upgrade to +12% overall.'
                : `Hold unclaimed rewards for ${90 - detailStake.daysHeldUnclaimed} more consecutive days to unlock the +5% holding bonus.`}
            </p>
            <div className="flex justify-end">
              <GoldButton size="sm" variant="outline" onClick={() => setDetailStake(null)}>
                Close
              </GoldButton>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
