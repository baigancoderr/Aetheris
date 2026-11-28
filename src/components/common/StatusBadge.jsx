export default function StatusBadge({ status, variant }) {
  const normalized = String(status || '').toLowerCase();

  let resolved = variant;
  if (!resolved) {
    if (
      normalized.includes('active') ||
      normalized.includes('completed') ||
      normalized.includes('credited') ||
      normalized.includes('resolved') ||
      normalized.includes('enabled') ||
      normalized.includes('ready') ||
      normalized.includes('reference')
    ) {
      resolved = 'success';
    } else if (
      normalized.includes('cooling') ||
      normalized.includes('pending') ||
      normalized.includes('upcoming') ||
      normalized.includes('demo') ||
      normalized.includes('open')
    ) {
      resolved = 'warning';
    } else if (
      normalized.includes('inactive') ||
      normalized.includes('cancelled') ||
      normalized.includes('error') ||
      normalized.includes('blocked')
    ) {
      resolved = 'danger';
    } else {
      resolved = 'neutral';
    }
  }

  const toneClasses = {
    success: 'text-[#16C784]',
    warning: 'text-[#F5B51B]',
    danger: 'text-[#FF6B6B]',
    info: 'text-[#60A5FA]',
    neutral: 'text-[#A5A5A5]',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${toneClasses[resolved] || toneClasses.neutral}`}>
      {status}
    </span>
  );
}
