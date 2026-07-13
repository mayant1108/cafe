import { motion } from 'framer-motion'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import { timeline } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export default function About() {
  usePageMeta('About Aura Cafe House', 'Learn the story, vision, and hospitality philosophy behind Aura Cafe House.')

  return (
    <main>
      <PageHero
        badge="About us"
        title="A premium cafe story shaped by craft and hospitality."
        text="Aura Cafe House brings together boutique coffee culture, chef-led comfort plates, and interiors designed for meaningful time."
        image="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section">
        <div className="shell split-section">
          <div>
            <SectionHeading eyebrow="Owner message" title="We wanted to build a place where quality feels effortless." text="Every roast, plate, and detail exists to make people feel relaxed, hosted, and inspired to stay longer." />
          </div>
          <motion.div className="quote-card" initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p>
              Our idea of luxury is not formality. It is warmth, consistency, and thoughtful design in every interaction.
            </p>
            <strong>Aria Mehra, Founder</strong>
          </motion.div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="shell">
          <SectionHeading eyebrow="Our journey" title="From neighborhood coffee bar to destination cafe." text="A timeline built on slow growth, trust, and an obsession with quality." align="center" />
          <div className="timeline">
            {timeline.map((item) => (
              <article key={item.year} className="timeline-card">
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
