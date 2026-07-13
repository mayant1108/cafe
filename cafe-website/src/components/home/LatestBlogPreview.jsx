import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import blogs from '../../data/blogData'
import Badge from '../common/Badge'
import { FiBookOpen, FiSearch } from 'react-icons/fi'

export default function LatestBlogPreview() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = q
      ? blogs.filter((b) => (b.title + ' ' + b.excerpt).toLowerCase().includes(q))
      : blogs

    return list.slice(0, 3)
  }, [query])

  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <Badge variant="gold">Latest Blog</Badge>
              <span className="h-px w-14 bg-[var(--glass-border)]" />
            </div>
            <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">Roastery stories & recipes</h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[rgba(255,253,248,0.35)] dark:bg-[rgba(17,17,17,0.30)] backdrop-blur-xl px-4 py-2">
            <FiSearch className="h-4 w-4 opacity-70" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search blog…"
              className="bg-transparent outline-none w-56 max-w-full text-sm"
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {filtered.map((b, idx) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.03 }}
              whileHover={{ y: -6 }}
            >
              <article className="rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                <div className="h-44 bg-gradient-to-br from-[rgba(111,78,55,0.22)] to-[rgba(212,175,55,0.16)] relative">
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <Badge variant="neutral">{b.category}</Badge>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs opacity-70 font-semibold">
                    <FiBookOpen className="h-4 w-4" />
                    <span>{b.date}</span>
                  </div>
                  <h4 className="mt-3 text-lg font-semibold tracking-tight">{b.title}</h4>
                  <p className="mt-2 text-sm opacity-80 leading-relaxed">{b.excerpt}</p>

                  <button
                    onClick={() => toast('Read more UI (demo)')}
                    className="mt-4 w-full rounded-2xl border border-[var(--glass-border)] px-4 py-2 text-sm font-semibold hover:bg-[var(--glass-bg)]"
                  >
                    Read More
                  </button>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

