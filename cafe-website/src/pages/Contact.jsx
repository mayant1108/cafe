import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import { contactInfo } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Contact() {
  usePageMeta('Contact | Aura Cafe House', 'Find contact details, hours, and location for Aura Cafe House.')

  return (
    <main>
      <PageHero
        badge="Contact"
        title="Reach out, plan your visit, or book a private gathering."
        text="A polished contact page with business details, location block, and hospitality-first presentation."
        image="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80"
      />
      <section className="section">
        <div className="shell contact-grid">
          <div>
            <SectionHeading eyebrow="Contact details" title="We are always ready for reservations, collaborations, and special requests." text="Use phone, email, or visit us directly for a warm in-person welcome." />
            <div className="contact-list">
              {contactInfo.map((item) => (
                <article key={item.label} className="contact-card">
                  <strong>{item.label}</strong>
                  <p>{item.value}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="map-card">
            <div>
              <span className="eyebrow">Visit our flagship</span>
              <h3>New Delhi flagship location</h3>
              <p>28 Orchard Lane, Civil Lines, New Delhi. A production-ready map embed can be dropped in here anytime.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

