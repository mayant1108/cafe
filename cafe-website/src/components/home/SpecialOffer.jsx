import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiClock, FiPercent, FiShoppingBag } from 'react-icons/fi'
import Button from '../common/Button'
import Badge from '../common/Badge'
import Card from '../common/Card'
import offers from '../../data/offersData'


function msToParts(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  return { h, m, s }
}

export default function SpecialOffer() {
  const offer = offers?.[0]

  const endsAtMs = useMemo(() => offer?.getEndsAtMs?.() ?? Date.now() + 1000 * 60 * 60, [offer])
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const parts = msToParts(endsAtMs - now)

  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <Card className="p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[rgba(212,175,55,0.18)] blur-2xl" />
              <div className="absolute -bottom-14 -left-14 h-44 w-44 rounded-full bg-[rgba(111,78,55,0.18)] blur-2xl" />

              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="gold">{offer?.badge ?? 'Limited Time'}</Badge>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <FiPercent className="text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">50% OFF</span>
                  <span className="opacity-70">on today’s special</span>
                </div>
              </div>

              <h3 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-tight">
                {offer?.title ?? "Today’s Special"}
              </h3>
              <p className="mt-3 opacity-80 max-w-xl">{offer?.subtitle ?? 'Premium cappuccino at a luxury price.'}</p>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <FiClock className="text-[var(--accent)]" />
                  <span>Ends in</span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Hours', value: parts.h },
                    { label: 'Minutes', value: parts.m },
                    { label: 'Seconds', value: parts.s },
                  ].map((x) => (
                    <div
                      key={x.label}
                      className="rounded-2xl border border-[var(--glass-border)] bg-[rgba(255,253,248,0.35)] dark:bg-[rgba(17,17,17,0.35)] p-4 text-center"
                    >
                      <p className="text-2xl font-bold text-[var(--accent)]">{String(x.value).padStart(2, '0')}</p>
                      <p className="text-[11px] opacity-75 mt-1 font-semibold">{x.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button className="w-full sm:w-auto" variant="gold">
                  Order Now <FiShoppingBag />
                </Button>
                <Button className="w-full sm:w-auto" variant="outline">
                  Explore Menu
                </Button>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-5"
          >
            <Card className="p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold opacity-80">Featured Pairing</p>
                  <Badge variant="neutral">Aurum Combo</Badge>
                </div>

                <div className="mt-6 rounded-3xl border border-[var(--glass-border)] bg-[rgba(255,253,248,0.30)] dark:bg-[rgba(17,17,17,0.30)] p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-lg">Caramel Latte Gold</p>
                      <p className="text-sm opacity-80 mt-1">+ Midnight Brownie Slice</p>
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-[rgba(212,175,55,0.18)] border border-[rgba(212,175,55,0.25)] flex items-center justify-center">
                      <FiPercent className="text-[var(--accent)]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm opacity-80">Premium taste, crafted for your best moments.</p>
                <div className="mt-4 h-2 rounded-full bg-[rgba(212,175,55,0.20)] overflow-hidden">
                  <div className="h-full w-2/3 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
                </div>
                <div className="mt-3 flex justify-between text-[11px] opacity-70 font-semibold">
                  <span>Popular</span>
                  <span>Limited</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

