import { createContext, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  INITIAL_STAKES,
  INITIAL_TICKETS,
  INITIAL_WITHDRAWALS,
  PROTOCOL_METRICS,
} from '../data/mockData';
import { STAKING_PLANS } from '../data/stakingPlans';
import { addDays } from '../utils/formatDate';

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [stakes, setStakes] = useState(INITIAL_STAKES);
  const [withdrawals, setWithdrawals] = useState(INITIAL_WITHDRAWALS);
  const [tickets, setTickets] = useState(INITIAL_TICKETS);

  // Demo user balances (clearly labeled as demo data in UI)
  const [availableUsdtBalance, setAvailableUsdtBalance] = useState(4250.0);
  const [unclaimedStakingRewards, setUnclaimedStakingRewards] = useState(125.75);
  const [unclaimedReferralRewards, setUnclaimedReferralRewards] = useState(275.25);
  const [unclaimedLeadershipRewards, setUnclaimedLeadershipRewards] = useState(184.4);
  const [unclaimedHalvingRewards, setUnclaimedHalvingRewards] = useState(96.5);
  const [claimedTotalUSDT, setClaimedTotalUSDT] = useState(842.5);

  // Turbo Wallet 70/30 balances
  const [turboWithdrawableUSDT, setTurboWithdrawableUSDT] = useState(486.2);
  const [activationWalletUSDT, setActivationWalletUSDT] = useState(279.33);

  // Platform cumulative staking volume (starts at $1,425,000 in Demo)
  const [platformStakingVolume, setPlatformStakingVolume] = useState(
    PROTOCOL_METRICS.totalStakingVolume
  );

  // Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      title: 'Epoch 1 Daily Level Halving Active',
      detail: '1,750 $AETHX daily pool emission active (Demo Preview).',
      time: '12m ago',
      read: false,
    },
    {
      id: 'n-2',
      title: '24-Hour Withdrawal Cooling Active',
      detail: 'Request WD-309 ($650 USDT) is in its 24h cooling window.',
      time: '5h ago',
      read: false,
    },
    {
      id: 'n-3',
      title: 'R3 Gold Rank Qualified',
      detail: '50:50 balanced volume threshold met ($50,000+ qualifying).',
      time: '2d ago',
      read: true,
    },
  ]);

  // Calculate active halving milestone multiplier based on $500,000 increments
  const halvingInfo = useMemo(() => {
    const step = 500_000;
    const completedHalvings = Math.floor(platformStakingVolume / step);
    const multiplier = Math.pow(0.8, completedHalvings);
    const currentFloorMilestone = completedHalvings * step;
    const nextMilestone = (completedHalvings + 1) * step;
    const progressInCurrentTier =
      ((platformStakingVolume - currentFloorMilestone) / step) * 100;

    return {
      completedHalvings,
      multiplier,
      multiplierPercent: +(multiplier * 100).toFixed(2),
      nextMilestone,
      remainingToNext: nextMilestone - platformStakingVolume,
      progressPercent: Math.min(100, Math.max(0, progressInCurrentTier)),
    };
  }, [platformStakingVolume]);

  const totalStakedUSDT = useMemo(
    () => stakes.reduce((acc, s) => acc + Number(s.amountUSDT || 0), 0),
    [stakes]
  );

  const totalAvailableRewardsUSDT = useMemo(
    () =>
      +(
        unclaimedStakingRewards +
        unclaimedReferralRewards +
        unclaimedLeadershipRewards +
        unclaimedHalvingRewards
      ).toFixed(2),
    [
      unclaimedStakingRewards,
      unclaimedReferralRewards,
      unclaimedLeadershipRewards,
      unclaimedHalvingRewards,
    ]
  );

  const addDemoStake = ({ planId, amountUSDT, autoCompound, forDownlineWallet = null }) => {
    const plan = STAKING_PLANS.find((p) => p.id === planId) || STAKING_PLANS[1];
    const amount = Number(amountUSDT);
    const effectiveRate = +(plan.dailyRate * halvingInfo.multiplier).toFixed(4);
    const nowIso = new Date().toISOString();

    if (forDownlineWallet) {
      if (amount > activationWalletUSDT) {
        toast.error('Insufficient Activation Wallet balance.');
        return false;
      }
      setActivationWalletUSDT((prev) => +(prev - amount).toFixed(2));
      setPlatformStakingVolume((prev) => prev + amount);
      toast.success(
        `Demo Preview: Activated $${amount.toFixed(2)} ${plan.name} stake for downline ${forDownlineWallet}`
      );
      return true;
    }

    if (amount > availableUsdtBalance) {
      toast.error('Insufficient demo USDT balance.');
      return false;
    }

    const newStake = {
      id: `STK-${Math.floor(1050 + Math.random() * 8900)}`,
      planId: plan.id,
      planName: `${plan.name} (${plan.durationDays}d)`,
      durationDays: plan.durationDays,
      amountUSDT: amount,
      lockedDailyRate: effectiveRate,
      startDate: nowIso.slice(0, 10),
      endDate: addDays(nowIso, plan.durationDays).slice(0, 10),
      dailyRewardUSDT: +((amount * effectiveRate) / 100).toFixed(3),
      accumulatedRewardUSDT: 0,
      daysHeldUnclaimed: 0,
      autoCompound: Boolean(autoCompound),
      status: 'Active (Demo)',
    };

    setStakes((prev) => [newStake, ...prev]);
    setAvailableUsdtBalance((prev) => +(prev - amount).toFixed(2));
    setPlatformStakingVolume((prev) => prev + amount);
    toast.success(`Demo stake created: $${amount.toFixed(2)} in ${plan.name} (Contract pending)`);
    return true;
  };

  const toggleStakeAutoCompound = (stakeId) => {
    setStakes((prev) =>
      prev.map((s) =>
        s.id === stakeId ? { ...s, autoCompound: !s.autoCompound } : s
      )
    );
    toast.success('Updated auto-compounding preference (Demo)');
  };

  const claimRewardBucket = (bucket) => {
    let gross = 0;
    let feeRate = 0;
    let isTurboSplit = false;
    let label = '';

    if (bucket === 'staking') {
      gross = unclaimedStakingRewards;
      label = 'Staking Rewards';
      setUnclaimedStakingRewards(0);
    } else if (bucket === 'referral') {
      gross = unclaimedReferralRewards;
      feeRate = 0.02;
      isTurboSplit = true;
      label = 'Referral Commission';
      setUnclaimedReferralRewards(0);
    } else if (bucket === 'leadership') {
      gross = unclaimedLeadershipRewards;
      feeRate = 0.05;
      isTurboSplit = true;
      label = 'Leadership Rank Rewards';
      setUnclaimedLeadershipRewards(0);
    } else if (bucket === 'halving') {
      gross = unclaimedHalvingRewards;
      label = 'Daily Level Halving Rewards';
      setUnclaimedHalvingRewards(0);
    }

    if (gross <= 0) {
      toast('No accrued rewards available to claim in this bucket.');
      return;
    }

    const fee = +(gross * feeRate).toFixed(2);
    const net = +(gross - fee).toFixed(2);

    if (isTurboSplit) {
      const toWithdrawable = +(net * 0.7).toFixed(2);
      const toActivation = +(net * 0.3).toFixed(2);
      setTurboWithdrawableUSDT((prev) => +(prev + toWithdrawable).toFixed(2));
      setActivationWalletUSDT((prev) => +(prev + toActivation).toFixed(2));
      toast.success(
        `Demo Claim (${label}): $${toWithdrawable} → Withdrawable (70%), $${toActivation} → Activation Wallet (30%) after ${(feeRate * 100).toFixed(0)}% fee`
      );
    } else {
      setTurboWithdrawableUSDT((prev) => +(prev + net).toFixed(2));
      toast.success(`Demo Claim (${label}): $${net.toFixed(2)} added to Withdrawable Balance`);
    }

    setClaimedTotalUSDT((prev) => +(prev + net).toFixed(2));
  };

  const compoundStakingRewards = () => {
    if (unclaimedStakingRewards <= 0) {
      toast('No daily staking rewards available to compound.');
      return;
    }
    const compounded = unclaimedStakingRewards;
    setStakes((prev) => {
      if (prev.length === 0) return prev;
      const [first, ...rest] = prev;
      const updatedAmount = +(first.amountUSDT + compounded).toFixed(2);
      return [
        {
          ...first,
          amountUSDT: updatedAmount,
          dailyRewardUSDT: +((updatedAmount * first.lockedDailyRate) / 100).toFixed(3),
        },
        ...rest,
      ];
    });
    setUnclaimedStakingRewards(0);
    toast.success(`Demo Compound: $${compounded.toFixed(2)} compounded into active stake`);
  };

  const createWithdrawal = ({ amountUSDT, source = 'Turbo Withdrawable Balance' }) => {
    const amount = Number(amountUSDT);
    if (amount <= 0 || amount > turboWithdrawableUSDT) {
      toast.error('Enter a valid amount within your withdrawable balance.');
      return false;
    }

    const requiresCooling = amount >= 500;
    const newItem = {
      id: `WD-${Math.floor(310 + Math.random() * 680)}`,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      source,
      requestedUSDT: amount,
      feeUSDT: 0,
      netWithdrawableUSDT: amount,
      activationWalletUSDT: 0,
      status: requiresCooling ? 'Cooling (24h)' : 'Ready (Demo Preview)',
      coolingEndsAt: requiresCooling ? Date.now() + 24 * 60 * 60 * 1000 : null,
      txLabel: requiresCooling ? 'Queued (24h Cooling)' : 'Instant Demo Preview',
    };

    setTurboWithdrawableUSDT((prev) => +(prev - amount).toFixed(2));
    setWithdrawals((prev) => [newItem, ...prev]);

    toast.success(
      requiresCooling
        ? `Withdrawal $${amount.toFixed(2)} queued for 24-hour cooling period (Demo)`
        : `Instant withdrawal preview processed for $${amount.toFixed(2)} (Contract pending)`
    );
    return true;
  };

  const cancelCoolingWithdrawal = (withdrawalId) => {
    const target = withdrawals.find((w) => w.id === withdrawalId);
    if (!target || target.status !== 'Cooling (24h)') return;

    setWithdrawals((prev) =>
      prev.map((w) =>
        w.id === withdrawalId
          ? { ...w, status: 'Cancelled', coolingEndsAt: null, txLabel: 'Returned to Balance' }
          : w
      )
    );
    setTurboWithdrawableUSDT((prev) => +(prev + target.netWithdrawableUSDT).toFixed(2));
    toast.success(`Cancelled ${withdrawalId} — $${target.netWithdrawableUSDT.toFixed(2)} returned`);
  };

  const addSupportTicket = ({ category, priority, subject, message }) => {
    const newTicket = {
      id: `TKT-${Math.floor(2050 + Math.random() * 890)}`,
      subject,
      category,
      priority,
      message,
      status: 'Open',
      updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
    };
    setTickets((prev) => [newTicket, ...prev]);
    toast.success(`Support ticket ${newTicket.id} submitted (Demo)`);
    return newTicket;
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <DashboardContext.Provider
      value={{
        stakes,
        withdrawals,
        tickets,
        availableUsdtBalance,
        unclaimedStakingRewards,
        unclaimedReferralRewards,
        unclaimedLeadershipRewards,
        unclaimedHalvingRewards,
        claimedTotalUSDT,
        turboWithdrawableUSDT,
        activationWalletUSDT,
        platformStakingVolume,
        halvingInfo,
        totalStakedUSDT,
        totalAvailableRewardsUSDT,
        notifications,
        unreadNotificationsCount,
        addDemoStake,
        toggleStakeAutoCompound,
        claimRewardBucket,
        compoundStakingRewards,
        createWithdrawal,
        cancelCoolingWithdrawal,
        addSupportTicket,
        markAllNotificationsRead,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error('useDashboard must be used inside DashboardProvider');
  }
  return ctx;
}
