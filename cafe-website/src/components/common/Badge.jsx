export default function Badge({
  children,
  className = '',
  variant = 'gold',
}) {
  const variants = {
    gold: 'bg-[rgba(212,175,55,0.18)] text-[var(--accent)] border border-[rgba(212,175,55,0.25)]',
    coffee: 'bg-[rgba(111,78,55,0.18)] text-[var(--primary)] border border-[rgba(111,78,55,0.25)]',
    neutral: 'bg-[rgba(255,255,255,0.08)] text-[var(--text)] border border-[rgba(255,255,255,0.15)]',
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${variants[variant] ?? variants.gold} ${className}`}
    >
      {children}
    </span>
  )
}

