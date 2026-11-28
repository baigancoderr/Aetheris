import { useMemo, useState } from 'react';
import {
  Share2,
  Copy,
  Users,
  UserCheck,
  Gift,
  CheckCircle2,
  Lock,
  Send,
  ExternalLink,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import StatCard from '../components/common/StatCard';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import { useDashboard } from '../context/DashboardContext';
import useWallet from '../hooks/useWallet';
import {
  REFERRAL_INCOME_HISTORY,
  REFERRAL_LEVELS,
  REFERRAL_MEMBERS,
} from '../data/mockData';
import { formatUSDT, shortenAddress } from '../utils/formatCurrency';

export default function Referral() {
  const { walletAddress } = useWallet();
  const { totalStakedUSDT, unclaimedReferralRewards, claimRewardBucket } = useDashboard();
  const [levelFilter, setLevelFilter] = useState('All');

  const activeDirectsCount = 87;
  const referralUrl = `https://aetherisdefi.com/ref/${shortenAddress(
    walletAddress || '0xDemo...9e2b',
    8,
    6
  )}`;

  const copyReferralLink = () => {
    navigator.clipboard?.writeText(referralUrl);
    toast.success('Referral URL copied to clipboard');
  };

  const shareReferral = (platform) => {
    const text = encodeURIComponent(
      `Join AETHERIS DEFI ($AETHX) on BNB Smart Chain — Fixed 21M supply & daily staking yields: ${referralUrl}`
    );
    if (platform === 'native' && navigator.share) {
      navigator
        .share({
          title: 'AETHERIS DEFI ($AETHX)',
          text: 'Join my AETHERIS DEFI referral network on BNB Smart Chain.',
          url: referralUrl,
        })
        .catch(() => {});
      return;
    }
    navigator.clipboard?.writeText(decodeURIComponent(text));
    toast.success(`Share message copied for ${platform}`);
  };

  const filteredMembers = useMemo(() => {
    if (levelFilter === 'All') return REFERRAL_MEMBERS;
    return REFERRAL_MEMBERS.filter((m) => `L${m.level}` === levelFilter);
  }, [levelFilter]);

  const memberColumns = [
    {
      header: 'Member',
      accessor: 'name',
      render: (row) => <span className="font-semibold text-white">{row.name}</span>,
    },
    {
      header: 'Wallet Address',
      accessor: 'wallet',
      render: (row) => <span className="font-mono text-xs text-[#A5A5A5]">{row.wallet}</span>,
    },
    { header: 'Joined', accessor: 'joinDate' },
    {
      header: 'Staking Amount',
      accessor: 'stakeUSDT',
      align: 'right',
      render: (row) => <span className="font-semibold text-white">{formatUSDT(row.stakeUSDT)}</span>,
    },
    {
      header: 'Level',
      accessor: 'level',
      align: 'center',
      render: (row) => <span className="font-mono text-[#FFE08A]">Level {row.level}</span>,
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  const incomeColumns = [
    { header: 'Date', accessor: 'date' },
    {
      header: 'Member',
      accessor: 'member',
      render: (row) => <span className="font-semibold text-white">{row.member}</span>,
    },
    { header: 'Level', accessor: 'level' },
    {
      header: 'Eligible Daily Reward',
      accessor: 'eligibleReward',
      align: 'right',
      render: (row) => <span>{formatUSDT(row.eligibleReward)}</span>,
    },
    {
      header: 'Commission',
      accessor: 'commission',
      align: 'right',
      render: (row) => (
        <span className="font-semibold text-[#16C784]">+{formatUSDT(row.commission)}</span>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        title="REFERRAL PROGRAM"
        icon={Share2}
        subtitle="Earn up to 18.50% across 5 referral levels calculated strictly on eligible daily staking rewards — zero principal dilution."
      />

      {/* Top 4 KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Referral Income Available"
          value={formatUSDT(unclaimedReferralRewards)}
          subValue="2% incentive pool fee on claim"
          icon={Gift}
          highlight
        />
        <StatCard
          label="Total Direct Referrals"
          value={String(activeDirectsCount)}
          subValue="Level 1 Network"
          delta="+5%"
          icon={Users}
        />
        <StatCard
          label="Total Team Referrals"
          value="741"
          subValue="Levels 1–5 Combined (Demo)"
          icon={Share2}
        />
        <StatCard
          label="Active Referrals"
          value="684"
          subValue="92.3% Active Stakers"
          icon={UserCheck}
        />
      </section>

      {/* Referral Link + QR Code + Claim Card */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <GlassCard className="xl:col-span-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="p-3.5 rounded-2xl bg-white shrink-0 border-2 border-[#F5B51B]/70 shadow-[0_0_24px_-6px_rgba(245,181,27,0.5)]">
            <QRCodeSVG
              value={referralUrl}
              size={132}
              bgColor="#FFFFFF"
              fgColor="#050505"
              level="M"
            />
          </div>

          <div className="flex-1 w-full space-y-4">
            <div>
              <h2 className="text-base font-semibold text-white">Your Unique Referral Link</h2>
              <p className="text-xs text-[#A5A5A5] mt-0.5">
                Share your link or QR code. Commissions accrue automatically whenever your downline
                earns daily staking rewards.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="flex-1 rounded-xl bg-[#090909] border border-[#F5B51B]/40 px-3.5 py-2.5 font-mono text-xs text-[#FFE08A] truncate">
                {referralUrl}
              </div>
              <GoldButton size="md" onClick={copyReferralLink}>
                <Copy className="w-4 h-4" />
                Copy Link
              </GoldButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <GoldButton size="sm" variant="outline" onClick={() => shareReferral('Telegram')}>
                <Send className="w-3.5 h-3.5" />
                Telegram
              </GoldButton>
              <GoldButton size="sm" variant="outline" onClick={() => shareReferral('X / Twitter')}>
                <ExternalLink className="w-3.5 h-3.5" />
                Share on X
              </GoldButton>
              <GoldButton size="sm" variant="outline" onClick={() => shareReferral('native')}>
                <Share2 className="w-3.5 h-3.5" />
                Share Invite
              </GoldButton>
            </div>
          </div>
        </GlassCard>

        {/* Referral Claim + 2% Incentive Pool Fee Notice */}
        <GlassCard className="xl:col-span-4 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-white">Claim Referral Commission</h2>
            <p className="text-3xl font-bold font-mono text-[#FFE08A] tabular-nums">
              {formatUSDT(unclaimedReferralRewards)}
            </p>
            <div className="text-xs text-[#A5A5A5] space-y-1 pt-1 tabular-nums">
              <div className="flex justify-between">
                <span>2% Incentive Pool Deduction</span>
                <span className="font-mono text-[#FF8080]">
                  -{formatUSDT(unclaimedReferralRewards * 0.02)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>70% Direct Withdrawable</span>
                <span className="font-mono text-[#16C784]">
                  {formatUSDT(unclaimedReferralRewards * 0.98 * 0.7)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>30% Activation Wallet (Downline)</span>
                <span className="font-mono text-[#60A5FA]">
                  {formatUSDT(unclaimedReferralRewards * 0.98 * 0.3)}
                </span>
              </div>
            </div>
          </div>

          <GoldButton
            fullWidth
            disabled={unclaimedReferralRewards <= 0}
            onClick={() => claimRewardBucket('referral')}
          >
            Claim Referral Income (Demo)
          </GoldButton>
        </GlassCard>
      </section>

      {/* Five-Level Commission & Eligibility Cards */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-white">
            Five-Level Daily Profit Commission (18.50% Total)
          </h2>
          <span className="text-xs text-[#A5A5A5] tabular-nums">
            Your Active Self-Stake: <strong className="text-white">{formatUSDT(totalStakedUSDT)}</strong> ·
            Directs: <strong className="text-white">{activeDirectsCount}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {REFERRAL_LEVELS.map((lvl) => {
            const unlocked =
              totalStakedUSDT >= lvl.requiredStake && activeDirectsCount >= lvl.requiredDirects;
            return (
              <GlassCard
                key={lvl.level}
                className={`space-y-3 ${unlocked ? 'border-[#F5B51B]/50' : 'opacity-80'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#A5A5A5]">Level {lvl.level}</span>
                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16C784]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Unlocked
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#A5A5A5]">
                      <Lock className="w-3.5 h-3.5" />
                      Locked
                    </span>
                  )}
                </div>

                <p className="text-2xl font-bold font-mono text-gold-gradient tabular-nums">
                  {lvl.rate.toFixed(2)}%
                </p>

                <div className="pt-2 border-t border-white/10 space-y-1 text-xs text-[#A5A5A5] tabular-nums">
                  <div className="flex justify-between">
                    <span>Min Self-Stake</span>
                    <span className="font-mono text-white">${lvl.requiredStake}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Directs</span>
                    <span className="font-mono text-white">{lvl.requiredDirects}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Earned (Demo)</span>
                    <span className="font-mono text-[#16C784]">{formatUSDT(lvl.earnedUSDT)}</span>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Referral Members Table */}
      <GlassCard className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-white">Referral Members</h2>
            <p className="text-xs text-[#A5A5A5]">Filter by referral tier or search by name/wallet</p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#080808] border border-white/10 overflow-x-auto">
            {['All', 'L1', 'L2', 'L3', 'L4', 'L5'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-gold-gradient text-[#0A0804]'
                    : 'text-[#A5A5A5] hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <DataTable
          columns={memberColumns}
          data={filteredMembers}
          searchable
          searchPlaceholder="Search member or wallet..."
          pageSize={6}
        />
      </GlassCard>

      {/* Referral Income History Table */}
      <GlassCard className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Referral Income History (Demo)</h2>
          <p className="text-xs text-[#A5A5A5]">
            Commissions credited from downline daily staking yield
          </p>
        </div>

        <DataTable columns={incomeColumns} data={REFERRAL_INCOME_HISTORY} pageSize={5} />
      </GlassCard>
    </div>
  );
}
