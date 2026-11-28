import { useMemo, useState } from 'react';
import {
  Users,
  TrendingUp,
  Crown,
  UserPlus,
  Scale,
  CheckCircle2,
  Copy,
  Filter,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import StatCard from '../components/common/StatCard';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import {
  LEADERSHIP_RANKS,
  REFERRAL_LEVELS,
  TEAM_TABLE_MEMBERS,
} from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import useWallet from '../hooks/useWallet';
import { formatUSDT, shortenAddress } from '../utils/formatCurrency';

const LEVEL_TABS = ['All', 1, 2, 3, 4, 5];
const STATUS_FILTERS = ['All', 'Active', 'Inactive'];

export default function MyTeam() {
  const { user } = useAuth();
  const { walletAddress } = useWallet();

  const [selectedLevel, setSelectedLevel] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const strongLegVolume = 54200;
  const otherLegsVolume = 71550;
  const totalTeamVolume = strongLegVolume + otherLegsVolume;
  const nextRankTarget = 100000;
  const qualifyingStrong = Math.min(strongLegVolume, nextRankTarget * 0.5);
  const qualifyingOther = Math.min(otherLegsVolume, nextRankTarget * 0.5);
  const refUrl = `https://aetherisdefi.com/ref/${shortenAddress(
    walletAddress || '0xDemo...9e2b',
    6,
    4
  )}`;

  const handleCopyRef = () => {
    navigator.clipboard?.writeText(refUrl);
    toast.success('Referral link copied to clipboard');
  };

  const levelCounts = useMemo(() => {
    const counts = { All: TEAM_TABLE_MEMBERS.length, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    TEAM_TABLE_MEMBERS.forEach((m) => {
      if (counts[m.level] !== undefined) counts[m.level] += 1;
    });
    return counts;
  }, []);

  const filteredMembers = useMemo(() => {
    return TEAM_TABLE_MEMBERS.filter((member) => {
      const matchesLevel = selectedLevel === 'All' || member.level === selectedLevel;
      const matchesStatus = statusFilter === 'All' || member.status === statusFilter;
      return matchesLevel && matchesStatus;
    });
  }, [selectedLevel, statusFilter]);

  const filteredSummary = useMemo(() => {
    const totalStake = filteredMembers.reduce((sum, m) => sum + m.selfStake, 0);
    const totalBusiness = filteredMembers.reduce((sum, m) => sum + m.teamBusiness, 0);
    return { totalStake, totalBusiness };
  }, [filteredMembers]);

  const handleSelectLevelCard = (levelNum) => {
    setSelectedLevel(levelNum);
    document.getElementById('team-network-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const teamColumns = [
    {
      header: 'Member',
      accessor: 'name',
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F5B51B]/25 to-[#D99000]/10 border border-[#F5B51B]/45 text-[#FFE08A] font-semibold text-xs flex items-center justify-center shrink-0">
            {row.name
              .split(' ')
              .map((p) => p[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div>
            <p className="font-semibold text-white">{row.name}</p>
            <p className="text-[11px] font-mono text-[#A5A5A5]">{row.wallet}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Level',
      accessor: 'level',
      align: 'center',
      render: (row) => (
        <span className="font-mono text-xs font-semibold text-[#FFE08A]">
          Level {row.level}
        </span>
      ),
    },
    {
      header: 'Leg',
      accessor: 'leg',
      render: (row) => (
        <span
          className={`text-xs font-medium ${
            row.leg === 'Strong Leg' ? 'text-[#16C784]' : 'text-[#60A5FA]'
          }`}
        >
          {row.leg}
        </span>
      ),
    },
    {
      header: 'Sponsor',
      accessor: 'sponsor',
      render: (row) => <span className="text-xs text-[#D4D4D8]">{row.sponsor}</span>,
    },
    {
      header: 'Rank',
      accessor: 'rank',
      render: (row) => (
        <span
          className={`text-xs font-semibold ${
            row.rank.includes('Silver')
              ? 'text-[#E2E8F0]'
              : row.rank.includes('Bronze')
              ? 'text-[#F5B51B]'
              : 'text-[#A5A5A5]'
          }`}
        >
          {row.rank}
        </span>
      ),
    },
    {
      header: 'Self Stake',
      accessor: 'selfStake',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold text-white">{formatUSDT(row.selfStake)}</span>
      ),
    },
    {
      header: 'Team Business',
      accessor: 'teamBusiness',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold text-[#FFE08A]">
          {formatUSDT(row.teamBusiness)}
        </span>
      ),
    },
    {
      header: 'Joined',
      accessor: 'joinDate',
      render: (row) => <span className="text-xs text-[#A5A5A5]">{row.joinDate}</span>,
    },
    {
      header: 'Status',
      accessor: 'status',
      align: 'right',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        title="MY TEAM"
        icon={Users}
        subtitle="Build Your Network · Grow Together · Earn More. Filter your 5-level team directory by level, inspect leg volumes, and track 50:50 leadership rank milestones."
        actions={
          <GoldButton size="sm" onClick={handleCopyRef}>
            <Copy className="w-4 h-4" />
            Copy Referral Link
          </GoldButton>
        }
      />

      {/* Top 4 KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Team Members"
          value="1,248"
          subValue="Demo Network"
          delta="+12%"
          icon={Users}
        />
        <StatCard
          label="Total Team Volume"
          value={formatUSDT(totalTeamVolume, 0)}
          subValue="Active Staking Business"
          delta="+8.5%"
          icon={TrendingUp}
        />
        <StatCard
          label="Current Rank"
          value={user.rank}
          subValue="3.0% Daily Team ROI Override"
          icon={Crown}
          highlight
        />
        <StatCard
          label="Direct Referrals"
          value="87"
          subValue="Active Level 1 Members"
          delta="+5%"
          icon={UserPlus}
        />
      </section>

      {/* Level-Wise Clickable Overview Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-white">Five-Level Team Overview</h2>
          <span className="text-xs text-[#A5A5A5]">Click any level card to filter the team table</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {REFERRAL_LEVELS.map((lvl) => {
            const isSelected = selectedLevel === lvl.level;
            return (
              <GlassCard
                key={lvl.level}
                hoverable
                onClick={() => handleSelectLevelCard(lvl.level)}
                className={`space-y-3 cursor-pointer ${
                  isSelected
                    ? 'border-[#F5B51B] shadow-[0_0_24px_-8px_rgba(245,181,27,0.5)]'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#FFE08A]">Level {lvl.level}</span>
                  <span className="font-mono text-xs font-semibold text-[#16C784]">
                    {lvl.rate.toFixed(2)}%
                  </span>
                </div>
                <div className="space-y-1 tabular-nums">
                  <p className="text-xl font-bold text-white">{lvl.membersCount} Members</p>
                  <p className="text-xs text-[#A5A5A5]">
                    Volume: <strong className="text-white">{formatUSDT(lvl.volumeUSDT, 0)}</strong>
                  </p>
                </div>
                <div className="pt-2 border-t border-white/10 text-[11px] text-[#A5A5A5] tabular-nums">
                  Req: ${lvl.requiredStake} stake · {lvl.requiredDirects} direct
                  {lvl.requiredDirects > 1 ? 's' : ''}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Full-Width Level-Wise Team Network Table */}
      <GlassCard id="team-network-table" className="space-y-5 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-white">Team Network Directory (Level-Wise)</h2>
            <p className="text-xs text-[#A5A5A5]">
              Showing{' '}
              <strong className="text-white tabular-nums">{filteredMembers.length}</strong> sample
              members · Filtered Self Stake:{' '}
              <strong className="text-white font-mono tabular-nums">
                {formatUSDT(filteredSummary.totalStake, 0)}
              </strong>{' '}
              · Team Business:{' '}
              <strong className="text-[#FFE08A] font-mono tabular-nums">
                {formatUSDT(filteredSummary.totalBusiness, 0)}
              </strong>
            </p>
          </div>

          {/* Level-Wise Filter Bar + Status Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex items-center gap-1 p-1 rounded-xl bg-[#080808] border border-[#F5B51B]/25 overflow-x-auto max-w-full"
              role="tablist"
              aria-label="Filter team members by level"
            >
              {LEVEL_TABS.map((lvl) => {
                const active = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedLevel(lvl)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-gold-gradient text-[#0A0804]'
                        : 'text-[#A5A5A5] hover:text-white'
                    }`}
                  >
                    {lvl === 'All' ? `All (${levelCounts.All})` : `Level ${lvl} (${levelCounts[lvl]})`}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#F5B51B] shrink-0" />
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl bg-[#090909] border border-[#F5B51B]/35 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#F5B51B]"
              >
                {STATUS_FILTERS.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? 'All Statuses' : st}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <DataTable
          columns={teamColumns}
          data={filteredMembers}
          searchable
          searchPlaceholder="Search member, wallet, or sponsor..."
          pageSize={8}
          emptyTitle="No team members in this filter"
          emptyDescription="Switch to All Levels or clear the status/search filter to view your full 5-level team."
        />
      </GlassCard>

      {/* Bottom Row: Leadership Ranks + 50:50 Balanced Volume Rule */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <GlassCard className="xl:col-span-7 space-y-3.5">
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-[#F5B51B]" />
            <h2 className="text-base font-semibold text-white">Leadership Ranks (R1–R5)</h2>
          </div>

          <div className="space-y-2.5">
            {LEADERSHIP_RANKS.map((rank) => {
              const isCurrent = rank.code === user.rankCode;
              return (
                <div
                  key={rank.code}
                  className={`rounded-xl p-3.5 border transition-colors ${
                    isCurrent
                      ? 'bg-[#F5B51B]/14 border-[#F5B51B]/75'
                      : 'bg-[#090909] border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-display font-bold text-sm"
                        style={{ color: rank.color }}
                      >
                        {rank.code}
                      </span>
                      <span className="text-sm font-semibold text-white">{rank.name}</span>
                      {isCurrent && (
                        <span className="text-[11px] font-semibold text-[#FFE08A]">· Current</span>
                      )}
                    </div>
                    <span className="font-mono text-xs font-semibold text-white tabular-nums">
                      {formatUSDT(rank.totalVolume, 0)}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-[11px] text-[#A5A5A5]">
                    <span>{rank.roiShare}</span>
                    <span className="font-mono">
                      Strong {formatUSDT(rank.strongLegReq, 0)} / Others {formatUSDT(rank.otherLegsReq, 0)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="xl:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#F5B51B]" />
              <h2 className="text-base font-semibold text-white">
                50:50 Balanced Volume Qualification
              </h2>
            </div>
            <p className="text-xs text-[#A5A5A5] leading-relaxed">
              Strong Leg is capped at 50% of rank target; remaining 50% must come from all other
              legs combined. Target shown below for{' '}
              <strong className="text-white">R4 – Platinum ($100,000)</strong>:
            </p>

            <div className="space-y-3.5 text-xs tabular-nums">
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#D4D4D8]">Strong Leg (Max 50% Cap)</span>
                  <span className="font-mono text-[#16C784] font-semibold">
                    {formatUSDT(qualifyingStrong, 0)} / $50,000 (Capped)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-full bg-[#16C784] rounded-full" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#D4D4D8]">Other Legs Combined (Min 50%)</span>
                  <span className="font-mono text-[#FFE08A] font-semibold">
                    {formatUSDT(qualifyingOther, 0)} / $50,000
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-full bg-gold-gradient rounded-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#090909] border border-white/10 p-3.5 flex items-start gap-2.5 text-xs text-[#A5A5A5]">
            <CheckCircle2 className="w-4 h-4 text-[#16C784] shrink-0 mt-0.5" />
            <span>
              R5 Diamond Sovereign ($200,000 balanced volume) additionally requires 1 R4 Platinum
              leader in the Strong Leg and 1 R4 Platinum leader in Other Legs.
            </span>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
