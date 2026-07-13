import menuItems from '../../data/menuData'
import { motion } from 'framer-motion'
import Card from '../common/Card'
import Badge from '../common/Badge'
import { FiDroplet, FiThumbsUp } from 'react-icons/fi'

export default function FeaturedCoffee() {
  const featured = menuItems.slice(0, 3)

  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-3">
              <Badge variant="gold">Featured Coffee</Badge>
              <span className="h-px w-14 bg-[var(--glass-border)]" />
            </div>
            <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              Premium brews, crafted daily
            </h3>
          </div>
          <p className="max-w-md text-sm opacity-80">
            Luxury beans, velvet foam and a premium café ambience—your best cup starts here.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {featured.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-xl overflow-hidden shadow-[0_15px_45px_rgba(0,0,0,0.10)]"
            >
              <div className="h-56 bg-gradient-to-br from-[rgba(111,78,55,0.24)] to-[rgba(212,175,55,0.18)] relative">
                <div className="absolute inset-0">
                  <div className="absolute inset-4 rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.05)]" />
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold bg-[rgba(212,175,55,0.18)] border border-[rgba(212,175,55,0.28)] text-[var(--accent)]">
                    <FiDroplet className="h-4 w-4 mr-1" /> {item.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs opacity-70 font-semibold">{item.rating.toFixed(1)} ★</p>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm opacity-80">{item.description}</p>
                    <div className="mt-3 flex items-center gap-2 text-xs opacity-75 font-semibold">
                      <FiThumbsUp className="h-4 w-4 text-[var(--accent)]" />
                      <span>{item.isVeg ? 'Veg-friendly' : 'Non-veg options'}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[var(--accent)] font-bold">${item.price.toFixed(2)}</p>
                    {item.isBestseller ? (
                      <p className="text-[11px] opacity-70 font-semibold mt-1">Bestseller</p>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

