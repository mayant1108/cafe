export default function Heading({
  children,
  className = '',
  as = 'h1',
}) {
  const Comp = as
  return (
    <Comp className={`text-4xl sm:text-5xl font-semibold tracking-tight ${className}`}>{children}</Comp>
  )
}

