import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Crown,
  Flame,
  Gift,
  Gem,
  ShieldAlert,
  Wallet,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import DataTable from '../components/common/DataTable';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import StatusBadge from '../components/common/StatusBadge';
import { useDashboard } from '../context/DashboardContext';
import useWallet from '../hooks/useWallet';
import { STAKING_PLANS } from '../data/stakingPlans';
import { prepareStakingDeposit } from '../services/contractService';
import { formatUSDT } from '../utils/formatCurrency';

const PLAN_ICONS = [Calendar, Flame, Gem, Crown];

export default function Staking() {
  const [searchParams] = useSearchParams();
  const { isConnected, walletAddress, setWalletModalOpen } = useWallet();
  const {
    availableUsdtBalance,
    halvingInfo,
    addDemoStake,
    stakes,
    unclaimedStakingRewards,
    claimRewardBucket,
    toggleStakeAutoCompound,
  } = useDashboard();

  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [depositInput, setDepositInput] = useState('250');
  const [autoCompound, setAutoCompound] = useState(true);
  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [preparedPayload, setPreparedPayload] = useState(null);
  const [stakeTab, setStakeTab] = useState('active');

  useEffect(() => {
    const planParam = searchParams.get('plan');
    if (planParam && STAKING_PLANS.some((plan) => plan.id === planParam)) {
      setSelectedPlanId(planParam);
      setDepositModalOpen(true);
    }
  }, [searchParams]);

  const selectedPlan = useMemo(
    () => STAKING_PLANS.find((plan) => plan.id === selectedPlanId) || STAKING_PLANS[0],
    [selectedPlanId]
  );
  const activeStakes = useMemo(
    () =>
      stakes.filter(
        (stake) => new Date(`${stake.endDate}T23:59:59`).getTime() >= Date.now()
      ),
    [stakes]
  );
  const stakeHistory = useMemo(
    () =>
      [...stakes]
        .map((stake) => ({
          ...stake,
          historyStatus:
            new Date(`${stake.endDate}T23:59:59`).getTime() >= Date.now()
              ? 'Active'
              : 'Completed',
        }))
        .sort((a, b) => b.startDate.localeCompare(a.startDate)),
    [stakes]
  );
  const numericAmount = Number(depositInput) || 0;
  const effectiveDailyRate = +(selectedPlan.dailyRate * halvingInfo.multiplier).toFixed(4);
  const estimatedDailyUsdt = +((numericAmount * effectiveDailyRate) / 100).toFixed(3);
  const amountError =
    depositInput !== '' && numericAmount < selectedPlan.minDeposit
      ? `Minimum staking deposit is ${formatUSDT(selectedPlan.minDeposit)} USDT.`
      : numericAmount > availableUsdtBalance
      ? `Exceeds available demo USDT balance (${formatUSDT(availableUsdtBalance)}).`
      : '';

  const handleSelectPlan = (planId) => {
    setSelectedPlanId(planId);
    setDepositModalOpen(true);
  };

  const handleOpenConfirm = async () => {
    if (!isConnected) {
      setWalletModalOpen(true);
      return;
    }
    if (numericAmount < selectedPlan.minDeposit || numericAmount > availableUsdtBalance) {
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
      setDepositModalOpen(false);
      setPreparedPayload(null);
      setDepositInput('100');
    }
  };

  const activeStakeColumns = [
    {
      header: 'Plan',
      accessor: 'planName',
      render: (stake) => (
        <div>
          <p className="font-semibold text-white">{stake.planName}</p>
          <p className="mt-0.5 font-mono text-[11px] text-[#737373]">{stake.id}</p>
        </div>
      ),
    },
    {
      header: 'Deposit',
      accessor: 'amountUSDT',
      align: 'right',
      render: (stake) => (
        <span className="font-mono font-semibold text-white">{formatUSDT(stake.amountUSDT)}</span>
      ),
    },
    {
      header: 'Lock',
      accessor: 'durationDays',
      align: 'center',
      render: (stake) => <span>{stake.durationDays} days</span>,
    },
    {
      header: 'Daily Reward',
      accessor: 'dailyRewardUSDT',
      align: 'right',
      render: (stake) => (
        <span className="font-mono font-semibold text-[#FFE08A]">
          {formatUSDT(stake.dailyRewardUSDT, 3)}
        </span>
      ),
    },
    { header: 'Started', accessor: 'startDate' },
    { header: 'Unlocks', accessor: 'endDate' },
    {
      header: 'Auto-Compound',
      accessor: 'autoCompound',
      align: 'center',
      render: (stake) => (
        <button
          type="button"
          onClick={() => toggleStakeAutoCompound(stake.id)}
          aria-pressed={stake.autoCompound}
          className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            stake.autoCompound
              ? 'border-[#F5B51B]/40 bg-[#F5B51B]/10 text-[#FFE08A]'
              : 'border-white/15 bg-white/5 text-[#A5A5A5]'
          }`}
        >
          {stake.autoCompound ? 'On' : 'Off'}
        </button>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (stake) => <StatusBadge status={stake.status} />,
    },
  ];

  const historyColumns = [
    {
      header: 'Stake ID',
      accessor: 'id',
      render: (stake) => <span className="font-mono text-xs text-[#D4D4D8]">{stake.id}</span>,
    },
    { header: 'Plan', accessor: 'planName' },
    {
      header: 'Deposit',
      accessor: 'amountUSDT',
      align: 'right',
      render: (stake) => (
        <span className="font-mono font-semibold text-white">{formatUSDT(stake.amountUSDT)}</span>
      ),
    },
    { header: 'Started', accessor: 'startDate' },
    { header: 'End Date', accessor: 'endDate' },
    {
      header: 'Locked Rate',
      accessor: 'lockedDailyRate',
      align: 'right',
      render: (stake) => (
        <span className="font-mono text-[#FFE08A]">{stake.lockedDailyRate}% / day</span>
      ),
    },
    {
      header: 'Status',
      accessor: 'historyStatus',
      render: (stake) => <StatusBadge status={stake.historyStatus} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        title="STAKING PLANS"
        subtitle="Choose a fixed-duration plan and review your deposit before staking."
        rightContent={
          <div className="rounded-xl bg-[#0A0A0A]/80 border border-[#F5B51B]/40 px-4 py-2.5 text-right">
            <p className="text-[11px] text-[#A5A5A5]">Available Demo Balance</p>
            <p className="text-lg font-bold text-[#FFE08A] font-mono tabular-nums">
              {formatUSDT(availableUsdtBalance)}
            </p>
          </div>
        }
      />

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STAKING_PLANS.map((plan, index) => {
          const Icon = PLAN_ICONS[index];
          const isSelected = selectedPlanId === plan.id;

          return (
            <GlassCard
              key={plan.id}
              className={`flex flex-col justify-between gap-5 ${
                isSelected ? 'border-[#F5B51B] shadow-[0_0_28px_-8px_rgba(245,181,27,0.4)]' : ''
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#FFE08A]">{plan.name}</span>
                  {plan.popular && (
                    <span className="rounded-full bg-[#F5B51B]/12 px-2.5 py-1 text-[10px] font-semibold text-[#FFE08A]">
                      POPULAR
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5B51B]/40 bg-[#F5B51B]/10 text-[#F5B51B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white tabular-nums">
                      {plan.durationDays}
                      <span className="ml-1 text-sm font-medium text-[#A5A5A5]">days</span>
                    </h2>
                    <p className="text-xs text-[#A5A5A5]">Fixed lock</p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-white/10 pt-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#A5A5A5]">Base daily rate</span>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {plan.dailyRate.toFixed(4)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#A5A5A5]">Max profit total</span>
                    <span className="font-mono font-semibold text-[#FFE08A] tabular-nums">
                      {plan.maxProfitMultiplier.toFixed(2)}x
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#A5A5A5]">Compounding boost</span>
                    <span className="font-mono font-semibold text-[#16C784] tabular-nums">
                      +{plan.compoundingBoost}%
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#737373]">
                    Max profit includes your principal.
                  </p>
                </div>
              </div>

              <GoldButton
                fullWidth
                size="sm"
                variant={isSelected ? 'primary' : 'outline'}
                onClick={() => handleSelectPlan(plan.id)}
              >
                Select plan
                <ArrowRight className="h-3.5 w-3.5" />
              </GoldButton>
            </GlassCard>
          );
        })}
      </section>

      <section className="rounded-2xl border border-[#F5B51B]/25 bg-[#0A0A0A]/75 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B51B]" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">Before you stake</p>
            <p className="text-xs leading-relaxed text-[#A5A5A5]">
              Minimum deposit is $10 USDT. Rates and rewards are protocol projections, not
              guaranteed returns. Demo preview only; staking contracts are not deployed.
            </p>
          </div>
        </div>
        <details className="mt-4 border-t border-white/10 pt-3">
          <summary className="cursor-pointer text-xs font-semibold text-[#FFE08A]">
            View plan limits and loyalty rules
          </summary>
          <ul className="mt-3 space-y-2 pl-4 text-xs leading-relaxed text-[#A5A5A5]">
            <li>
              <CheckCircle2 className="mr-2 inline h-3.5 w-3.5 text-[#16C784]" />
              Profit is capped at the plan limit (principal + profit); reaching the cap requires a
              new stake to earn again.
            </li>
            <li>
              <CheckCircle2 className="mr-2 inline h-3.5 w-3.5 text-[#16C784]" />
              Every 5,000,000 $AETHX distributed reduces base daily rates by 15% for new deposits.
            </li>
            <li>
              <CheckCircle2 className="mr-2 inline h-3.5 w-3.5 text-[#16C784]" />
              A 90-day no-sell streak unlocks +5% APY; 180 days unlocks +12% APY and priority access
              to V3 LP fee dividends.
            </li>
            <li>
              <CheckCircle2 className="mr-2 inline h-3.5 w-3.5 text-[#16C784]" />
              Rewards can be claimed every 7 days or auto-compounded daily at no fee.
            </li>
          </ul>
        </details>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-white">My staking activity</h2>
            <p className="mt-1 text-xs text-[#A5A5A5]">
              Track active positions and completed stake history.
            </p>
          </div>
          <div
            className="flex items-center justify-end gap-4 rounded-xl border border-[#F5B51B]/25 bg-[#0A0A0A]/80 px-4 py-3 sm:w-fit"
            style={{ marginLeft: 'auto' }}
          >
            <div className="text-right">
              <p className="text-[11px] text-[#A5A5A5]">Claimable staking rewards</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#FFE08A]">
                {formatUSDT(unclaimedStakingRewards)}
              </p>
            </div>
            <GoldButton
              size="sm"
              disabled={unclaimedStakingRewards <= 0}
              onClick={() => claimRewardBucket('staking')}
            >
              <Gift className="h-4 w-4" />
              Claim rewards
            </GoldButton>
          </div>
        </div>

        <div className="flex gap-2 border-b border-white/10">
          {[
            { id: 'active', label: `Active stakes (${activeStakes.length})` },
            { id: 'history', label: `Stake history (${stakeHistory.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStakeTab(tab.id)}
              aria-pressed={stakeTab === tab.id}
              className={`border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
                stakeTab === tab.id
                  ? 'border-[#F5B51B] text-[#FFE08A]'
                  : 'border-transparent text-[#A5A5A5] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <GlassCard className="space-y-4" padding="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-white">
              {stakeTab === 'active' ? 'Active positions' : 'All staking records'}
            </h3>
            <span className="text-xs text-[#A5A5A5]">
              {stakeTab === 'active' ? activeStakes.length : stakeHistory.length} records
            </span>
          </div>
          <DataTable
            columns={stakeTab === 'active' ? activeStakeColumns : historyColumns}
            data={stakeTab === 'active' ? activeStakes : stakeHistory}
            emptyTitle={stakeTab === 'active' ? 'No active stakes yet' : 'No staking history yet'}
            emptyDescription={
              stakeTab === 'active'
                ? 'Your open positions will appear here as soon as you stake.'
                : 'Every stake you create will be recorded here, including active positions.'
            }
          />
        </GlassCard>
      </section>

      <Modal
        isOpen={depositModalOpen}
        onClose={() => setDepositModalOpen(false)}
        title={`Stake with ${selectedPlan.name}`}
        subtitle={`${selectedPlan.durationDays}-day fixed lock · Minimum ${formatUSDT(selectedPlan.minDeposit)} USDT`}
        maxWidth="max-w-xl"
      >
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-white/10 bg-[#090909] p-3">
              <p className="text-[10px] text-[#A5A5A5]">Base daily rate</p>
              <p className="mt-1 font-mono text-sm font-semibold text-white">
                {selectedPlan.dailyRate.toFixed(4)}%
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#090909] p-3">
              <p className="text-[10px] text-[#A5A5A5]">Max profit total</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#FFE08A]">
                {selectedPlan.maxProfitMultiplier.toFixed(2)}x
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#090909] p-3">
              <p className="text-[10px] text-[#A5A5A5]">Compounding boost</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#16C784]">
                +{selectedPlan.compoundingBoost}%
              </p>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label htmlFor="stake-amount" className="text-xs font-medium text-[#D4D4D8]">
                Deposit amount (USDT)
              </label>
              <span className="text-[11px] text-[#A5A5A5]">
                Balance: {formatUSDT(availableUsdtBalance)}
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-[#F5B51B]/35 bg-[#090909] px-3 focus-within:border-[#F5B51B]">
              <input
                id="stake-amount"
                type="number"
                min={selectedPlan.minDeposit}
                step="1"
                value={depositInput}
                onChange={(event) => setDepositInput(event.target.value)}
                placeholder="Enter amount"
                className="min-w-0 flex-1 bg-transparent py-3 font-mono text-base font-semibold text-white placeholder:text-[#737373] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setDepositInput(String(Math.floor(availableUsdtBalance)))}
                className="shrink-0 rounded-lg bg-[#F5B51B]/15 px-3 py-1.5 text-xs font-semibold text-[#FFE08A] transition-colors hover:bg-[#F5B51B]/25"
              >
                Max
              </button>
            </div>
            {amountError && <p className="mt-2 text-xs text-[#FF6B6B]">{amountError}</p>}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={autoCompound}
            aria-label="Auto-compound rewards"
            onClick={() => setAutoCompound((value) => !value)}
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#090909] p-3.5 text-left transition-colors duration-300 ease-in-out hover:border-[#F5B51B]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B51B]"
          >
            <span>
              <span className="block text-sm font-medium text-white">Auto-compound rewards</span>
              <span className="mt-0.5 block text-xs text-[#A5A5A5]">
                Compound eligible rewards daily at no fee.
              </span>
            </span>
            <span
              className={`relative ml-3 h-6 w-11 shrink-0 rounded-full transition-colors ${
                autoCompound ? 'bg-[#F5B51B]' : 'bg-white/15'
              }`}
            >
              <span
                className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-[#050505] transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(${autoCompound ? 20 : 0}px)` }}
              />
            </span>
          </button>

          <div className="flex items-center justify-between rounded-xl border border-[#F5B51B]/20 bg-[#F5B51B]/5 p-3.5 text-xs">
            <span className="text-[#A5A5A5]">Estimated daily reward · demo tier</span>
            <span className="font-mono font-semibold text-[#FFE08A]">
              {formatUSDT(estimatedDailyUsdt, 3)}
            </span>
          </div>

          <GoldButton
            fullWidth
            size="lg"
            loading={submitting}
            disabled={Boolean(amountError) || numericAmount < selectedPlan.minDeposit}
            onClick={handleOpenConfirm}
          >
            {isConnected ? 'Review stake' : 'Connect wallet to continue'}
            {!isConnected && <Wallet className="h-4 w-4" />}
            {isConnected && <ArrowRight className="h-4 w-4" />}
          </GoldButton>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => {
          setConfirmOpen(false);
          setPreparedPayload(null);
        }}
        onConfirm={handleConfirmDeposit}
        title="Confirm demo stake"
        confirmLabel="Confirm stake"
      >
        {preparedPayload && (
          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-2.5 rounded-xl border border-[#F5B51B]/35 bg-[#F5B51B]/10 p-3 text-[#FFE08A]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Demo preview only. No on-chain transaction will be submitted because staking
                contracts are not deployed.
              </span>
            </div>
            <div className="space-y-2 rounded-xl border border-white/10 bg-[#0A0A0A] p-3.5 tabular-nums">
              <div className="flex justify-between gap-3">
                <span className="text-[#A5A5A5]">Selected plan</span>
                <span className="font-semibold text-white">
                  {selectedPlan.name} · {selectedPlan.durationDays} days
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#A5A5A5]">Deposit</span>
                <span className="font-mono font-bold text-[#FFE08A]">
                  {formatUSDT(preparedPayload.amountUSDT)}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#A5A5A5]">Auto-compounding</span>
                <span className="text-white">
                  {preparedPayload.autoCompound ? 'On' : 'Off'}
                </span>
              </div>
            </div>
          </div>
        )}
      </ConfirmDialog>
    </div>
  );
}
