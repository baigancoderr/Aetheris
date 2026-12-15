import { ArrowLeft, Shield, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useWallet from '../hooks/useWallet';
import BrandLogo from '../components/common/BrandLogo';
import GoldButton from '../components/common/GoldButton';
import GlassCard from '../components/common/GlassCard';

export default function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { openConnectModal, isConnecting } = useWallet();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen aether-canvas-bg flex items-center justify-center p-4">
        <GlassCard className="max-w-md w-full text-center space-y-5 p-7 border-[#F5B51B]/50">
          <BrandLogo className="h-14 w-auto mx-auto" />
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl font-bold text-gold-gradient">
              Connect Your Wallet
            </h1>
            <p className="text-sm text-[#A5A5A5] leading-relaxed">
              Connect your Web3 wallet or sign in via Reown to access your AETHERIS DEFI ($AETHX)
              staking vaults, referral network, and leadership rewards dashboard.
            </p>
          </div>
          <div className="rounded-xl bg-[#0A0A0A] border border-white/10 p-3.5 text-xs text-[#A5A5A5] flex items-center gap-2.5 text-left">
            <Shield className="w-4 h-4 text-[#F5B51B] shrink-0" />
            <span>Secured by Reown AppKit on BNB Smart Chain (BEP-20).</span>
          </div>
          <div className="space-y-2.5">
            <GoldButton
              fullWidth
              size="lg"
              disabled={isConnecting}
              onClick={openConnectModal}
            >
              <Wallet className="w-4 h-4" />
              {isConnecting ? 'Connecting...' : 'Connect Wallet / Login'}
            </GoldButton>
            <GoldButton
              fullWidth
              size="md"
              variant="outline"
              onClick={() => navigate('/')}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Website
            </GoldButton>
          </div>
        </GlassCard>
      </div>
    );
  }

  return children;
}
