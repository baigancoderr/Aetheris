import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Menu,
  Bell,
  ChevronDown,
  Wallet,
  Settings,
  ShieldCheck,
  Gift,
  LogOut,
  CheckCheck,
  Hexagon,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowDownToLine,
} from 'lucide-react';
import useWallet from '../../hooks/useWallet';
import { useAuth } from '../../context/AuthContext';
import { useDashboard } from '../../context/DashboardContext';
import { PROTOCOL_METRICS } from '../../data/mockData';
import { shortenAddress } from '../../utils/formatCurrency';

const NETWORKS = [
  { name: 'BNB Smart Chain', tag: 'BEP-20 Mainnet (Target)' },
  { name: 'BSC Testnet', tag: 'Staging Preview' },
];

export default function Topbar({
  onOpenMobileMenu,
  onToggleSidebar,
  sidebarCollapsed = false,
}) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const {
    walletAddress,
    isConnected,
    network,
    switchNetwork,
    setWalletModalOpen,
  } = useWallet();
  const { notifications, unreadNotificationsCount, markAllNotificationsRead } = useDashboard();

  const [networkOpen, setNetworkOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setNetworkOpen(false);
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      ref={dropdownRef}
      className={`fixed top-0 right-0 left-0 z-30 h-[75px] bg-[#060606]/95 backdrop-blur-md border-b border-[#F5B51B]/25 px-4 sm:px-6 flex items-center justify-between gap-3 transition-[left] duration-200 ${
        sidebarCollapsed ? 'md:left-[76px]' : 'md:left-[240px]'
      }`}
    >
      {/* Left: Sidebar Toggle + Network Selector */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="md:hidden p-2 rounded-xl border border-[#F5B51B]/35 text-[#F5B51B] hover:bg-[#F5B51B]/10 transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden md:flex p-2 rounded-xl border border-[#F5B51B]/35 text-[#F5B51B] hover:bg-[#F5B51B]/10 transition-colors cursor-pointer shrink-0"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="w-5 h-5" />
          ) : (
            <PanelLeftClose className="w-5 h-5" />
          )}
        </button>

        {/* Network Selector — hidden on mobile */}
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => {
              setNetworkOpen((v) => !v);
              setNotifOpen(false);
              setProfileOpen(false);
            }}
            className="flex items-center gap-2 rounded-xl bg-[#101010] border border-[#F5B51B]/35 hover:border-[#F5B51B]/65 px-3 py-2 text-xs font-medium text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            <Hexagon className="w-4 h-4 text-[#F5B51B] shrink-0" />
            <span className="hidden sm:inline">{network}</span>
            <span className="sm:hidden">BSC</span>
            <span className="text-[11px] font-semibold text-[#16C784] hidden lg:inline">
              · {isConnected ? 'Connected' : 'Standby'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#A5A5A5]" />
          </button>

          {networkOpen && (
            <div className="absolute left-0 mt-2 w-60 rounded-xl aether-card border border-[#F5B51B]/45 p-1.5 shadow-2xl z-40">
              {NETWORKS.map((net) => (
                <button
                  key={net.name}
                  type="button"
                  onClick={() => {
                    switchNetwork(net.name);
                    setNetworkOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    network === net.name
                      ? 'bg-[#F5B51B]/15 text-[#FFE08A]'
                      : 'text-[#D4D4D8] hover:bg-white/5'
                  }`}
                >
                  <p className="font-semibold">{net.name}</p>
                  <p className="text-[11px] text-[#A5A5A5] mt-0.5">{net.tag}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center: $AETHX Live Demo Price Ticker */}
      <div className="hidden md:flex items-center gap-2.5 rounded-xl bg-[#101010] border border-[#F5B51B]/35 px-4 py-2 text-xs whitespace-nowrap shrink-0">
        <span className="font-semibold text-[#FFE08A]">$AETHX</span>
        <span className="font-mono font-bold text-white tabular-nums">
          ${PROTOCOL_METRICS.currentDemoPrice.toFixed(4)}
        </span>
        <span className="font-mono font-semibold text-[#16C784] tabular-nums">
          +{PROTOCOL_METRICS.priceChange24h}%
        </span>
        {/* <span className="text-[11px] text-[#A5A5A5] hidden xl:inline">· Demo Feed</span> */}
      </div>

      {/* Right: Notifications, User Profile */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Notification Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((v) => !v);
              setNetworkOpen(false);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
            className="relative p-2.5 rounded-xl bg-[#101010] border border-[#F5B51B]/35 hover:border-[#F5B51B] text-[#F5B51B] transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF4D4D] text-[10px] font-bold text-white flex items-center justify-center tabular-nums">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl aether-card border border-[#F5B51B]/45 p-3 shadow-2xl z-40">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                <span className="text-xs font-semibold text-white">Protocol Alerts</span>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-[11px] text-[#F5B51B] hover:text-[#FFE08A] cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Mark read
                </button>
              </div>
              <div className="mt-2 space-y-1.5 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-2.5 rounded-xl text-xs transition-colors ${
                      n.read ? 'bg-transparent text-[#A5A5A5]' : 'bg-[#F5B51B]/10 text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-white">{n.title}</p>
                      <span className="text-[10px] text-[#A5A5A5] shrink-0">{n.time}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#A5A5A5] leading-relaxed">{n.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((v) => !v);
              setNotifOpen(false);
              setNetworkOpen(false);
            }}
            className="flex items-center gap-2.5 rounded-xl bg-[#101010] border border-[#F5B51B]/35 hover:border-[#F5B51B]/70 pl-1.5 pr-2.5 py-1.5 transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-gold-gradient text-[#0A0804] font-display font-bold text-xs flex items-center justify-center shrink-0">
              {user.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)}
            </div>
            <div className="hidden xl:block text-left leading-tight">
              <p className="text-xs font-semibold text-white max-w-[110px] truncate">{user.name}</p>
              <p className="text-[11px] text-[#F5B51B]">{user.rank}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#A5A5A5] hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl aether-card border border-[#F5B51B]/45 p-1.5 shadow-2xl z-40">
              <div className="px-3 py-2.5 border-b border-white/10">
                <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                <p className="text-[11px] text-[#F5B51B] mt-0.5">{user.rank} · Demo Account</p>
              </div>
              <div className="py-1 border-b border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    setWalletModalOpen(true);
                  }}
                  className={`w-full flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    isConnected
                      ? 'bg-[#101010] border border-[#F5B51B]/45 text-[#FFE08A] hover:border-[#F5B51B]'
                      : 'bg-gold-gradient text-[#0A0804] shadow-[0_4px_16px_-4px_rgba(245,181,27,0.7)]'
                  }`}
                >
                  <Wallet className="w-4 h-4 shrink-0" />
                  <span className="font-mono tabular-nums">
                    {isConnected ? shortenAddress(walletAddress, 6, 4) : 'Connect Wallet'}
                  </span>
                </button>
              </div>
              <div className="py-1 space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    navigate('/rewards');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-[#D4D4D8] hover:text-white hover:bg-white/5 cursor-pointer"
                >
                  <Gift className="w-4 h-4 text-[#F5B51B]" />
                  Rewards
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/withdrawals');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-[#D4D4D8] hover:text-white hover:bg-white/5 cursor-pointer"
                >
                  <ArrowDownToLine className="w-4 h-4 text-[#F5B51B]" />
                  Withdrawals
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/security');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-[#D4D4D8] hover:text-white hover:bg-white/5 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#F5B51B]" />
                  Protocol Security
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/settings');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-[#D4D4D8] hover:text-white hover:bg-white/5 cursor-pointer"
                >
                  <Settings className="w-4 h-4 text-[#F5B51B]" />
                  Account Settings
                </button>
              </div>
              <div className="pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={async () => {
                    setProfileOpen(false);
                    await logout();
                    navigate('/');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-[#FF8080] hover:bg-[#FF4D4D]/10 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Disconnect & Exit
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
