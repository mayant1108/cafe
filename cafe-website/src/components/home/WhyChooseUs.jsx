import { FiWifi, FiShoppingBag, FiCoffee, FiUsers } from 'react-icons/fi'
import Card from '../common/Card'
import Badge from '../common/Badge'
import { motion } from 'framer-motion'

const features = [
  { icon: FiCoffee, title: 'Premium Beans', desc: 'Small-batch roasted for a richer aroma and smoother finish.', badge: 'Aurum Roast' },
  { icon: FiShoppingBag, title: 'Fresh Ingredients', desc: 'Curated daily to keep flavors bright and ingredients clean.', badge: 'Daily Select' },
  { icon: FiWifi, title: 'Free WiFi', desc: 'Settle in for meetings, studying, or creative sessions.', badge: 'Work Friendly' },
  { icon: FiUsers, title: 'Comfort Seating', desc: 'Cushioned corners and cozy spacing—designed for long stays.', badge: 'Slow Mornings' },
]

export default function WhyChooseUs() {
  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <div className="flex items-center gap-3">
              <Badge variant="gold">Why Choose Us</Badge>
              <span className="h-px w-14 bg-[var(--glass-border)]" />
            </div>
            <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              Luxury taste with a quiet, premium atmosphere
            </h3>
            <p className="mt-4 opacity-80 max-w-xl">
              From velvet foam to warm hospitality, every detail is crafted to feel like a boutique café experience.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.slice(0, 2).map((f) => {
                const Icon = f.icon
                return (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="group"
                  >
                    <Card className="p-5 transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-2xl bg-[rgba(212,175,55,0.15)] border border-[rgba(212,175,55,0.25)] flex items-center justify-center">
                          <Icon className="h-5 w-5 text-[var(--accent)]" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{f.title}</p>
                          <p className="text-xs opacity-70">{f.badge}</p>
                        </div>
                      </div>
                      <p className="mt-3 text-sm opacity-80">{f.desc}</p>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.slice(2).map((f) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                >
                  <Card className="p-5 transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-2xl bg-[rgba(111,78,55,0.12)] border border-[rgba(111,78,55,0.22)] flex items-center justify-center">
                        <Icon className="h-5 w-5 text-[var(--primary)]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{f.title}</p>
                        <p className="text-xs opacity-70">{f.badge}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm opacity-80">{f.desc}</p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

