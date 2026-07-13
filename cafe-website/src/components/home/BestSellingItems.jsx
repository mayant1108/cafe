import { motion } from 'framer-motion'
import menuItems from '../../data/menuData'
import Card from '../common/Card'
import Badge from '../common/Badge'
import { FiStar } from 'react-icons/fi'

export default function BestSellingItems() {
  const best = menuItems.filter((m) => m.isBestseller).slice(0, 4)

  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-3">
              <Badge variant="gold">Best Selling Items</Badge>
              <span className="h-px w-14 bg-[var(--glass-border)]" />
            </div>
            <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              The favorites people keep ordering
            </h3>
          </div>
          <p className="max-w-md text-sm opacity-80">Rich aroma, refined taste, premium presentation.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {best.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl overflow-hidden"
            >
              <Card className="p-4 sm:p-5 h-full">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">{item.category}</p>
                    <p className="mt-1 font-semibold text-lg">{item.name}</p>
                  </div>
                  <div className="h-10 w-10 rounded-2xl border border-[rgba(212,175,55,0.25)] bg-[rgba(212,175,55,0.18)] flex items-center justify-center">
                    <FiStar className="h-4 w-4 text-[var(--accent)]" />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FiStar className="h-4 w-4 text-[var(--accent)]" />
                    <p className="text-xs opacity-80 font-semibold">{item.rating.toFixed(1)}</p>
                    {item.isVeg ? (
                      <Badge variant="neutral" className="ml-2">Veg</Badge>
                    ) : (
                      <Badge variant="neutral" className="ml-2">Non-Veg</Badge>
                    )}
                  </div>
                  <p className="font-bold text-[var(--accent)]">${item.price.toFixed(2)}</p>
                </div>

                <p className="mt-4 text-sm opacity-80 leading-relaxed">{item.description}</p>

                <div className="mt-4">
                  <button className="w-full rounded-2xl border border-[var(--glass-border)] px-3 py-2 text-sm font-semibold hover:bg-[var(--glass-bg)]">
                    Add to Cart
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

