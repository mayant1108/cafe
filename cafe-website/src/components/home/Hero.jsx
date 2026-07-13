import { motion } from 'framer-motion'
import { FiArrowRight, FiCoffee } from 'react-icons/fi'
import Button from '../common/Button'
import Badge from '../common/Badge'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(111,78,55,0.12)] via-transparent to-transparent" />
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[rgba(212,175,55,0.18)] blur-3xl" />
        <div className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-[rgba(111,78,55,0.18)] blur-3xl" />
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_15%_20%,rgba(212,175,55,0.22),transparent_35%),radial-gradient(circle_at_85%_70%,rgba(111,78,55,0.24),transparent_40%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:pt-16 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex flex-wrap gap-3 items-center">
              <Badge variant="gold">Premium Beans</Badge>
              <Badge variant="coffee">Small-Batch Roasted</Badge>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight"
            >
              Fresh Coffee Every
              <span className="text-[var(--accent)]"> Morning</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-4 text-sm sm:text-base lg:text-lg opacity-80 max-w-xl"
            >
              Experience premium taste with slow-steeped brews, velvet foam, and a luxury café ambience designed for your best moments.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Button
                variant="primary"
                className="w-full sm:w-auto"
              >
                Order Now <FiArrowRight />
              </Button>
              <Button
                variant="outline"
                className="w-full sm:w-auto"
              >
                Book Table <FiCoffee />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-10 grid grid-cols-3 gap-3 max-w-md"
            >
              {[{ label: 'Brewed Daily', v: '24/7' }, { label: 'Top Rating', v: '4.9' }, { label: 'Fast Service', v: '10m' }].map((x) => (
                <div
                  key={x.label}
                  className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-xl p-4 text-center"
                >
                  <p className="text-lg font-bold text-[var(--accent)]">{x.v}</p>
                  <p className="text-[11px] opacity-75 mt-1 font-semibold">{x.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="relative">
            {/* Coffee Cup (stylized) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative mx-auto h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]"
            >
              <div className="absolute inset-0 rounded-[56px] bg-gradient-to-br from-[rgba(212,175,55,0.22)] to-[rgba(111,78,55,0.10)] blur-2xl" />

              {/* Steam */}
              <div className="absolute left-1/2 top-12 -translate-x-1/2 flex flex-col items-center gap-3">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="h-16 w-2 rounded-full bg-[rgba(245,230,202,0.35)] blur-[0.2px]"
                    animate={{ y: [-6, -26], opacity: [0.9, 0.2] }}
                    transition={{ duration: 2.1 + i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: 'center' }}
                  />
                ))}
              </div>

              {/* Cup */}
              <motion.div
                className="absolute inset-x-0 bottom-10 mx-auto h-[220px] w-[200px] rounded-[36px] border border-[rgba(212,175,55,0.25)] bg-[rgba(255,253,248,0.55)] dark:bg-[rgba(17,17,17,0.35)] backdrop-blur-xl shadow-[0_30px_90px_rgba(0,0,0,0.28)]"
                animate={{ rotate: [0, -2, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="absolute top-7 left-1/2 -translate-x-1/2 h-10 w-24 rounded-full bg-[rgba(111,78,55,0.12)] border border-[rgba(111,78,55,0.25)]" />
                <div className="absolute top-16 left-1/2 -translate-x-1/2 h-20 w-28 rounded-full bg-[rgba(212,175,55,0.14)] border border-[rgba(212,175,55,0.25)]" />
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 h-20 w-32 rounded-b-[30px] bg-gradient-to-b from-[rgba(111,78,55,0.9)] to-[rgba(111,78,55,0.35)]" />
              </motion.div>

              {/* Saucer */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-24 w-44 rounded-full bg-[rgba(245,230,202,0.18)] border border-[rgba(212,175,55,0.22)] blur-[0.2px]" />

              {/* Floating beans */}
              <div className="absolute inset-0 pointer-events-none">
                {[
                  { x: -80, y: 40, s: 1.0 },
                  { x: 85, y: 60, s: 0.85 },
                  { x: -60, y: 140, s: 0.9 },
                  { x: 70, y: 160, s: 0.75 },
                ].map((b, idx) => (
                  <motion.div
                    key={idx}
                    className="absolute top-0 left-1/2 h-14 w-10 rounded-full bg-[linear-gradient(135deg,rgba(111,78,55,0.9),rgba(111,78,55,0.35))] border border-[rgba(212,175,55,0.25)]"
                    animate={{ y: [-6, 10], rotate: [-10, 10], opacity: [0.95, 0.7] }}
                    transition={{ duration: 2.6 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transform: `translate(${b.x}px, ${b.y}px) scale(${b.s}) rotate(-15deg)` }}
                  />
                ))}
              </div>
            </motion.div>

            <div className="hidden sm:block absolute -bottom-6 left-10 h-2 w-2 rounded-full bg-[var(--accent)]" />
          </div>
        </div>
      </div>
    </section>
  )
}

