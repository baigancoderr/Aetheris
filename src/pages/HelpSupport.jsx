import { useMemo, useState } from 'react';
import {
  Headphones,
  BookOpen,
  FileText,
  PlayCircle,
  Users,
  Search,
  ChevronDown,
  ChevronRight,
  Send,
  Mail,
  MessageSquare,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import Modal from '../components/common/Modal';
import { FAQ_ITEMS } from '../data/mockData';
import { useDashboard } from '../context/DashboardContext';

const SUPPORT_GUIDES = [
  {
    id: 'guide-start',
    title: 'Getting Started with AETHERIS DEFI',
    category: 'Onboarding',
    content:
      'AETHERIS DEFI ($AETHX) operates on BNB Smart Chain (BEP-20) with a fixed supply of 21,000,000 tokens. Start by connecting a compatible BSC wallet (MetaMask or Trust Wallet), reviewing the 4 staking tiers, and confirming that live mainnet contract deployment is active before depositing real funds.',
  },
  {
    id: 'guide-staking',
    title: 'Staking, Auto-Compounding & Halving Guide',
    category: 'Staking',
    content:
      'Choose between 90d (0.099%/day), 180d (0.164%/day), 300d (0.263%/day), or 600d (0.384%/day) fixed vaults starting from $10 USDT. Every $500,000 in cumulative staking volume reduces new-deposit rates by 20% while existing positions permanently retain their locked entry rate. Holding unclaimed rewards earns +5% after 90 days and +12% after 180 days.',
  },
  {
    id: 'guide-referral',
    title: '5-Level Referral & Balanced Rank Guide',
    category: 'Referrals',
    content:
      'Earn 7.50% (L1), 5.50% (L2), 3.50% (L3), 1.50% (L4), and 0.50% (L5) strictly on eligible downline daily staking rewards. Leadership ranks R1 Bronze through R5 Diamond Sovereign follow a 50:50 balanced volume rule (Strong Leg max 50%, Other Legs combined min 50%).',
  },
  {
    id: 'guide-withdrawal',
    title: 'Withdrawals, 24h Cooling & Turbo Wallet',
    category: 'Withdrawals',
    content:
      'Withdrawals below $500 USDT (24h cumulative) process immediately, while withdrawals of $500+ enter a 24-hour cooling window with a cancel option. Referral (2% fee) and Rank (5% fee) claims split 70% into your direct withdrawable balance and 30% into your downline-only Activation Wallet.',
  },
  {
    id: 'guide-wallet',
    title: 'Connecting a BNB Smart Chain Wallet',
    category: 'Wallet',
    content:
      'Ensure your Web3 wallet is configured for BNB Smart Chain (Chain ID 56) with a small amount of BNB for gas fees and BEP-20 USDT for staking deposits. Until mainnet smart contracts deploy, this interface runs in Demo Preview Mode.',
  },
];

export default function HelpSupport() {
  const { tickets, addSupportTicket } = useDashboard();
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);
  const [activeGuide, setActiveGuide] = useState(null);

  const [category, setCategory] = useState('Staking & Rewards');
  const [priority, setPriority] = useState('Normal');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SUPPORT_GUIDES;
    return SUPPORT_GUIDES.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.content.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      toast.error('Please enter both a subject and detailed description.');
      return;
    }
    addSupportTicket({
      category,
      priority,
      subject: subject.trim(),
      message: message.trim(),
    });
    setSubject('');
    setMessage('');
  };

  const ticketColumns = [
    { header: 'Ticket ID', accessor: 'id', render: (r) => <span className="font-mono text-[#FFE08A]">{r.id}</span> },
    {
      header: 'Subject',
      accessor: 'subject',
      render: (r) => <span className="font-semibold text-white">{r.subject}</span>,
    },
    { header: 'Category', accessor: 'category' },
    { header: 'Priority', accessor: 'priority' },
    { header: 'Updated', accessor: 'updatedAt' },
    {
      header: 'Status',
      accessor: 'status',
      align: 'right',
      render: (r) => <StatusBadge status={r.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        title="HELP & SUPPORT"
        icon={Headphones}
        subtitle="Search protocol guides, explore staking and referral FAQs, or submit a support ticket directly to the AETHERIS DEFI team."
        rightContent={
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#A5A5A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides & FAQs..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0A0A0A]/90 border border-[#F5B51B]/45 text-sm text-white placeholder:text-[#737373] focus:outline-none focus:border-[#F5B51B]"
            />
          </div>
        }
      />

      {/* 4 Quick Resource Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            title: 'FAQ Library',
            desc: 'Instant answers on tokenomics & rules',
            icon: BookOpen,
            onClick: () => document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' }),
          },
          {
            title: 'Protocol Guides',
            desc: 'Step-by-step staking & liquidity walkthroughs',
            icon: FileText,
            onClick: () => setActiveGuide(SUPPORT_GUIDES[0]),
          },
          {
            title: 'Wallet & Staking Tutorial',
            desc: 'Learn how to connect on BNB Smart Chain',
            icon: PlayCircle,
            onClick: () => setActiveGuide(SUPPORT_GUIDES[4]),
          },
          {
            title: 'Community Channels',
            desc: 'Connect with leaders & protocol updates',
            icon: Users,
            onClick: () => toast('Official community channels open at mainnet launch'),
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <GlassCard
              key={item.title}
              hoverable
              onClick={item.onClick}
              className="cursor-pointer flex items-center gap-3.5"
            >
              <div className="w-11 h-11 rounded-xl bg-[#F5B51B]/15 border border-[#F5B51B]/40 flex items-center justify-center text-[#F5B51B] shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-[#A5A5A5] truncate">{item.desc}</p>
              </div>
            </GlassCard>
          );
        })}
      </section>

      {/* Knowledge Base Guides + Submit Support Ticket */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <GlassCard className="xl:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Knowledge Base Guides</h2>
            <span className="text-xs text-[#A5A5A5]">{filteredGuides.length} Articles</span>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {filteredGuides.map((guide) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => setActiveGuide(guide)}
                className="w-full py-3.5 px-2 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] rounded-lg transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-sm font-medium text-white">{guide.title}</p>
                  <p className="text-xs text-[#A5A5A5] mt-0.5">{guide.category}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#F5B51B] shrink-0" />
              </button>
            ))}
          </div>

          {/* Direct Support Channels */}
          <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#090909] border border-white/10 p-3.5 flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#F5B51B] shrink-0" />
              <div>
                <p className="font-semibold text-white">Email Support</p>
                <p className="text-[#A5A5A5]">support@aetherisdefi.com</p>
              </div>
            </div>
            <div className="rounded-xl bg-[#090909] border border-white/10 p-3.5 flex items-center gap-3">
              <MessageSquare className="w-4 h-4 text-[#F5B51B] shrink-0" />
              <div>
                <p className="font-semibold text-white">Telegram Desk</p>
                <p className="text-[#A5A5A5]">@AetherisDeFi</p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Submit Support Ticket Form */}
        <GlassCard className="xl:col-span-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-white">Submit a Support Ticket</h2>
            <p className="text-xs text-[#A5A5A5]">
              Our team responds within 24 hours. Submitted tickets appear in your history below.
            </p>
          </div>

          <form onSubmit={handleSubmitTicket} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="tkt-cat" className="block text-xs font-medium text-[#D4D4D8] mb-1">
                  Category
                </label>
                <select
                  id="tkt-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl bg-[#090909] border border-white/15 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5B51B]"
                >
                  <option>Staking & Rewards</option>
                  <option>Referrals & Commissions</option>
                  <option>Leadership Ranks</option>
                  <option>Withdrawals & Cooling</option>
                  <option>Wallet & Technical</option>
                </select>
              </div>
              <div>
                <label htmlFor="tkt-pri" className="block text-xs font-medium text-[#D4D4D8] mb-1">
                  Priority Level
                </label>
                <select
                  id="tkt-pri"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full rounded-xl bg-[#090909] border border-white/15 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5B51B]"
                >
                  <option>Normal</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="tkt-sub" className="block text-xs font-medium text-[#D4D4D8] mb-1">
                Subject
              </label>
              <input
                id="tkt-sub"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of your question..."
                className="w-full rounded-xl bg-[#090909] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5B51B]"
              />
            </div>

            <div>
              <label htmlFor="tkt-msg" className="block text-xs font-medium text-[#D4D4D8] mb-1">
                Describe Your Issue
              </label>
              <textarea
                id="tkt-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Provide relevant details, staking plan ID, or wallet context..."
                className="w-full rounded-xl bg-[#090909] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5B51B] resize-none"
              />
            </div>

            <div className="flex justify-end">
              <GoldButton type="submit">
                <Send className="w-4 h-4" />
                Submit Ticket
              </GoldButton>
            </div>
          </form>
        </GlassCard>
      </section>

      {/* FAQ Accordion */}
      <GlassCard id="faq-section" className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Frequently Asked Questions</h2>
          <p className="text-xs text-[#A5A5A5]">
            Core rules from AETHERIS DEFI ($AETHX) Technical & Tokenomics Specification v2.0
          </p>
        </div>

        <div className="space-y-2.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl bg-[#090909] border border-white/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-white/[0.02]"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-[#F5B51B]">{faq.category}</span>
                    <p className="text-sm font-semibold text-white mt-0.5">{faq.question}</p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#F5B51B] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-[#D4D4D8] leading-relaxed border-t border-white/[0.06] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Support Ticket History */}
      <GlassCard className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Support Ticket History</h2>
          <p className="text-xs text-[#A5A5A5]">Track submitted requests (Demo session)</p>
        </div>
        <DataTable columns={ticketColumns} data={tickets} />
      </GlassCard>

      {/* Knowledge Base Article Reader Modal */}
      <Modal
        isOpen={Boolean(activeGuide)}
        onClose={() => setActiveGuide(null)}
        title={activeGuide?.title || 'Guide'}
        subtitle={activeGuide ? `${activeGuide.category} · AETHERIS DEFI Specification v2.0` : ''}
      >
        {activeGuide && (
          <div className="space-y-4">
            <p className="text-sm text-[#E5E5E5] leading-relaxed">{activeGuide.content}</p>
            <div className="flex justify-end">
              <GoldButton size="sm" variant="outline" onClick={() => setActiveGuide(null)}>
                Close Guide
              </GoldButton>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
