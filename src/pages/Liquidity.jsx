import {
  Droplets,
  Lock,
  Shield,
  TrendingUp,
  Layers,
  ExternalLink,
  Info,
  Clock,
} from 'lucide-react';
import PageHero from '../components/common/PageHero';
import StatCard from '../components/common/StatCard';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import VolumeChart from '../components/charts/VolumeChart';
import {
  LIQUIDITY_BANDS,
  LIQUIDITY_TRANSACTIONS,
  PROTOCOL_METRICS,
} from '../data/mockData';
import { formatToken, formatUSDT } from '../utils/formatCurrency';

export default function Liquidity() {
  const txColumns = [
    { header: 'Date (UTC)', accessor: 'date' },
    {
      header: 'Operation',
      accessor: 'type',
      render: (row) => <span className="font-semibold text-white">{row.type}</span>,
    },
    {
      header: 'USDT Added',
      accessor: 'usdtIn',
      align: 'right',
      render: (row) => <span className="text-[#16C784] font-semibold">{formatUSDT(row.usdtIn)}</span>,
    },
    {
      header: '$AETHX Paired',
      accessor: 'aethxPaired',
      align: 'right',
      render: (row) => <span className="text-[#FFE08A]">{formatToken(row.aethxPaired)}</span>,
    },
    { header: 'V3 Price Band', accessor: 'band' },
    {
      header: 'Reference',
      accessor: 'txLabel',
      render: (row) => <StatusBadge status={row.txLabel} variant="warning" />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        title="CONCENTRATED LIQUIDITY"
        icon={Droplets}
        subtitle="PancakeSwap V3 single-sided ascending liquidity bands (40% DEX allocation = 8,400,000 $AETHX) designed around a $0.2500 USDT base floor tick."
        actions={
          <>
            <a
              href="https://pancakeswap.finance/liquidity"
              target="_blank"
              rel="noreferrer"
            >
              <GoldButton size="sm" variant="outline">
                PancakeSwap V3
                <ExternalLink className="w-3.5 h-3.5" />
              </GoldButton>
            </a>
            <a
              href="https://bscscan.com"
              target="_blank"
              rel="noreferrer"
            >
              <GoldButton size="sm" variant="ghost">
                BscScan Explorer
                <ExternalLink className="w-3.5 h-3.5" />
              </GoldButton>
            </a>
          </>
        }
      />

      {/* Architecture Transparency Notice */}
      <div className="rounded-2xl bg-[#1677FF]/10 border border-[#1677FF]/35 px-4 py-3.5 flex items-start gap-3 text-xs text-[#DBEAFE] leading-relaxed">
        <Info className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
        <p>
          <strong className="text-white">Liquidity Floor Design Notice:</strong> The $0.2500 USDT
          base floor architecture reflects the protocol&apos;s intended initial PancakeSwap V3
          concentrated liquidity deployment design (zero initial liquidity ticks below $0.2500) and
          is not an independently guaranteed secondary market price. Live pool metrics below are
          displayed in <strong>Demo Mode</strong> until mainnet pool deployment completes.
        </p>
      </div>

      {/* 5 Liquidity KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatCard
          label="Total LP Liquidity (Demo)"
          value={formatUSDT(PROTOCOL_METRICS.lockedLpUSDT, 0)}
          subValue="PancakeSwap V3 Pool"
          icon={Droplets}
        />
        <StatCard
          label="Planned LP Lock Term"
          value="2 Years"
          subValue="PinkSale Lock · Pending"
          icon={Lock}
        />
        <StatCard
          label="Initial Floor USDT Backing"
          value={formatUSDT(PROTOCOL_METRICS.baseFloorUSDT, 0)}
          subValue="Paired w/ 100,000 $AETHX"
          icon={Shield}
        />
        <StatCard
          label="Current $AETHX Price"
          value={`$${PROTOCOL_METRICS.currentDemoPrice.toFixed(4)}`}
          subValue="USDT · Demo Feed"
          delta="+4.21%"
          icon={TrendingUp}
        />
        <StatCard
          label="DEX Token Allocation"
          value="8,400,000"
          subValue="40% of 21M Fixed Supply"
          icon={Layers}
        />
      </section>

      {/* Concentrated Liquidity Price Band Chart + Architecture Specs */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <GlassCard className="xl:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-white">
                PancakeSwap V3 Ascending Liquidity Bands ($0.2500 – $5.0000)
              </h2>
              <p className="text-xs text-[#A5A5A5]">
                Distribution of 8,400,000 $AETHX across base paired floor and ascending single-sided bands
              </p>
            </div>
            <span className="text-xs font-mono text-[#FFE08A]">40% DEX Share</span>
          </div>

          <VolumeChart
            data={LIQUIDITY_BANDS}
            xKey="band"
            barKey="aethx"
            barLabel="Allocated $AETHX"
            barColor="#F5B51B"
            secondaryKey="usdtBacking"
            secondaryLabel="USDT Liquidity Backing (Demo)"
            secondaryColor="#1677FF"
            height={270}
          />
        </GlassCard>

        <GlassCard className="xl:col-span-5 space-y-4">
          <h2 className="text-base font-semibold text-white">V3 Pool & PinkSale Lock Design</h2>

          <div className="space-y-3 text-xs">
            <div className="rounded-xl bg-[#090909] border border-[#F5B51B]/30 p-3.5 space-y-1.5">
              <div className="flex justify-between">
                <span className="font-semibold text-[#FFE08A]">Base Floor Band ($0.2500)</span>
                <span className="font-mono text-white">100% USDT Backed</span>
              </div>
              <p className="text-[#A5A5A5] leading-relaxed">
                $25,000 USDT from the 250 Founding Pioneers liquidity pool paired with exactly
                100,000 $AETHX at the $0.2500 price tick.
              </p>
            </div>

            <div className="rounded-xl bg-[#090909] border border-white/10 p-3.5 space-y-1.5">
              <div className="flex justify-between">
                <span className="font-semibold text-white">Ascending Bands ($0.2600–$5.0000)</span>
                <span className="font-mono text-[#FFE08A]">8,300,000 $AETHX</span>
              </div>
              <p className="text-[#A5A5A5] leading-relaxed">
                Remaining 8.3M $AETHX deployed as single-sided ascending liquidity above $0.2500,
                deepened continuously by 70% of staking deposits (35% buy + 35% pair) and 2% sell tax.
              </p>
            </div>

            <div className="rounded-xl bg-[#090909] border border-white/10 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#F5B51B]" />
                  LP NFT Lock Status (PinkSale)
                </span>
                <StatusBadge status="Pending Deployment" variant="warning" />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-[#A5A5A5]">
                <div>
                  <span className="block text-[#737373]">Planned Lock Provider</span>
                  <span className="text-white font-medium">PinkSale Finance</span>
                </div>
                <div>
                  <span className="block text-[#737373]">Initial Lock Duration</span>
                  <span className="text-white font-medium">2 Years (730 Days)</span>
                </div>
                <div>
                  <span className="block text-[#737373]">LP Position Standard</span>
                  <span className="text-white font-medium">PancakeSwap V3 NFT</span>
                </div>
                <div>
                  <span className="block text-[#737373]">Lock Verification Link</span>
                  <span className="text-[#F5B51B] font-medium">Published at Launch</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Liquidity Distribution Table */}
      <GlassCard className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Liquidity Band Distribution Schedule</h2>
          <p className="text-xs text-[#A5A5A5]">
            Intended initial PancakeSwap V3 allocation across price ticks
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px] text-xs">
            <thead>
              <tr className="border-b border-[#F5B51B]/25 text-[#A5A5A5]">
                <th className="py-2.5 px-3">Price Band</th>
                <th className="py-2.5 px-3">Band Type</th>
                <th className="py-2.5 px-3 text-right">Allocated $AETHX</th>
                <th className="py-2.5 px-3 text-right">Share of DEX Pool</th>
                <th className="py-2.5 px-3 text-right">Demo USDT Depth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] tabular-nums">
              {LIQUIDITY_BANDS.map((b) => (
                <tr key={b.band} className="hover:bg-white/[0.02]">
                  <td className="py-2.5 px-3 font-mono font-semibold text-[#FFE08A]">{b.band}</td>
                  <td className="py-2.5 px-3 text-[#D4D4D8]">{b.type}</td>
                  <td className="py-2.5 px-3 text-right font-mono text-white">
                    {b.aethx.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-[#A5A5A5]">
                    {((b.aethx / PROTOCOL_METRICS.dexAllocationTokens) * 100).toFixed(2)}%
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-[#16C784]">
                    {formatUSDT(b.usdtBacking, 0)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Recent Liquidity Transactions */}
      <GlassCard className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Liquidity Operations History (Demo)</h2>
          <p className="text-xs text-[#A5A5A5]">
            Sample automated Buy-and-Pair and Sell Tax LP reinforcement entries
          </p>
        </div>
        <DataTable columns={txColumns} data={LIQUIDITY_TRANSACTIONS} />
      </GlassCard>
    </div>
  );
}
