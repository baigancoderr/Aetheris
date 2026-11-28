export default function Loader({ rows = 4, label = 'Loading data...' }) {
  return (
    <div className="space-y-3 py-4" role="status" aria-label={label}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-10 rounded-xl bg-white/[0.04] border border-[#F5B51B]/10 animate-pulse"
        />
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}
