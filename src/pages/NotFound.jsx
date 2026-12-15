import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import GlassCard from '../components/common/GlassCard';
import GoldButton from '../components/common/GoldButton';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen aether-canvas-bg flex items-center justify-center p-4">
      <GlassCard className="max-w-md w-full text-center space-y-5 p-8 border-[#F5B51B]/50">
        <BrandLogo className="h-12 w-auto mx-auto" />
        <p className="font-display text-5xl font-bold text-gold-gradient">404</p>
        <div className="space-y-1.5">
          <h1 className="text-lg font-semibold text-white">Page Not Found</h1>
          <p className="text-xs text-[#A5A5A5] leading-relaxed">
            The route you requested does not exist in the AETHERIS DEFI dashboard.
          </p>
        </div>
        <div className="space-y-2.5">
          <GoldButton fullWidth onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4" />
            Return to Website
          </GoldButton>
          <GoldButton fullWidth variant="outline" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </GoldButton>
        </div>
      </GlassCard>
    </div>
  );
}
