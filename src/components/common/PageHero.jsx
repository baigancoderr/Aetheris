import BrandLogo from './BrandLogo';

export default function PageHero({
  title,
  subtitle,
  icon: Icon,
  showLogo = false,
  actions,
  rightContent,
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#F5B51B]/40 aether-hero-bg px-5 py-6 sm:px-7 sm:py-7">
      <div className="absolute inset-0 aether-stars opacity-70 pointer-events-none" />
      {/* Subtle architectural golden rings on the right echoing the AETHERIS cosmic visual identity */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 220"
        className="pointer-events-none absolute -right-12 -top-8 h-[240px] w-[420px] opacity-35 hidden md:block"
      >
        <defs>
          <radialGradient id="aethxOrb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE08A" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#F5B51B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1677FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="110" r="105" fill="url(#aethxOrb)" />
        <ellipse
          cx="260"
          cy="145"
          rx="145"
          ry="34"
          fill="none"
          stroke="#F5B51B"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <ellipse
          cx="260"
          cy="145"
          rx="105"
          ry="22"
          fill="none"
          stroke="#FFE08A"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <circle
          cx="260"
          cy="110"
          r="64"
          fill="none"
          stroke="#1677FF"
          strokeOpacity="0.35"
          strokeDasharray="4 6"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="space-y-2.5 max-w-2xl">
          {showLogo ? (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <BrandLogo className="h-14 sm:h-16 w-auto max-w-[290px]" />
            </div>
          ) : (
            <div className="flex items-center gap-3.5">
              {Icon && (
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FFE08A]/30 via-[#F5B51B]/20 to-[#D99000]/10 border border-[#F5B51B]/50 flex items-center justify-center text-[#FFE08A] shrink-0 shadow-[0_0_24px_-6px_rgba(245,181,27,0.65)]">
                  <Icon className="w-5 h-5" />
                </div>
              )}
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wide text-gold-gradient leading-tight">
                {title}
              </h1>
            </div>
          )}

          {showLogo && title && (
            <h1 className="font-display text-lg sm:text-xl lg:text-2xl font-bold tracking-[0.14em] text-[#FFE08A] pt-1">
              {title}
            </h1>
          )}

          {subtitle && (
            <p className="text-sm text-[#D1D5DB] leading-relaxed max-w-xl">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {rightContent}
          {actions}
        </div>
      </div>
    </section>
  );
}
