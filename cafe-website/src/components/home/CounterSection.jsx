import { useMemo } from 'react'
import CountUp from '../common/CountUpShim'
import { motion } from 'framer-motion'
import Badge from '../common/Badge'

export default function CounterSection() {
  const counters = useMemo(
    () => [
      { to: 1200, label: 'Cups served today' },
      { to: 98, label: 'Customer satisfaction' },
      { to: 45, label: 'Awards & features' },
      { to: 18, label: 'Hours slow-steep' },
    ],
    []
  )

  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-[var(--glass-border)] bg-[rgba(255,253,248,0.30)] dark:bg-[rgba(17,17,17,0.25)] backdrop-blur-xl p-6 sm:p-10 overflow-hidden relative">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[rgba(212,175,55,0.18)] blur-3xl" />
          <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-[rgba(111,78,55,0.18)] blur-3xl" />

          <div className="relative">
            <div className="flex items-center gap-3">
              <Badge variant="gold">Counter</Badge>
              <span className="h-px w-14 bg-[var(--glass-border)]" />
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {counters.map((c) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="rounded-3xl border border-[var(--glass-border)] bg-[rgba(255,255,255,0.05)] p-5 text-center"
                >
                  <p className="text-3xl sm:text-4xl font-bold text-[var(--accent)]">
                    <CountUp end={c.to} duration={2.2} separator="," />
                  </p>
                  <p className="mt-2 text-xs sm:text-sm opacity-80 font-semibold">{c.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

