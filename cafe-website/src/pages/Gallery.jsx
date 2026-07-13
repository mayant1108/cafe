import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import { galleryItems } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Gallery() {
  usePageMeta('Gallery | Aura Cafe House', 'Browse the interior, coffee, food, and dessert gallery of Aura Cafe House.')

  return (
    <main>
      <PageHero
        badge="Gallery"
        title="Cafe interiors, coffee theatre, and plated moments."
        text="A premium visual gallery built to sell atmosphere as much as flavor."
        image="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80"
      />
      <section className="section">
        <div className="shell">
          <SectionHeading eyebrow="Photo journal" title="A polished client-demo gallery with responsive masonry feel." text="From daylight brunch textures to moody evening corners, the brand language stays rich and elegant." />
          <div className="gallery-grid gallery-page">
            {galleryItems.concat(galleryItems).map((item, index) => (
              <article key={`${item.title}-${index}`} className={`gallery-card gallery-card-${(index % 3) + 1}`}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-caption">
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
