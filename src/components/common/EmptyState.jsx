import { Inbox } from 'lucide-react';
import GoldButton from './GoldButton';

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'No records found',
  description = 'There are no items matching your current selection.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="py-12 px-6 text-center flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-2xl bg-[#F5B51B]/10 border border-[#F5B51B]/30 flex items-center justify-center text-[#F5B51B]">
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="mt-4 text-sm font-semibold text-white">{title}</h4>
      <p className="mt-1.5 text-xs text-[#A5A5A5] max-w-sm leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <GoldButton size="sm" onClick={onAction}>
            {actionLabel}
          </GoldButton>
        </div>
      )}
    </div>
  );
}
