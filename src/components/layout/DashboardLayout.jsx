import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import MobileNavigation from './MobileNavigation';
import WalletConnect from '../common/WalletConnect';

const SIDEBAR_COLLAPSE_QUERY = '(max-width: 1040px)';

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
    window.matchMedia(SIDEBAR_COLLAPSE_QUERY).matches
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(SIDEBAR_COLLAPSE_QUERY);
    const handleBreakpointChange = (event) => setSidebarCollapsed(event.matches);

    mediaQuery.addEventListener('change', handleBreakpointChange);
    return () => mediaQuery.removeEventListener('change', handleBreakpointChange);
  }, []);

  return (
    <div className="min-h-screen w-full aether-canvas-bg text-white flex">
      {/* Desktop & Tablet Fixed Sidebar */}
      <aside
        className={`hidden md:block fixed top-0 left-0 h-screen z-40 transition-all duration-200 ${
          sidebarCollapsed ? 'w-[76px]' : 'w-[240px]'
        }`}
      >
        <Sidebar collapsed={sidebarCollapsed} />
      </aside>

      {/* Mobile Drawer */}
      <MobileNavigation isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 pt-[75px] transition-all duration-200 ${
          sidebarCollapsed ? 'md:pl-[76px]' : 'md:pl-[240px]'
        }`}
      >
        <Topbar
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed((c) => !c)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 w-full max-w-[1540px] mx-auto px-3 sm:px-4 lg:px-4 py-6 space-y-6">
          <Outlet />
        </main>

        <footer className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-7 py-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#737373]">
          <span>AETHERIS DEFI ($AETHX) · BNB Smart Chain (BEP-20) Ecosystem</span>
          <span>Demo Interface Preview · Smart contract integration pending mainnet deployment</span>
        </footer>
      </div>

      {/* Shared Wallet Connection Modal */}
      <WalletConnect />
    </div>
  );
}
