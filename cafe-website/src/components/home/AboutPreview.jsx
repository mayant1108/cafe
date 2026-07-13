import { motion } from 'framer-motion'
import { FiAward, FiDroplet, FiStar } from 'react-icons/fi'
import Card from '../common/Card'
import Badge from '../common/Badge'

const points = [
  { icon: FiAward, title: 'Awards & Quality', desc: 'Premium roast selection with consistent flavor benchmarks.' },
  { icon: FiDroplet, title: 'Fresh & Flavorful', desc: 'Daily prep ensures clean notes and a smooth finish.' },
  { icon: FiStar, title: 'Customer Loved', desc: 'A café experience that feels warm, elegant, and effortless.' },
]

export default function AboutPreview() {
  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Badge variant="gold">Café Story</Badge>
              <span className="h-px w-14 bg-[var(--glass-border)]" />
            </div>
            <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              Crafted for slow mornings and golden evenings
            </h3>
            <p className="mt-4 opacity-80">
              Café Aurum blends luxury minimalism with barista precision—so every sip tastes premium, every visit feels special.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {points.map((p) => {
                const Icon = p.icon
                return (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                  >
                    <Card className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-2xl bg-[rgba(212,175,55,0.15)] border border-[rgba(212,175,55,0.25)] flex items-center justify-center">
                          <Icon className="h-5 w-5 text-[var(--accent)]" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{p.title}</p>
                          <p className="text-xs opacity-70 mt-1">Aurum detail</p>
                        </div>
                      </div>
                      <p className="mt-3 text-sm opacity-80">{p.desc}</p>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(111,78,55,0.18)] via-transparent to-[rgba(212,175,55,0.18)]" />
              <div className="relative grid grid-cols-2 gap-3 p-4 sm:p-6">
                {[
                  { title: 'Small Batches', sub: 'Roasted daily', grad: 'from-[rgba(212,175,55,0.28)] to-[rgba(111,78,55,0.12)]' },
                  { title: 'Velvet Foam', sub: 'Micro-bubbles', grad: 'from-[rgba(111,78,55,0.22)] to-[rgba(212,175,55,0.16)]' },
                  { title: 'Cozy Ambience', sub: 'Luxury minimal', grad: 'from-[rgba(212,175,55,0.20)] to-[rgba(17,17,17,0.05)]' },
                  { title: 'Barista Craft', sub: 'Precision blended', grad: 'from-[rgba(111,78,55,0.22)] to-[rgba(17,17,17,0.06)]' },
                ].map((x, i) => (
                  <motion.div
                    key={x.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.05 }}
                    className={`rounded-3xl border border-[var(--glass-border)] bg-[rgba(255,255,255,0.05)] overflow-hidden p-4 ${i === 0 ? 'col-span-2' : ''}`}
                  >
                    <div className={`h-28 rounded-2xl bg-gradient-to-br ${x.grad}`} />
                    <p className="mt-3 font-semibold">{x.title}</p>
                    <p className="text-xs opacity-70 mt-1">{x.sub}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

