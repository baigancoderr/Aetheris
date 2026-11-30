import { useEffect, useState } from 'react';
import {
  ArrowDownToLine,
  ChevronDown,
  Clock,
  Send,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import { useDashboard } from '../context/DashboardContext';
import useWallet from '../hooks/useWallet';
import { STAKING_PLANS } from '../data/stakingPlans';
import { formatUSDT } from '../utils/formatCurrency';
import { formatCountdown } from '../utils/formatDate';

const WITHDRAWAL_RULES = [
  {
    feature: 'Withdrawals below $500',
    rule: 'Instant withdrawal',
    benefit: 'Smooth access for small and daily retail withdrawals.',
  },
  {
    feature: 'Withdrawals $500 & above',
    rule: '24-hour cooling period · user can cancel',
    benefit: 'Adds a review window before larger withdrawals are finalized.',
  },
  {
    feature: 'Direct withdrawable balance',
    rule: '70% of commission claims',
    benefit: 'Keeps most commission earnings liquid and available to withdraw.',
  },
  {
    feature: 'Activation & re-stake wallet',
    rule: '30% of commission claims',
    benefit: 'Funds downline package activations; self-activation is blocked.',
  },
  {
    feature: 'Claim fee routing',
    rule: '2% level claims · 5% rank claims',
    benefit: 'Fee allocation: 50% permanent burn + 50% staking pool refill.',
  },
];

const STAKING_CLAIM_SPLIT = [
  { percent: '80%', label: 'Wallet', color: 'text-[#FFE08A]' },
  { percent: '15%', label: 'Auto-Restake', color: 'text-[#16C784]' },
  { percent: '5%', label: 'Burn', color: 'text-[#FF8A3D]' },
];

export default function Withdrawals() {
  const { walletAddress } = useWallet();
  const {
    turboWithdrawableUSDT,
    activationWalletUSDT,
    withdrawals,
    createWithdrawal,
    cancelCoolingWithdrawal,
    addDemoStake,
  } = useDashboard();

  const [withdrawAmount, setWithdrawAmount] = useState('200');
  const [downlineAddress, setDownlineAddress] = useState('');
  const [downlineAmount, setDownlineAmount] = useState('100');
  const [downlinePlanId, setDownlinePlanId] = useState(STAKING_PLANS[1].id);
  const [nowTick, setNowTick] = useState(Date.now());
  const [withdrawalInfoOpen, setWithdrawalInfoOpen] = useState(false);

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
    if (walletAddress && cleaned.toLowerCase() === walletAddress.toLowerCase()) {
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
    {
      header: 'ID',
      accessor: 'id',
      render: (row) => <span className="font-mono text-white">{row.id}</span>,
    },
    { header: 'Date', accessor: 'date' },
    { header: 'Source', accessor: 'source' },
    {
      header: 'Requested',
      accessor: 'requestedUSDT',
      align: 'right',
      render: (row) => (
        <span className="font-semibold text-white">{formatUSDT(row.requestedUSDT)}</span>
      ),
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
    <div className="min-w-0 space-y-6">
      <PageHero
        title="WITHDRAWALS & TURBO WALLET"
        icon={ArrowDownToLine}
        subtitle="Manage instant and cooling withdrawals, commission distribution, and downline-only activation funds."
      />

      <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-12">
        <GlassCard className="min-w-0 space-y-5 xl:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5B51B]/35 bg-[#F5B51B]/10 text-[#F5B51B]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">
                  Withdrawal System & Turbo Wallet
                </h2>
                <p className="mt-1 text-xs text-[#A5A5A5]">
                  Structured withdrawals. Controlled distribution.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#F5B51B]/25 bg-[#F5B51B]/[0.08] px-3 py-1 text-[11px] font-medium text-[#FFE08A]">
                Protocol specification · Demo preview
              </span>
              <button
                type="button"
                aria-expanded={withdrawalInfoOpen}
                aria-controls="withdrawal-system-details"
                onClick={() => setWithdrawalInfoOpen((open) => !open)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#F5B51B]/35 bg-[#F5B51B]/[0.08] px-3 py-2 text-xs font-semibold text-[#FFE08A] transition-colors hover:border-[#F5B51B]/70 hover:bg-[#F5B51B]/15 cursor-pointer"
              >
                {withdrawalInfoOpen ? 'Hide Details' : 'Show Details'}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    withdrawalInfoOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          <div
            id="withdrawal-system-details"
            className="space-y-5"
            hidden={!withdrawalInfoOpen}
          >
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead className="bg-[#11152E] text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Feature</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Rule</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Protocol Benefit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {WITHDRAWAL_RULES.map((item, index) => (
                    <tr
                      key={item.feature}
                      className={index % 2 === 0 ? 'bg-[#090909]' : 'bg-[#F5B51B]/[0.04]'}
                    >
                      <th scope="row" className="px-4 py-3 font-semibold text-[#FFE08A]">
                        {item.feature}
                      </th>
                      <td className="px-4 py-3 text-white">{item.rule}</td>
                      <td className="px-4 py-3 leading-relaxed text-[#A5A5A5]">
                        {item.benefit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[#F5B51B]/25 bg-[#F5B51B]/[0.06] p-3.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B51B]" />
              <p className="text-xs leading-relaxed text-[#D4D4D8]">
                The 24-hour cooling window is designed to use an automated contract timer, without
                manual admin approval. Smart-contract deployment and verification are still pending.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#090909] p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">Staking reward claim split</h3>
                <span className="text-[11px] text-[#A5A5A5]">
                  Anti-inflation safeguard · Demo spec
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {STAKING_CLAIM_SPLIT.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-white/[0.025] px-3.5 py-3 sm:flex-col sm:items-start sm:gap-1"
                  >
                    <span className={`font-mono text-xl font-bold tabular-nums ${item.color}`}>
                      {item.percent}
                    </span>
                    <span className="text-xs font-medium text-[#D4D4D8]">{item.label}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-[#737373]">
                Indicative protocol specification; live routing requires deployed smart contracts.
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="min-w-0 space-y-4 xl:col-span-6">
          <div>
            <h2 className="text-base font-semibold text-white">
              Withdraw Funds (Turbo 70% Withdrawable Balance)
            </h2>
            <p className="mt-1 text-xs text-[#A5A5A5]">
              Below $500: instant · $500 & above: 24-hour cooling with cancel option
            </p>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#F5B51B]/35 bg-[#090909] p-4">
            <div>
              <span className="text-xs text-[#A5A5A5]">Available Withdrawable Balance</span>
              <p className="font-mono text-2xl font-bold tabular-nums text-[#16C784]">
                {formatUSDT(turboWithdrawableUSDT)}
              </p>
            </div>
            <Clock className="h-6 w-6 text-[#F5B51B]" />
          </div>

          <form onSubmit={handleWithdrawSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="withdraw-amt"
                className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
              >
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
                  className="w-full rounded-xl border border-[#F5B51B]/40 bg-[#090909] px-4 py-2.5 pr-16 text-sm font-mono text-white focus:border-[#F5B51B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setWithdrawAmount(String(turboWithdrawableUSDT))}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg bg-[#F5B51B]/15 px-2.5 py-1 text-xs font-semibold text-[#FFE08A] cursor-pointer"
                >
                  Max
                </button>
              </div>
            </div>

            <div
              className={`rounded-xl border p-3 text-xs ${
                triggersCooling
                  ? 'border-[#F5B51B]/45 bg-[#F5B51B]/10 text-[#FFE08A]'
                  : 'border-[#16C784]/35 bg-[#16C784]/10 text-[#86EFAC]'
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
              <ArrowDownToLine className="h-4 w-4" />
              {triggersCooling
                ? 'Queue 24h Cooling Withdrawal (Demo)'
                : 'Request Instant Withdrawal (Demo)'}
            </GoldButton>
          </form>
        </GlassCard>

        <GlassCard className="min-w-0 space-y-4 xl:col-span-6">
          <div>
            <h2 className="text-base font-semibold text-white">
              30% Activation Wallet (Downline-Only)
            </h2>
            <p className="text-xs text-[#A5A5A5]">
              Activate new staking packages exclusively for downline members. Self-activation is
              enforced as blocked.
            </p>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#1677FF]/40 bg-[#090909] p-4">
            <div>
              <span className="text-xs text-[#A5A5A5]">Activation Wallet Balance</span>
              <p className="font-mono text-2xl font-bold tabular-nums text-[#60A5FA]">
                {formatUSDT(activationWalletUSDT)}
              </p>
            </div>
            <Send className="h-6 w-6 text-[#60A5FA]" />
          </div>

          <form onSubmit={handleDownlineActivation} className="space-y-3">
            <div>
              <label
                htmlFor="downline-wallet"
                className="mb-1 block text-xs font-medium text-[#D4D4D8]"
              >
                Downline Member Wallet Address
              </label>
              <input
                id="downline-wallet"
                type="text"
                value={downlineAddress}
                onChange={(e) => setDownlineAddress(e.target.value)}
                placeholder="e.g. 0xDemo...4a18 (your own wallet is blocked)"
                className="w-full rounded-xl border border-white/15 bg-[#090909] px-3.5 py-2.5 text-sm font-mono text-white focus:border-[#F5B51B] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="downline-plan"
                  className="mb-1 block text-xs font-medium text-[#D4D4D8]"
                >
                  Package Plan
                </label>
                <select
                  id="downline-plan"
                  value={downlinePlanId}
                  onChange={(e) => setDownlinePlanId(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#090909] px-3 py-2.5 text-sm text-white focus:border-[#F5B51B] focus:outline-none"
                >
                  {STAKING_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} ({plan.durationDays}d)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="downline-amt"
                  className="mb-1 block text-xs font-medium text-[#D4D4D8]"
                >
                  Amount (USDT)
                </label>
                <input
                  id="downline-amt"
                  type="number"
                  min="10"
                  value={downlineAmount}
                  onChange={(e) => setDownlineAmount(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#090909] px-3.5 py-2.5 text-sm font-mono text-white focus:border-[#F5B51B] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-start gap-2 text-[11px] text-[#A5A5A5]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B51B]" />
              <span>
                Contract rule enforced: attempting to enter your connected wallet (
                {walletAddress || 'disconnected'}) is blocked.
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

      <GlassCard className="min-w-0 space-y-4">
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
