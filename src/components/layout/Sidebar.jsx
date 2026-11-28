import { NavLink, useNavigate } from 'react-router-dom';
import { ArrowRight, PanelLeftClose, PanelLeftOpen, Layers } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../../data/navigation';
import BrandLogo from '../common/BrandLogo';

export default function Sidebar({ collapsed = false, onToggleCollapse, onNavigate }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#050505] border-r border-[#F5B51B]/25 select-none">
      {/* Brand Header */}
      <div
        className={`flex items-center justify-between px-4 border-b border-[#F5B51B]/20 shrink-0 ${
          collapsed ? 'h-[75px] justify-center' : 'py-4'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            navigate('/dashboard');
            onNavigate?.();
          }}
          className="flex items-center justify-center focus:outline-none cursor-pointer w-full"
          aria-label="Go to AETHERIS DEFI Dashboard"
        >
          {collapsed ? (
            <BrandLogo className="h-9 w-9 object-contain" />
          ) : (
            <BrandLogo className="h-12 w-auto max-w-[196px] mx-auto" />
          )}
        </button>

        {onToggleCollapse && !collapsed && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="hidden md:flex lg:hidden p-1.5 rounded-lg text-[#A5A5A5] hover:text-[#FFE08A] hover:bg-white/5 transition-colors cursor-pointer shrink-0"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}
      </div>

      {onToggleCollapse && collapsed && (
        <div className="hidden md:flex lg:hidden justify-center py-2 border-b border-white/5">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            className="p-1.5 rounded-lg text-[#F5B51B] hover:bg-white/5 cursor-pointer"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main navigation">
        {NAVIGATION_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.id}
              to={item.path}
              onClick={() => onNavigate?.()}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 whitespace-nowrap ${
                  collapsed ? 'justify-center px-2' : ''
                } ${
                  isActive
                    ? 'bg-gold-gradient text-[#0A0804] font-semibold shadow-[0_6px_22px_-6px_rgba(245,181,27,0.75)]'
                    : 'text-[#D4D4D8] hover:text-white hover:bg-[#F5B51B]/10'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      isActive ? 'text-[#0A0804]' : 'text-[#F5B51B] group-hover:text-[#FFE08A]'
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Ecosystem Card + Network Footer */}
      {!collapsed && (
        <div className="p-3.5 space-y-3 border-t border-[#F5B51B]/20 shrink-0">
          <div className="relative overflow-hidden rounded-xl border border-[#F5B51B]/45 bg-gradient-to-b from-[#1B1508] via-[#100D06] to-[#080808] p-3.5 text-center">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-28 h-20 rounded-full bg-[#F5B51B]/25 blur-2xl pointer-events-none" />
            <p className="relative text-[11px] font-medium text-[#FFE08A]">Join the</p>
            <p className="relative font-display text-sm font-bold text-white tracking-wide">
              Aetheris Ecosystem
            </p>
            <p className="relative mt-0.5 text-[11px] text-[#A5A5A5]">Stake · Earn · Grow</p>
            <button
              type="button"
              onClick={() => {
                navigate('/staking');
                onNavigate?.();
              }}
              className="relative mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-gold-gradient bg-gold-gradient-hover px-3 py-2 text-xs font-semibold text-[#0A0804] shadow-[0_4px_16px_-4px_rgba(245,181,27,0.7)] transition-all cursor-pointer"
            >
              Join Now
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 py-1 text-xs text-[#A5A5A5]">
            <Layers className="w-4 h-4 text-[#F5B51B] shrink-0" />
            <div className="leading-tight">
              <span className="block text-[10px] text-[#737373]">Powered by</span>
              <span className="font-semibold text-[#F5B51B]">BNB Smart Chain</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
