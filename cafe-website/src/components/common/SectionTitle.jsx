export default function SectionTitle({ eyebrow, title, subtitle, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left'

  return (
    <div className={alignClass}>
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.35em] uppercase text-[var(--primary)]/90">
          {eyebrow}
        </p>
      ) : null}
      {title ? (
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
          {title}
        </h2>
      ) : null}
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-sm sm:text-base opacity-80 mx-auto">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}

