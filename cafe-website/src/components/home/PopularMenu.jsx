import { motion } from 'framer-motion'
import { FiHeart, FiStar } from 'react-icons/fi'
import { useMemo, useState } from 'react'
import menuItems from '../../data/menuData'
import Badge from '../common/Badge'

function formatMoney(n) {
  return `$${n.toFixed(2)}`
}

export default function PopularMenu() {
  const best = useMemo(() => menuItems.filter((i) => i.isBestseller).slice(0, 6), [])

  const [wish, setWish] = useState({})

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
              Popular drinks & bites
            </h3>
          </div>
          <p className="max-w-md text-sm opacity-80">
            Handpicked favorites—crafted for consistency, served with premium ingredients.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {best.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-xl p-4 overflow-hidden"
            >
              <div className="relative">
                <div className="h-40 rounded-2xl border border-[rgba(212,175,55,0.18)] bg-gradient-to-br from-[rgba(111,78,55,0.25)] to-[rgba(212,175,55,0.18)] flex items-center justify-center text-[var(--secondary)] font-bold">
                  <span>{item.category}</span>
                </div>

                <button
                  onClick={() => setWish((w) => ({ ...w, [item.id]: !w[item.id] }))}
                  aria-label="Add to wishlist"
                  className="absolute top-3 right-3 rounded-full p-2 border border-[var(--glass-border)] bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] backdrop-blur-xl"
                >
                  <FiHeart className={`h-4 w-4 ${wish[item.id] ? 'text-[var(--accent)]' : 'text-[var(--text)]/70'}`} />
                </button>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <FiStar className="h-4 w-4 text-[var(--accent)]" />
                    <p className="text-xs opacity-75 font-semibold">{item.rating.toFixed(1)}</p>
                    {item.isVeg ? (
                      <span className="ml-2 text-[11px] opacity-70 font-semibold">Veg</span>
                    ) : (
                      <span className="ml-2 text-[11px] opacity-70 font-semibold">Non-Veg</span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[var(--accent)]">{formatMoney(item.price)}</p>
                  {item.isBestseller ? <p className="text-[11px] opacity-70 font-semibold">Bestseller</p> : null}
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <button className="flex-1 rounded-2xl border border-[var(--glass-border)] px-3 py-2 text-sm font-semibold hover:bg-[var(--glass-bg)]">
                  Add to Cart
                </button>
                <button className="w-11 rounded-2xl bg-[rgba(212,175,55,0.18)] border border-[rgba(212,175,55,0.25)] hover:brightness-105 text-[var(--accent)] text-sm font-bold">
                  +
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

