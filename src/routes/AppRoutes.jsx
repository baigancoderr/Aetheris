import { Route, Routes } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';

import LandingPage from '../pages/LandingPage';
import Dashboard from '../pages/Dashboard';
import Staking from '../pages/Staking';
import MyTeam from '../pages/MyTeam';
import Referral from '../pages/Referral';
import Liquidity from '../pages/Liquidity';
import BuybackBurn from '../pages/BuybackBurn';
import Rewards from '../pages/Rewards';
import Withdrawals from '../pages/Withdrawals';
import LeadershipRanks from '../pages/LeadershipRanks';
import FoundingPioneers from '../pages/FoundingPioneers';
import Leaderboard from '../pages/Leaderboard';
import Security from '../pages/Security';
import Settings from '../pages/Settings';
import HelpSupport from '../pages/HelpSupport';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/staking" element={<Staking />} />
        <Route path="/my-team" element={<MyTeam />} />
        <Route path="/referral" element={<Referral />} />
        <Route path="/liquidity" element={<Liquidity />} />
        <Route path="/buyback-burn" element={<BuybackBurn />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/withdrawals" element={<Withdrawals />} />
        <Route path="/leadership-ranks" element={<LeadershipRanks />} />
        <Route path="/founding-pioneers" element={<FoundingPioneers />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/security" element={<Security />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/support" element={<HelpSupport />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
