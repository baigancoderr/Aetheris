export default function GlassCard({
  children,
  className = '',
  hoverable = false,
  padding = 'p-5',
  ...props
}) {
  return (
    <div
      className={`aether-card rounded-2xl ${hoverable ? 'aether-card-hover' : ''} ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
