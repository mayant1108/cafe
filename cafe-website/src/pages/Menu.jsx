import { useMemo, useState } from 'react'
import { FiHeart, FiSearch, FiStar } from 'react-icons/fi'
import PageHero from '../components/common/PageHero'
import { menuCategories, menuItems } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  usePageMeta('Menu | Aura Cafe House', 'Explore signature coffee, brunch, desserts, pizza, and mocktails at Aura Cafe House.')

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const inCategory = activeCategory === 'All' || item.category === activeCategory
      const inQuery = `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase())
      return inCategory && inQuery
    })
  }, [activeCategory, query])

  return (
    <main>
      <PageHero
        badge="Menu"
        title="A premium all-day menu for coffee rituals and slow dining."
        text="Browse signature brews, artisanal plates, indulgent desserts, and refreshing mocktails."
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section">
        <div className="shell">
          <div className="filter-bar">
            <div className="search-box">
              <FiSearch />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your favorites" />
            </div>
            <div className="chips">
              {menuCategories.map((item) => (
                <button key={item} className={item === activeCategory ? 'chip active' : 'chip'} onClick={() => setActiveCategory(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="menu-grid menu-grid-page">
            {filtered.map((item) => (
              <article key={item.id} className="menu-card">
                <div className="menu-image">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  {item.badge ? <span className="badge">{item.badge}</span> : null}
                  <button className="wishlist" aria-label="Save item">
                    <FiHeart />
                  </button>
                </div>
                <div className="menu-content">
                  <div className="menu-topline">
                    <span>{item.category}</span>
                    <strong>{item.price}</strong>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="menu-meta">
                    <span>
                      <FiStar /> {item.rating}
                    </span>
                    <button className="button button-ghost">Order Item</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
