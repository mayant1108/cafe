export default function Card({ className = '', children }) {
  return (
    <div
      className={`rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] ${className}`}
    >
      {children}
    </div>
  )
}

