import menuItems from '../../data/menuData'
import { motion } from 'framer-motion'
import { FiHeart } from 'react-icons/fi'
import Badge from '../common/Badge'
import Card from '../common/Card'

export default function PopularDrinks() {
  const popular = menuItems
    .filter((m) => m.rating >= 4.7)
    .slice(0, 6)

  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-3">
              <Badge variant="gold">Popular Drinks</Badge>
              <span className="h-px w-14 bg-[var(--glass-border)]" />
            </div>
            <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">Cozy favorites with premium flavor</h3>
          </div>
          <p className="max-w-md text-sm opacity-80">Soft textures, bold aroma and a luxury café finish.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popular.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              whileHover={{ y: -6 }}
            >
              <Card className="p-5 h-full">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold opacity-70">{item.category}</p>
                    <p className="mt-1 text-lg font-semibold">{item.name}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                      <span className="text-xs opacity-80 font-semibold">{item.rating.toFixed(1)} rating</span>
                    </div>
                  </div>
                  <div className="h-10 w-10 rounded-2xl border border-[var(--glass-border)] bg-[rgba(255,255,255,0.04)] flex items-center justify-center">
                    <FiHeart className="h-4 w-4 text-[rgba(212,175,55,0.65)]" />
                  </div>
                </div>

                <p className="mt-4 text-sm opacity-80 leading-relaxed">{item.description}</p>

                <div className="mt-5 flex items-center justify-between">
                  <Badge variant={item.isVeg ? 'neutral' : 'coffee'}>{item.isVeg ? 'Veg' : 'Non-Veg'}</Badge>
                  <div className="text-right">
                    <p className="text-[var(--accent)] font-bold">${item.price.toFixed(2)}</p>
                    {item.isBestseller ? <p className="text-[11px] opacity-70 font-semibold">Bestseller</p> : <span className="text-[11px] opacity-60">Premium</span>}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

