import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../website/common/Navbar';
import Hero from '../website/components/Hero';
import Aboutus from '../website/components/Aboutus';
import Usecases from '../website/components/Usecases';
import Staking from '../website/components/Staking';
import Roadmap from '../website/components/Roadmap';
import Tokenomics from '../website/components/Tokenomics';
import FAQ from '../website/components/FAQ';
import Footer from '../website/common/Footer';
import Reveal from '../website/common/Reveal';
import MobileBottomNav from '../website/common/MobileBottomNav';
import useWallet from '../hooks/useWallet';

export default function LandingPage() {
  const navigate = useNavigate();
  const { isConnected, openConnectModal } = useWallet();
  const wasConnectedRef = useRef(isConnected);

  // Automatically open the dashboard once the user connects via Reown
  useEffect(() => {
    if (!wasConnectedRef.current && isConnected) {
      navigate('/dashboard');
    }
    wasConnectedRef.current = isConnected;
  }, [isConnected, navigate]);

  const handleConnectOrDashboard = () => {
    if (isConnected) {
      navigate('/dashboard');
      return;
    }
    openConnectModal();
  };

  return (
    <div className="min-h-screen text-white bg-black pb-[calc(55px+env(safe-area-inset-bottom,0px))] md:pb-0">
      <Navbar
        onConnectWallet={handleConnectOrDashboard}
        onLogin={handleConnectOrDashboard}
        onSignUp={handleConnectOrDashboard}
        isConnected={isConnected}
      />

      <Hero />

      <Reveal direction="up">
        <Aboutus />
      </Reveal>

      <Reveal direction="up" delay={100}>
        <Usecases />
      </Reveal>

      <Reveal direction="up" delay={100}>
        <Staking />
      </Reveal>

      <Reveal direction="up" delay={100}>
        <Roadmap />
      </Reveal>

      <Reveal direction="up" delay={100}>
        <Tokenomics />
      </Reveal>

      <Reveal direction="up" delay={100}>
        <FAQ />
      </Reveal>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
