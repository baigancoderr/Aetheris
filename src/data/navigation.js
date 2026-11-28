import {
  LayoutDashboard,
  Coins,
  Users,
  Share2,
  Droplets,
  Flame,
  Gift,
  Trophy,
  ShieldCheck,
  Settings,
  Headphones,
} from 'lucide-react';

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { id: 'staking', label: 'Staking', path: '/staking', icon: Coins },
  { id: 'my-team', label: 'My Team', path: '/my-team', icon: Users },
  { id: 'referral', label: 'Referral', path: '/referral', icon: Share2 },
  { id: 'liquidity', label: 'Liquidity', path: '/liquidity', icon: Droplets },
  { id: 'buyback-burn', label: 'Buyback & Burn', path: '/buyback-burn', icon: Flame },
  { id: 'rewards', label: 'Rewards', path: '/rewards', icon: Gift },
  { id: 'leaderboard', label: 'Leaderboard', path: '/leaderboard', icon: Trophy },
  { id: 'security', label: 'Security', path: '/security', icon: ShieldCheck },
  { id: 'settings', label: 'Settings', path: '/settings', icon: Settings },
  { id: 'support', label: 'Help & Support', path: '/support', icon: Headphones },
];
