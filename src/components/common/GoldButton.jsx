import { Loader2 } from 'lucide-react';

export default function GoldButton({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  type = 'button',
  onClick,
  ...props
}) {
  const sizeClasses = {
    sm: 'px-3.5 py-2 text-xs min-h-[36px]',
    md: 'px-5 py-2.5 text-sm min-h-[42px]',
    lg: 'px-6 py-3 text-sm min-h-[46px]',
  };

  const variantClasses = {
    primary:
      'bg-gold-gradient bg-gold-gradient-hover text-[#0A0804] font-semibold shadow-[0_6px_22px_-6px_rgba(245,181,27,0.65)] hover:shadow-[0_8px_26px_-4px_rgba(245,181,27,0.8)] border border-[#FFE08A]/60',
    outline:
      'bg-[#101010]/80 text-[#FFE08A] border border-[#F5B51B]/55 hover:bg-[#F5B51B]/12 hover:border-[#F5B51B]',
    ghost:
      'bg-transparent text-[#E5E5E5] hover:text-[#FFE08A] hover:bg-white/5 border border-transparent',
    danger:
      'bg-[#FF4D4D]/15 text-[#FF8080] border border-[#FF4D4D]/50 hover:bg-[#FF4D4D]/25 hover:text-white',
    success:
      'bg-[#16C784]/18 text-[#5BF0B5] border border-[#16C784]/55 hover:bg-[#16C784]/28 hover:text-white',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B51B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.primary} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
