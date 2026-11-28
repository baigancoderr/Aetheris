import { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Wallet,
  Copy,
  RefreshCw,
  Download,
  LogOut,
  Edit3,
  KeyRound,
  Crown,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/common/PageHero';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';
import Modal from '../components/common/Modal';
import { useAuth } from '../context/AuthContext';
import { useDashboard } from '../context/DashboardContext';
import useWallet from '../hooks/useWallet';
import { formatUSDT, shortenAddress } from '../utils/formatCurrency';

export default function Settings() {
  const {
    user,
    updateProfile,
    updatePreferences,
    toggleNotificationPref,
    toggleTwoFactor,
    logout,
  } = useAuth();
  const { totalStakedUSDT, claimedTotalUSDT, stakes, withdrawals } = useDashboard();
  const {
    walletAddress,
    isConnected,
    network,
    setWalletModalOpen,
    disconnectWallet,
  } = useWallet();

  const [editOpen, setEditOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState(user.name);
  const [emailDraft, setEmailDraft] = useState(user.email);

  const [passwordOpen, setPasswordOpen] = useState(false);
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!nameDraft.trim() || !emailDraft.trim()) {
      toast.error('Name and email cannot be empty.');
      return;
    }
    updateProfile({ name: nameDraft.trim(), email: emailDraft.trim() });
    setEditOpen(false);
    toast.success('Profile updated');
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (newPwd.length < 8) {
      toast.error('New password must be at least 8 characters.');
      return;
    }
    setCurrentPwd('');
    setNewPwd('');
    setPasswordOpen(false);
    toast.success('Account password updated (Demo session)');
  };

  const handleExportActivity = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      mode: 'DEMO_DATA',
      profile: { name: user.name, email: user.email, rank: user.rank },
      wallet: { address: walletAddress, network },
      stakes,
      withdrawals,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aetheris-defi-activity-demo.json';
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Exported demo activity JSON');
  };

  const handleRefreshData = () => {
    toast.success('Dashboard demo metrics refreshed');
  };

  return (
    <div className="space-y-6">
      <PageHero
        title="SETTINGS"
        icon={SettingsIcon}
        subtitle="Manage your AETHERIS DEFI profile, notification alerts, wallet connection, security controls, and display preferences."
      />

      {/* Row 1: Account Information + Preferences */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Account Profile Card */}
        <GlassCard className="xl:col-span-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-[#F5B51B]" />
              <h2 className="text-base font-semibold text-white">Account Information</h2>
            </div>
            <GoldButton
              size="sm"
              variant="outline"
              onClick={() => {
                setNameDraft(user.name);
                setEmailDraft(user.email);
                setEditOpen(true);
              }}
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Profile
            </GoldButton>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gold-gradient text-[#0A0804] font-display font-bold text-2xl flex items-center justify-center shrink-0 ring-2 ring-[#FFE08A]/70 shadow-[0_0_24px_-6px_rgba(245,181,27,0.65)]">
              {user.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)}
            </div>
            <div className="space-y-1.5 min-w-0">
              <h3 className="text-xl font-bold text-white truncate">{user.name}</h3>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-[#FFE08A]">
                  <Crown className="w-3.5 h-3.5 text-[#F5B51B]" />
                  {user.rank}
                </span>
                <span className="text-[#737373]">·</span>
                <span className="text-[#A5A5A5]">{user.email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#D4D4D8]">
                <Wallet className="w-3.5 h-3.5 text-[#F5B51B]" />
                <span>{isConnected ? shortenAddress(walletAddress, 8, 6) : 'Wallet Disconnected'}</span>
                {isConnected && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(walletAddress);
                      toast.success('Wallet address copied');
                    }}
                    className="text-[#F5B51B] hover:text-[#FFE08A] cursor-pointer"
                    aria-label="Copy wallet address"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <p className="text-[11px] text-[#737373]">Joined: {user.joinedAt}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-center tabular-nums">
            <div>
              <p className="text-xs text-[#A5A5A5]">Total Staked</p>
              <p className="mt-1 text-base font-bold text-white font-mono">
                {formatUSDT(totalStakedUSDT)}
              </p>
            </div>
            <div className="border-x border-white/10">
              <p className="text-xs text-[#A5A5A5]">Claimed Rewards</p>
              <p className="mt-1 text-base font-bold text-[#FFE08A] font-mono">
                {formatUSDT(claimedTotalUSDT)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#A5A5A5]">Your Position</p>
              <p className="mt-1 text-base font-bold text-white font-mono">
                #{user.leaderboardPosition}
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Preferences Card */}
        <GlassCard className="xl:col-span-6 space-y-4">
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-4 h-4 text-[#F5B51B]" />
            <h2 className="text-base font-semibold text-white">Preferences</h2>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/[0.06]">
              <span className="text-[#D4D4D8]">Language</span>
              <select
                value={user.preferences.language}
                onChange={(e) => {
                  updatePreferences({ language: e.target.value });
                  toast.success(`Language set to ${e.target.value}`);
                }}
                className="rounded-xl bg-[#090909] border border-white/15 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#F5B51B]"
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Spanish">Spanish</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/[0.06]">
              <span className="text-[#D4D4D8]">Interface Theme</span>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#090909] border border-white/10 text-xs">
                {['Dark', 'Obsidian Gold'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      updatePreferences({ theme: mode });
                      toast.success(`Theme set to ${mode}`);
                    }}
                    className={`px-3 py-1 rounded-lg font-semibold cursor-pointer transition-colors ${
                      user.preferences.theme === mode
                        ? 'bg-gold-gradient text-[#0A0804]'
                        : 'text-[#A5A5A5] hover:text-white'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/[0.06]">
              <span className="text-[#D4D4D8]">Dashboard View</span>
              <select
                value={user.preferences.dashboardView}
                onChange={(e) => updatePreferences({ dashboardView: e.target.value })}
                className="rounded-xl bg-[#090909] border border-white/15 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#F5B51B]"
              >
                <option value="Standard">Standard</option>
                <option value="Compact">Compact</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/[0.06]">
              <span className="text-[#D4D4D8]">Currency Display</span>
              <select
                value={user.preferences.currency}
                onChange={(e) => updatePreferences({ currency: e.target.value })}
                className="rounded-xl bg-[#090909] border border-white/15 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#F5B51B]"
              >
                <option value="USDT ($)">USDT ($)</option>
                <option value="USD ($)">USD ($)</option>
                <option value="BNB">BNB</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-4 py-1.5">
              <span className="text-[#D4D4D8]">Time Zone</span>
              <select
                value={user.preferences.timezone}
                onChange={(e) => updatePreferences({ timezone: e.target.value })}
                className="rounded-xl bg-[#090909] border border-white/15 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#F5B51B]"
              >
                <option value="(UTC+5:30) India">(UTC+5:30) India</option>
                <option value="(UTC+0:00) UTC">(UTC+0:00) UTC</option>
                <option value="(UTC-5:00) Eastern">(UTC-5:00) Eastern</option>
              </select>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Row 2: Notifications + Security & Wallet */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <GlassCard className="xl:col-span-6 space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#F5B51B]" />
            <h2 className="text-base font-semibold text-white">Notifications</h2>
          </div>

          <div className="space-y-3">
            {[
              { key: 'email', label: 'Email Notifications', desc: 'Receive important account and protocol updates' },
              { key: 'push', label: 'Push Notifications', desc: 'Real-time browser alerts for cooling withdrawals' },
              { key: 'rewards', label: 'Rewards Alerts', desc: 'Daily staking accruals, holding bonuses, and halvings' },
              { key: 'rankUpdates', label: 'Rank Updates', desc: 'Alerts when team volume unlocks a new rank tier' },
            ].map((item) => {
              const checked = user.preferences.notifications[item.key];
              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 rounded-xl bg-[#090909] border border-white/10 p-3.5"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="text-xs text-[#A5A5A5]">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={checked}
                    onClick={() => toggleNotificationPref(item.key)}
                    className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
                      checked ? 'bg-[#F5B51B]' : 'bg-white/15'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-[#050505] transition-transform ${
                        checked ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="xl:col-span-6 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#F5B51B]" />
            <h2 className="text-base font-semibold text-white">Security & Wallet Management</h2>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#090909] border border-white/10 p-3.5">
              <div>
                <p className="text-sm font-medium text-white">Change Password</p>
                <p className="text-xs text-[#A5A5A5]">Update your dashboard session password</p>
              </div>
              <GoldButton size="sm" variant="outline" onClick={() => setPasswordOpen(true)}>
                <KeyRound className="w-3.5 h-3.5" />
                Change Password
              </GoldButton>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#090909] border border-white/10 p-3.5">
              <div>
                <p className="text-sm font-medium text-white">Two-Factor Authentication (2FA)</p>
                <p className="text-xs text-[#A5A5A5]">
                  Status:{' '}
                  <strong className={user.twoFactorEnabled ? 'text-[#16C784]' : 'text-[#F5B51B]'}>
                    {user.twoFactorEnabled ? 'Enabled (Demo)' : 'Not Configured'}
                  </strong>
                </p>
              </div>
              <GoldButton
                size="sm"
                variant={user.twoFactorEnabled ? 'success' : 'outline'}
                onClick={() => {
                  toggleTwoFactor();
                  toast.success(
                    user.twoFactorEnabled ? '2FA disabled (Demo)' : '2FA enabled (Demo)'
                  );
                }}
              >
                {user.twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
              </GoldButton>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#090909] border border-[#F5B51B]/30 p-3.5">
              <div>
                <p className="text-sm font-medium text-white">Connected Wallet ({network})</p>
                <p className="text-xs font-mono text-[#FFE08A]">
                  {isConnected ? shortenAddress(walletAddress, 10, 6) : 'No wallet connected'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <GoldButton size="sm" variant="outline" onClick={() => setWalletModalOpen(true)}>
                  Manage Wallet
                </GoldButton>
                {isConnected && (
                  <GoldButton size="sm" variant="danger" onClick={disconnectWallet}>
                    Disconnect
                  </GoldButton>
                )}
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Advanced Actions Bar */}
      <GlassCard>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-white">Advanced Actions</h2>
            <p className="text-xs text-[#A5A5A5]">
              Refresh demo state, download your activity log, or lock your session
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <GoldButton size="sm" variant="outline" onClick={handleRefreshData}>
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh Data
            </GoldButton>
            <GoldButton size="sm" onClick={handleExportActivity}>
              <Download className="w-3.5 h-3.5" />
              Export Activity
            </GoldButton>
            <GoldButton size="sm" variant="danger" onClick={logout}>
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </GoldButton>
          </div>
        </div>
      </GlassCard>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Account Profile"
        subtitle="Update your display name and notification email"
      >
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label htmlFor="prof-name" className="block text-xs font-medium text-[#D4D4D8] mb-1">
              Full Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              className="w-full rounded-xl bg-[#090909] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5B51B]"
            />
          </div>
          <div>
            <label htmlFor="prof-email" className="block text-xs font-medium text-[#D4D4D8] mb-1">
              Email Address
            </label>
            <input
              id="prof-email"
              type="email"
              value={emailDraft}
              onChange={(e) => setEmailDraft(e.target.value)}
              className="w-full rounded-xl bg-[#090909] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5B51B]"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <GoldButton variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </GoldButton>
            <GoldButton type="submit">Save Profile</GoldButton>
          </div>
        </form>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        isOpen={passwordOpen}
        onClose={() => setPasswordOpen(false)}
        title="Change Session Password"
        subtitle="Minimum 8 characters required"
      >
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label htmlFor="cur-pwd" className="block text-xs font-medium text-[#D4D4D8] mb-1">
              Current Password
            </label>
            <input
              id="cur-pwd"
              type="password"
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              required
              className="w-full rounded-xl bg-[#090909] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5B51B]"
            />
          </div>
          <div>
            <label htmlFor="new-pwd" className="block text-xs font-medium text-[#D4D4D8] mb-1">
              New Password
            </label>
            <input
              id="new-pwd"
              type="password"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              required
              minLength={8}
              className="w-full rounded-xl bg-[#090909] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F5B51B]"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <GoldButton variant="outline" onClick={() => setPasswordOpen(false)}>
              Cancel
            </GoldButton>
            <GoldButton type="submit">Update Password</GoldButton>
          </div>
        </form>
      </Modal>
    </div>
  );
}
