import { useState } from 'react';
import {
  Flame,
  RefreshCw,
  Layers,
  TrendingUp,
  ExternalLink,
  ShieldCheck,
  Percent,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import PageHero from '../components/common/PageHero';
import StatCard from '../components/common/StatCard';
import GlassCard from '../components/common/GlassCard';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import { BURN_HISTORY, BURN_TREND_DATA, PROTOCOL_METRICS } from '../data/mockData';
import { formatToken, formatUSDT } from '../utils/formatCurrency';

const RANGES = ['7D', '30D', '3M'];

export default function BuybackBurn() {
  const [range, setRange] = useState('7D');
  const chartData = BURN_TREND_DATA[range] || BURN_TREND_DATA['7D'];
  const burnedPercent = +(
    (PROTOCOL_METRICS.totalBurnedDemo / PROTOCOL_METRICS.totalFixedSupply) *
    100
  ).toFixed(2);

  const burnColumns = [
    { header: 'Date (UTC)', accessor: 'date' },
    {
      header: 'Trigger Source',
      accessor: 'source',
      render: (row) => <span className="font-semibold text-white">{row.source}</span>,
    },
    {
      header: 'USDT Buyback',
      accessor: 'usdtSpent',
      align: 'right',
      render: (row) => <span className="font-mono text-[#FFE08A]">{formatUSDT(row.usdtSpent)}</span>,
    },
    {
      header: 'Burned $AETHX',
      accessor: 'amountAETHX',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold text-[#FF8A3D]">
          {formatToken(row.amountAETHX)}
        </span>
      ),
    },
    {
      header: 'Burn Address',
      accessor: 'burnAddress',
      render: (row) => <span className="font-mono text-xs text-[#A5A5A5]">{row.burnAddress}</span>,
    },
    {
      header: 'Verification',
      accessor: 'txLabel',
      align: 'right',
      render: (row) => (
        <div className="inline-flex items-center gap-2">
          <StatusBadge status={row.txLabel} variant="warning" />
          <a
            href="https://bscscan.com/address/0x000000000000000000000000000000000000dEaD"
            target="_blank"
            rel="noreferrer"
            className="text-[#F5B51B] hover:text-[#FFE08A]"
            aria-label="Inspect dead burn address on BscScan"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        title="BUYBACK & BURN"
        icon={Flame}
        subtitle="Reduce Supply · Increase Scarcity · Drive Value. Strict 21,000,000 fixed supply with zero mint function — 15% of every USDT staking deposit and 3% of eligible sells burn $AETHX permanently."
      />

      {/* 4 Burn KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Tokens Burned (Demo)"
          value={formatToken(PROTOCOL_METRICS.totalBurnedDemo, 0, '')}
          subValue={`≈ ${burnedPercent}% of 21M Supply`}
          icon={Flame}
          highlight
        />
        <StatCard
          label="Total USDT Buybacks (Demo)"
          value={formatUSDT(PROTOCOL_METRICS.totalBuybackUSDT, 0)}
          subValue="15% Automated Deposit Allocation"
          delta="+12.5%"
          icon={RefreshCw}
        />
        <StatCard
          label="Circulating Supply (Demo)"
          value={formatToken(PROTOCOL_METRICS.circulatingSupplyDemo, 0, '')}
          subValue={`≈ ${(100 - burnedPercent).toFixed(2)}% Remaining`}
          icon={Layers}
        />
        <StatCard
          label="Burn Transactions (Demo)"
          value="148"
          subValue="Routed to 0x000...dEaD"
          icon={TrendingUp}
        />
      </section>

      {/* Burn Trend Chart + Deflationary Mechanism */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <GlassCard className="xl:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">Buyback & Burn Activity Trend</h2>
              <p className="text-xs text-[#A5A5A5]">
                Cumulative demo USDT buyback volume vs permanently burned $AETHX
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#080808] border border-white/10">
              {RANGES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRange(item)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    range === item
                      ? 'bg-gold-gradient text-[#0A0804]'
                      : 'text-[#A5A5A5] hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="burnGoldFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F5B51B" stopOpacity={0.38} />
                    <stop offset="95%" stopColor="#F5B51B" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="burnOrangeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF7A1A" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#FF7A1A" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="date"
                  stroke="#737373"
                  tick={{ fill: '#A5A5A5', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="#737373"
                  tick={{ fill: '#A5A5A5', fontSize: 11 }}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#101010',
                    border: '1px solid rgba(245,181,27,0.5)',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#FFFFFF',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="burnedAETHX"
                  name="Burned $AETHX"
                  stroke="#FF7A1A"
                  strokeWidth={2.2}
                  fill="url(#burnOrangeFill)"
                />
                <Area
                  type="monotone"
                  dataKey="buybackUSDT"
                  name="Buyback USDT ($)"
                  stroke="#F5B51B"
                  strokeWidth={2.2}
                  fill="url(#burnGoldFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="xl:col-span-5 space-y-4">
          <h2 className="text-base font-semibold text-white">Deflationary Engine & 6% Sell Tax</h2>

          <div className="space-y-3 text-xs">
            <div className="rounded-xl bg-[#090909] border border-[#F5B51B]/30 p-3.5 flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-white">1. 15% of Every Eligible USDT Deposit</p>
                <p className="mt-1 text-[#A5A5A5]">
                  Router executes market buy for $AETHX on PancakeSwap V3 and routes 100% directly
                  to <span className="font-mono text-[#FFE08A]">0x000...dEaD</span>.
                </p>
              </div>
              <span className="font-mono font-bold text-[#FFE08A] shrink-0">100% Burn</span>
            </div>

            <div className="rounded-xl bg-[#090909] border border-white/10 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-white flex items-center gap-1.5">
                  <Percent className="w-3.5 h-3.5 text-[#F5B51B]" />
                  2. Automated 6% Sell Tax Breakdown
                </p>
                <span className="font-mono font-bold text-[#F5B51B]">6.0% Total</span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-center tabular-nums">
                <div className="rounded-lg bg-white/[0.04] p-2.5">
                  <p className="text-base font-bold font-mono text-[#FF8A3D]">3.0%</p>
                  <p className="text-[11px] text-[#A5A5A5]">Token Burn</p>
                </div>
                <div className="rounded-lg bg-white/[0.04] p-2.5">
                  <p className="text-base font-bold font-mono text-[#F5B51B]">2.0%</p>
                  <p className="text-[11px] text-[#A5A5A5]">LP Reinforce</p>
                </div>
                <div className="rounded-lg bg-white/[0.04] p-2.5">
                  <p className="text-base font-bold font-mono text-[#16C784]">1.0%</p>
                  <p className="text-[11px] text-[#A5A5A5]">Reserve Fund</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#090909] border border-white/10 p-3.5 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#16C784] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-semibold text-white">Fixed Supply: 21,000,000 $AETHX · Zero Mint</p>
                <p className="text-[#A5A5A5]">
                  No mint function exists in the token bytecode specification. Every burned token
                  permanently raises the USDT-to-token backing ratio.
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Burn History Table */}
      <GlassCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-white">Burn History Ledger (Demo)</h2>
            <p className="text-xs text-[#A5A5A5]">
              Permanent burn entries routed to 0x000000000000000000000000000000000000dEaD
            </p>
          </div>
          <a
            href="https://bscscan.com/address/0x000000000000000000000000000000000000dEaD"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5B51B] hover:text-[#FFE08A]"
          >
            Inspect Burn Address on BscScan
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <DataTable
          columns={burnColumns}
          data={BURN_HISTORY}
          searchable
          searchPlaceholder="Search by source or ID..."
        />
      </GlassCard>
    </div>
  );
}
