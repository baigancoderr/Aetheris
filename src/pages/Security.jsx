import { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  FileText,
  ExternalLink,
  Copy,
  Layers,
  Search,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import StatCard from '../components/common/StatCard';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import StatusBadge from '../components/common/StatusBadge';
import DataTable from '../components/common/DataTable';
import { CONTRACT_REGISTRY } from '../services/contractService';
import { PROTOCOL_METRICS, TOKEN_ALLOCATIONS } from '../data/mockData';
import { formatToken, formatUSDT } from '../utils/formatCurrency';

const SECURITY_ACTIVITY_LOGS = [
  {
    id: 'SEC-01',
    date: 'Spec v2.0',
    module: 'Token Bytecode Design',
    detail: 'Fixed 21,000,000 $AETHX supply with zero mint function specified.',
    status: 'Pending Deployment',
  },
  {
    id: 'SEC-02',
    date: 'Spec v2.0',
    module: 'PancakeSwap V3 LP Lock',
    detail: '2-Year PinkSale NFT lock scheduled for 100% of initial V3 LP positions.',
    status: 'Pending Deployment',
  },
  {
    id: 'SEC-03',
    date: 'Spec v2.0',
    module: 'Third-Party Smart Contract Audit',
    detail: 'Independent security audit report will be published here once completed.',
    status: 'Pending Audit',
  },
  {
    id: 'SEC-04',
    date: 'Spec v2.0',
    module: 'Withdrawal Circuit Breaker',
    detail: '24-hour cooling window enforced on withdrawals ≥ $500 USDT cumulative.',
    status: 'Specified',
  },
];

export default function Security() {
  const [txLookup, setTxLookup] = useState('');

  const handleCopy = (text, label) => {
    if (!text) return;
    navigator.clipboard?.writeText(text);
    toast.success(`${label} copied`);
  };

  const handleTxLookup = (e) => {
    e.preventDefault();
    const trimmed = txLookup.trim();
    if (!trimmed) {
      toast.error('Enter a transaction hash or contract address to inspect on BscScan.');
      return;
    }
    toast('BscScan verification lookup ready — external links open bscscan.com', { icon: '🔎' });
  };

  const logColumns = [
    { header: 'Ref', accessor: 'id', render: (r) => <span className="font-mono text-[#FFE08A]">{r.id}</span> },
    { header: 'Milestone', accessor: 'date' },
    {
      header: 'Security Module',
      accessor: 'module',
      className: 'min-w-[150px]',
      render: (r) => (
        <span className="font-semibold text-white whitespace-normal block">{r.module}</span>
      ),
    },
    {
      header: 'Details',
      accessor: 'detail',
      className: 'min-w-[280px] sm:min-w-[340px]',
      render: (r) => <span className="text-xs text-[#A5A5A5] whitespace-normal block">{r.detail}</span>,
    },
    {
      header: 'Status',
      accessor: 'status',
      align: 'right',
      render: (r) => <StatusBadge status={r.status} variant="warning" />,
    },
  ];

  const contractEntries = Object.entries(CONTRACT_REGISTRY);

  return (
    <div className="space-y-6">
      <PageHero
        title="PROTOCOL SECURITY"
        icon={ShieldCheck}
        subtitle="Transparent on-chain security specifications, fixed supply parameters, Proof-of-Reserve invariant, and honest pre-deployment verification status."
      />

      {/* Strict Pre-Deployment Honesty Banner */}
      <div className="rounded-2xl bg-[#F5B51B]/10 border border-[#F5B51B]/45 px-4 py-3.5 flex items-start gap-3 text-xs text-[#FEF3C7] leading-relaxed">
        <ShieldAlert className="w-4 h-4 text-[#F5B51B] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#FFE08A]">Verification & Audit Transparency:</strong> AETHERIS
          DEFI smart contracts, PinkSale 2-year LP lock, and external audit reports are currently{' '}
          <strong>Pending Mainnet Deployment</strong>. No contract below is marked as verified or
          audited until verifiable on-chain BscScan source links and published audit reports exist.
        </p>
      </div>

      {/* Core Security Specification KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Fixed Token Supply"
          value="21,000,000"
          subValue="BEP-20 · Mint Function: None"
          icon={Layers}
        />
        <StatCard
          label="Deflationary Sell Tax"
          value="6.0%"
          subValue="3% Burn · 2% LP · 1% Reserve"
          icon={ShieldCheck}
        />
        <StatCard
          label="LP Lock Status"
          value="Pending Lock"
          subValue="2-Year PinkSale V3 NFT Planned"
          icon={Lock}
        />
        <StatCard
          label="Security Reserve (Demo)"
          value={formatUSDT(PROTOCOL_METRICS.securityReserveUSDT, 0)}
          subValue="5% of USDT Deposits + 1% Sell Tax"
          icon={ShieldAlert}
        />
      </section>

      {/* Contract Registry + Proof-of-Reserve & Audit Panel */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <GlassCard className="xl:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Smart Contract Registry</h2>
              <p className="text-xs text-[#A5A5A5]">
                BNB Smart Chain (BEP-20) target contracts and reference addresses
              </p>
            </div>
            <span className="text-xs text-[#F5B51B]">BSC Mainnet</span>
          </div>

          <div className="space-y-2.5">
            {contractEntries.map(([key, info]) => (
              <div
                key={key}
                className="rounded-xl bg-[#090909] border border-white/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-white">{info.label}</p>
                    <StatusBadge
                      status={info.status}
                      variant={info.address ? 'info' : 'warning'}
                    />
                  </div>
                  <p className="mt-1 text-xs font-mono text-[#A5A5A5] truncate">
                    {info.address || 'Not yet deployed — pending BNB Smart Chain launch'}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {info.address ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleCopy(info.address, info.label)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#F5B51B] cursor-pointer"
                        aria-label={`Copy ${info.label}`}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={`https://bscscan.com/address/${info.address}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F5B51B]/12 border border-[#F5B51B]/35 text-xs font-semibold text-[#FFE08A] hover:bg-[#F5B51B]/20"
                      >
                        BscScan
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-[#A5A5A5]">
                      <Clock className="w-3.5 h-3.5 text-[#F5B51B]" />
                      Awaiting Deploy
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="xl:col-span-5 flex flex-col gap-5">
          {/* Proof-of-Reserve Formula */}
          <GlassCard className="space-y-3.5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F5B51B]" />
              <h2 className="text-base font-semibold text-white">Proof-of-Reserve Architecture</h2>
            </div>
            <p className="text-xs text-[#A5A5A5] leading-relaxed">
              The protocol tracks floor backing using the on-chain reserve invariant:
            </p>
            <div className="rounded-xl bg-[#090909] border border-[#F5B51B]/35 p-3.5 font-mono text-xs text-[#FFE08A] leading-relaxed">
              Floor Price (USDT) = (Locked V3 Pool USDT + Security Reserve USDT) ÷ Circulating
              $AETHX Supply
            </div>
            <p className="text-[11px] text-[#A5A5A5]">
              5% of every USDT staking deposit and 1% of every taxable DEX sell accrue into the
              multi-sig Protocol Security Reserve.
            </p>
          </GlassCard>

          {/* Audit Report & BscScan Verification Lookup */}
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#F5B51B]" />
                <h2 className="text-base font-semibold text-white">Security Audit Report</h2>
              </div>
              <StatusBadge status="Pending Audit" variant="warning" />
            </div>
            <p className="text-xs text-[#A5A5A5] leading-relaxed">
              Independent smart contract security audit covering the $AETHX BEP-20 token,
              70/15/10/5 Staking Router, and V3 LP Lock is scheduled prior to public launch. No
              audit certificate is claimed until published.
            </p>

            <form onSubmit={handleTxLookup} className="pt-2 border-t border-white/10 space-y-2.5">
              <label htmlFor="tx-verify" className="block text-xs font-medium text-white">
                BscScan Transaction / Address Verification Helper
              </label>
              <div className="flex gap-2">
                <input
                  id="tx-verify"
                  type="text"
                  value={txLookup}
                  onChange={(e) => setTxLookup(e.target.value)}
                  placeholder="Paste BSC tx hash or 0x address..."
                  className="flex-1 rounded-xl bg-[#090909] border border-white/15 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#F5B51B]"
                />
                {txLookup.trim() ? (
                  <a
                    href={`https://bscscan.com/search?f=0&q=${encodeURIComponent(txLookup.trim())}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GoldButton size="sm">
                      <Search className="w-3.5 h-3.5" />
                      Verify
                    </GoldButton>
                  </a>
                ) : (
                  <GoldButton type="submit" size="sm" variant="outline">
                    <Search className="w-3.5 h-3.5" />
                    Check
                  </GoldButton>
                )}
              </div>
            </form>
          </GlassCard>
        </div>
      </section>

      {/* 6-Vault Fixed Supply Distribution */}
      <GlassCard className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">
            Fixed Supply Allocation & Vesting Governance (21,000,000 $AETHX)
          </h2>
          <p className="text-xs text-[#A5A5A5]">
            Six immutable smart-contract vaults defined in Specification v2.0
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {TOKEN_ALLOCATIONS.map((vault) => (
            <div
              key={vault.name}
              className="rounded-xl bg-[#090909] border border-white/10 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">{vault.name}</span>
                <span
                  className="font-mono text-sm font-bold tabular-nums"
                  style={{ color: vault.color }}
                >
                  {vault.share}%
                </span>
              </div>
              <p className="font-mono text-xs text-[#FFE08A] tabular-nums">
                {formatToken(vault.tokens)}
              </p>
              <p className="text-[11px] text-[#A5A5A5]">{vault.governance}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Security Activity Logs */}
      <GlassCard className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Security & Deployment Checklist Log</h2>
          <p className="text-xs text-[#A5A5A5]">Transparent pre-launch security milestones</p>
        </div>
        <DataTable columns={logColumns} data={SECURITY_ACTIVITY_LOGS} />
      </GlassCard>
    </div>
  );
}
