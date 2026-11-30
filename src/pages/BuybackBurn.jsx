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
  const sellTaxItems = [
    {
      label: 'Instant burn',
      amount: PROTOCOL_METRICS.sellTaxBreakdown.burn,
      detail: 'Sent permanently to the burn address',
      color: 'text-[#FF8A3D]',
    },
    {
      label: 'Auto-liquidity',
      amount: PROTOCOL_METRICS.sellTaxBreakdown.liquidity,
      detail: 'Added to PancakeSwap V3 liquidity',
      color: 'text-[#F5B51B]',
    },
    {
      label: 'Staking pool refill',
      amount: PROTOCOL_METRICS.sellTaxBreakdown.staking,
      detail: 'Recycles sold tokens back to stakers',
      color: 'text-[#16C784]',
    },
    {
      label: 'Creator revenue',
      amount: PROTOCOL_METRICS.sellTaxBreakdown.creator,
      detail: 'Converted to USDT',
      color: 'text-[#60A5FA]',
    },
  ];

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
      render: (row) => (
        <span className="font-mono text-[#FFE08A]">
          {row.usdtSpent == null ? '—' : formatUSDT(row.usdtSpent)}
        </span>
      ),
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
        subtitle="Four mechanisms are designed to reduce circulating supply: deposit auto-burn, 9.9% sell tax, V3 fee-harvest buyback, and compound-to-burn. Demo preview only; on-chain mechanisms are not live."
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
          subValue="Deposit + V3 fee mechanisms"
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

      {/* Full-width burn trend followed by mechanism details */}
      <section className="space-y-5">
        <GlassCard className="space-y-4">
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

          <div className="h-[320px] w-full sm:h-[360px]">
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

        <GlassCard className="space-y-4">
          <div>
            <h2 className="text-base font-semibold text-white">Hyper-Deflationary Burn System</h2>
            <p className="mt-1 text-xs text-[#A5A5A5]">
              Automated supply-reduction mechanisms · Demo specification
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 text-xs md:grid-cols-2">
            <article className="flex flex-col justify-between rounded-xl border border-[#F5B51B]/30 bg-[#090909] p-3.5 md:order-1 md:min-h-[132px]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-white">Deposit auto-burn</h3>
                <span className="shrink-0 font-mono font-bold text-[#FFE08A]">10%</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[#A5A5A5]">
                Every USDT deposit buys $AETHX and burns it instantly to{' '}
                <span className="font-mono text-[#FFE08A]">0x000...dEaD</span>.
              </p>
            </article>

            <article className="flex flex-col justify-between space-y-2.5 rounded-xl border border-white/10 bg-[#090909] p-3.5 md:order-3 md:min-h-[240px]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-1.5 font-semibold text-white">
                  <Percent className="h-3.5 w-3.5 text-[#F5B51B]" />
                  Sell tax
                </h3>
                <span className="shrink-0 font-mono font-bold text-[#F5B51B]">
                  {PROTOCOL_METRICS.sellTaxTotal.toFixed(1)}% total
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {sellTaxItems.map((item) => (
                  <div key={item.label} className="rounded-lg bg-white/[0.04] p-2.5">
                    <p className={`font-mono text-sm font-bold ${item.color}`}>
                      {item.amount.toFixed(1)}%
                    </p>
                    <p className="mt-0.5 font-medium text-white">{item.label}</p>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-[#A5A5A5]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#090909] p-3.5 md:order-4 md:min-h-[240px]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-white">V3 fee-harvest buyback</h3>
                <span className="shrink-0 font-mono font-bold text-[#FFE08A]">100% of fees</span>
              </div>
              <p className="mt-1.5 text-[#A5A5A5]">
                Protocol-owned PancakeSwap V3 trading fees are split automatically:
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-white/[0.04] p-2">
                  <p className="font-mono font-bold text-[#FF8A3D]">20%</p>
                  <p className="mt-0.5 text-[10px] text-[#A5A5A5]">Buyback & burn</p>
                </div>
                <div className="rounded-lg bg-white/[0.04] p-2">
                  <p className="font-mono font-bold text-[#F5B51B]">60%</p>
                  <p className="mt-0.5 text-[10px] text-[#A5A5A5]">Creator USDT</p>
                </div>
                <div className="rounded-lg bg-white/[0.04] p-2">
                  <p className="font-mono font-bold text-[#16C784]">20%</p>
                  <p className="mt-0.5 text-[10px] text-[#A5A5A5]">R5 quarterly pool</p>
                </div>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-xl border border-[#16C784]/25 bg-[#090909] p-3.5 md:order-2 md:min-h-[132px]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-white">Compound-to-burn</h3>
                <span className="shrink-0 font-mono font-bold text-[#16C784]">+5% APY</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[#A5A5A5]">
                Auto-compounding burns 1% of the compounded amount while granting the user a +5%
                APY boost.
              </p>
            </article>

            <div className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[11px] leading-relaxed text-[#A5A5A5] md:col-span-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#16C784]" />
              <p>
                Fixed supply: {formatToken(PROTOCOL_METRICS.totalFixedSupply, 0, '')} $AETHX · zero mint.
                These mechanisms are specifications; contracts are not deployed.
              </p>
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
