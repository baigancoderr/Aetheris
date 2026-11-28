import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Crown, Users, Gift, Award, Scale, ArrowRight } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import StatCard from '../components/common/StatCard';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import DataTable from '../components/common/DataTable';
import { LEADERBOARD_DATA } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import useWallet from '../hooks/useWallet';
import { formatUSDT, shortenAddress } from '../utils/formatCurrency';

const PERIODS = ['Daily', 'Weekly', 'Monthly', 'All Time'];
const CATEGORIES = [
  { id: 'builders', label: 'Top Team Builders' },
  { id: 'staking', label: 'Top Staking Volume' },
  { id: 'referral', label: 'Top Referral Income' },
  { id: 'ranks', label: 'Top Leadership Ranks' },
];

export default function Leaderboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { walletAddress } = useWallet();
  const [period, setPeriod] = useState('All Time');
  const [category, setCategory] = useState('builders');

  const rows = useMemo(() => {
    const base = [...(LEADERBOARD_DATA[period] || LEADERBOARD_DATA['All Time'])];
    if (category === 'referral') {
      base.sort((a, b) => b.totalRewards - a.totalRewards);
    } else if (category === 'staking') {
      base.sort((a, b) => b.teamVolume - a.teamVolume);
    } else if (category === 'ranks') {
      base.sort((a, b) => b.directs - a.directs);
    }
    return base.map((item, idx) => ({ ...item, rank: idx + 1 }));
  }, [period, category]);

  const top3 = rows.slice(0, 3);

  const userRow = {
    rank: user.leaderboardPosition,
    name: `${user.name} (YOU)`,
    wallet: shortenAddress(walletAddress || '0xDemo...9e2b', 6, 4),
    teamVolume: 151_750,
    directs: 87,
    rankTier: user.rank,
    rewardShare: '3.0%',
    totalRewards: 4860,
    isCurrentUser: true,
  };

  const tableRows = useMemo(() => [...rows, userRow], [rows, userRow.wallet]);

  const columns = [
    {
      header: 'Rank',
      accessor: 'rank',
      render: (row) => (
        <span
          className={`font-mono font-bold ${
            row.rank === 1
              ? 'text-[#FFE08A]'
              : row.rank === 2
              ? 'text-[#E2E8F0]'
              : row.rank === 3
              ? 'text-[#F59E0B]'
              : row.isCurrentUser
              ? 'text-[#F5B51B]'
              : 'text-[#A5A5A5]'
          }`}
        >
          #{row.rank}
        </span>
      ),
    },
    {
      header: 'Leader',
      accessor: 'name',
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gold-gradient text-[#0A0804] font-bold text-xs flex items-center justify-center shrink-0">
            {row.name.slice(0, 2).toUpperCase()}
          </div>
          <span className={`font-semibold ${row.isCurrentUser ? 'text-[#FFE08A]' : 'text-white'}`}>
            {row.name}
          </span>
        </div>
      ),
    },
    {
      header: 'Wallet',
      accessor: 'wallet',
      render: (row) => <span className="font-mono text-xs text-[#A5A5A5]">{row.wallet}</span>,
    },
    {
      header: 'Team Volume',
      accessor: 'teamVolume',
      align: 'right',
      render: (row) => <span className="font-semibold text-white">{formatUSDT(row.teamVolume, 0)}</span>,
    },
    {
      header: 'Directs',
      accessor: 'directs',
      align: 'right',
      render: (row) => <span className="font-mono text-[#D4D4D8]">{row.directs.toLocaleString()}</span>,
    },
    {
      header: 'Leadership Rank',
      accessor: 'rankTier',
      render: (row) => {
        const isDiamond = row.rankTier.includes('Diamond');
        return (
          <span
            className={`font-semibold text-xs ${
              isDiamond
                ? 'text-[#38BDF8]'
                : row.rankTier.includes('Platinum')
                ? 'text-[#C084FC]'
                : row.rankTier.includes('Gold')
                ? 'text-[#FFE08A]'
                : 'text-[#D4D4D8]'
            }`}
          >
            {isDiamond ? '◆ ' : ''}
            {row.rankTier}
          </span>
        );
      },
    },
    {
      header: 'Total Rewards',
      accessor: 'totalRewards',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold text-[#16C784]">
          {formatUSDT(row.totalRewards, 0)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        title="LEADERBOARD"
        icon={Trophy}
        subtitle="Recognize Top Builders · Rise Through the Ranks. Track global leadership rankings, Diamond Sovereign royalty qualifiers, and Epoch 1 pool shares (Demo Data)."
        actions={
          <>
            <GoldButton size="sm" variant="outline" onClick={() => navigate('/my-team')}>
              View My Team
            </GoldButton>
            <GoldButton size="sm" onClick={() => navigate('/rewards')}>
              Claim Rewards
              <ArrowRight className="w-3.5 h-3.5" />
            </GoldButton>
          </>
        }
      />

      {/* Top 4 KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Your Rank" value={user.rank} subValue="3.0% Daily Override" icon={Crown} highlight />
        <StatCard label="Your Team Volume" value="$125,750" subValue="Demo Active Business" icon={Users} />
        <StatCard label="Your Global Position" value={`#${user.leaderboardPosition}`} subValue="Top 5% Builders" icon={Award} />
        <StatCard label="Daily Halving Pool" value="1,750 AETHX" subValue="Epoch 1 · 72 Days Left" icon={Gift} />
      </section>

      {/* Main Leaderboard + Top 3 Gold Podium */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <GlassCard className="xl:col-span-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Period Tabs */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#080808] border border-white/10 overflow-x-auto">
              {PERIODS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    period === p
                      ? 'bg-gold-gradient text-[#0A0804]'
                      : 'text-[#A5A5A5] hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Category Selector */}
            <select
              aria-label="Leaderboard category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl bg-[#090909] border border-[#F5B51B]/35 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#F5B51B]"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <DataTable
            columns={columns}
            data={tableRows}
            rowKey="name"
            searchable
            searchPlaceholder="Search leader name or wallet..."
            highlightRowPredicate={(row) => Boolean(row.isCurrentUser)}
          />
        </GlassCard>

        {/* Right Side: Gold Podium + Balanced Rank Progress */}
        <div className="xl:col-span-4 flex flex-col gap-5">
          <GlassCard className="space-y-4">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-[#F5B51B]" />
              <h2 className="text-base font-semibold text-white">Top 3 Champions</h2>
            </div>

            {/* Podium Display: 2nd, 1st, 3rd */}
            <div className="grid grid-cols-3 gap-2.5 items-end pt-3 text-center">
              {/* 2nd */}
              {top3[1] && (
                <div className="rounded-xl bg-[#090909] border border-white/15 p-3 space-y-1.5">
                  <div className="w-10 h-10 mx-auto rounded-full bg-slate-300/20 border border-slate-300/60 text-slate-200 font-bold text-xs flex items-center justify-center">
                    #2
                  </div>
                  <p className="text-xs font-semibold text-white truncate">{top3[1].name}</p>
                  <p className="text-[11px] font-mono text-[#A5A5A5]">{top3[1].rewardShare}</p>
                </div>
              )}

              {/* 1st Gold Sovereign */}
              {top3[0] && (
                <div className="rounded-xl bg-gradient-to-b from-[#2A1F08] to-[#0D0A04] border border-[#F5B51B] p-3.5 space-y-1.5 shadow-[0_0_24px_-8px_rgba(245,181,27,0.65)]">
                  <Crown className="w-4 h-4 text-[#FFE08A] mx-auto" />
                  <div className="w-12 h-12 mx-auto rounded-full bg-gold-gradient text-[#0A0804] font-bold text-sm flex items-center justify-center">
                    #1
                  </div>
                  <p className="text-xs font-bold text-[#FFE08A] truncate">{top3[0].name}</p>
                  <p className="text-[10px] font-semibold text-[#38BDF8]">◆ R5 Diamond</p>
                  <p className="text-[11px] font-mono text-white">{top3[0].rewardShare}</p>
                </div>
              )}

              {/* 3rd */}
              {top3[2] && (
                <div className="rounded-xl bg-[#090909] border border-[#F59E0B]/40 p-3 space-y-1.5">
                  <div className="w-10 h-10 mx-auto rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/60 text-[#FCD34D] font-bold text-xs flex items-center justify-center">
                    #3
                  </div>
                  <p className="text-xs font-semibold text-white truncate">{top3[2].name}</p>
                  <p className="text-[11px] font-mono text-[#A5A5A5]">{top3[2].rewardShare}</p>
                </div>
              )}
            </div>
          </GlassCard>

          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#F5B51B]" />
                <h2 className="text-base font-semibold text-white">Your Rank Progress</h2>
              </div>
              <span className="text-xs font-mono text-[#FFE08A]">50 : 50 Rule</span>
            </div>

            <div className="space-y-2 text-xs tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#FFE08A] font-semibold">R3 Gold → R4 Platinum</span>
                <span className="font-mono text-white">$50,000 / $100,000</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-1/2 bg-gold-gradient rounded-full" />
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-3 text-xs tabular-nums">
              <div>
                <span className="text-[#A5A5A5] block">Strong Leg Cap</span>
                <span className="font-mono font-semibold text-[#16C784]">50.0% Met</span>
              </div>
              <div>
                <span className="text-[#A5A5A5] block">Other Legs Share</span>
                <span className="font-mono font-semibold text-[#60A5FA]">50.0% Met</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
