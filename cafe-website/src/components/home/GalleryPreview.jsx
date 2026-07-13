import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import galleryItems, { galleryCategories } from '../../data/galleryData'
import Badge from '../common/Badge'

const categoryOrder = galleryCategories

export default function GalleryPreview() {
  const [cat, setCat] = useState('All')

  const filtered = useMemo(() => {
    const list = cat === 'All' ? galleryItems : galleryItems.filter((g) => g.category === cat)
    return list.slice(0, 8)
  }, [cat])

  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <div className="flex items-center gap-3">
              <Badge variant="gold">Gallery</Badge>
              <span className="h-px w-14 bg-[var(--glass-border)]" />
            </div>
            <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              Premium moments in every frame
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {categoryOrder.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-full border transition ${
                  c === cat
                    ? 'border-[rgba(212,175,55,0.45)] bg-[rgba(212,175,55,0.15)] text-[var(--accent)]'
                    : 'border-[var(--glass-border)] bg-transparent opacity-80 hover:opacity-100'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
          {filtered.map((g, idx) => (
            <motion.div
              key={g.id}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className={`relative overflow-hidden rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] ${
                idx % 5 === 0 ? 'row-span-2' : ''
              }`}
            >
              <div className="h-44 md:h-40 bg-gradient-to-br from-[rgba(111,78,55,0.24)] to-[rgba(212,175,55,0.16)]" />
              <div className="absolute inset-0 opacity-0 hover:opacity-100 transition bg-black/30" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-sm font-semibold text-white drop-shadow">{g.title}</p>
                <p className="text-xs opacity-80 text-white/90">{g.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

