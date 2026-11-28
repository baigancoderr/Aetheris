import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import GlassCard from './GlassCard';

export default function StatCard({
  label,
  value,
  subValue,
  delta,
  deltaPositive = true,
  icon: Icon,
  onClick,
  highlight = false,
}) {
  return (
    <GlassCard
      hoverable={Boolean(onClick)}
      onClick={onClick}
      padding="p-4 sm:p-5"
      className={`relative overflow-hidden ${onClick ? 'cursor-pointer' : ''} ${
        highlight ? 'border-[#F5B51B]/65' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-[#A5A5A5] truncate">{label}</p>
          <p className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-white tabular-nums truncate">
            {value}
          </p>
          <div className="mt-1.5 flex items-center gap-2 text-xs">
            {subValue && <span className="text-[#A5A5A5] truncate">{subValue}</span>}
            {delta && (
              <span
                className={`inline-flex items-center gap-0.5 font-medium tabular-nums ${
                  deltaPositive ? 'text-[#16C784]' : 'text-[#FF4D4D]'
                }`}
              >
                {deltaPositive ? (
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5 shrink-0" />
                )}
                {delta}
              </span>
            )}
          </div>
        </div>

        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F5B51B]/25 to-[#D99000]/10 border border-[#F5B51B]/40 flex items-center justify-center shrink-0 text-[#F5B51B]">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
    </GlassCard>
  );
}
