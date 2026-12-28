export default function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl bg-zinc-950/80 backdrop-blur-md border border-zinc-800 shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
}
