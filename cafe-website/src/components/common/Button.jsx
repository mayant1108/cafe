import { motion } from 'framer-motion'

export default function Button({
  variant = 'primary',
  className = '',
  children,
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
}) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition shadow-sm overflow-hidden'

  const variants = {
    primary:
      'bg-[var(--primary)] text-[var(--secondary)] hover:brightness-110',
    outline:
      'bg-transparent border border-[var(--glass-border)] text-[var(--text)] hover:bg-[var(--glass-bg)]',
    ghost:
      'bg-transparent text-[var(--text)] hover:bg-[var(--glass-bg)] border border-transparent hover:border-[var(--glass-border)]',
    gold:
      'bg-[var(--accent)] text-[var(--dark)] hover:brightness-105',
  }

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant] ?? variants.primary} ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition duration-300">
        <span className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-sm" />
      </span>
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}

