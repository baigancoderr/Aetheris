import { Shield, Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from '../components/common/BrandLogo';
import GoldButton from '../components/common/GoldButton';
import GlassCard from '../components/common/GlassCard';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loginDemo } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen aether-canvas-bg flex items-center justify-center p-4">
        <GlassCard className="max-w-md w-full text-center space-y-5 p-7 border-[#F5B51B]/50">
          <BrandLogo className="h-14 w-auto mx-auto" />
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl font-bold text-gold-gradient">
              Session Locked
            </h1>
            <p className="text-sm text-[#A5A5A5] leading-relaxed">
              Re-authenticate to access your AETHERIS DEFI ($AETHX) staking vaults, referral
              network, and leadership rewards dashboard.
            </p>
          </div>
          <div className="rounded-xl bg-[#0A0A0A] border border-white/10 p-3.5 text-xs text-[#A5A5A5] flex items-center gap-2.5 text-left">
            <Shield className="w-4 h-4 text-[#F5B51B] shrink-0" />
            <span>Demo preview session — no real wallet signature or private keys required.</span>
          </div>
          <GoldButton fullWidth size="lg" onClick={loginDemo}>
            <Wallet className="w-4 h-4" />
            Enter AETHERIS Dashboard (Demo)
          </GoldButton>
        </GlassCard>
      </div>
    );
  }

  return children;
}
