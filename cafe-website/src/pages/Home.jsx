import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import {
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiCoffee,
  FiHeart,
  FiInstagram,
  FiMapPin,
  FiPhone,
  FiPlay,
  FiSearch,
  FiShield,
  FiStar,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import CountUp from '../components/common/CountUpShim'
import SectionHeading from '../components/common/SectionHeading'
import {
  aboutHighlights,
  blogPosts,
  chef,
  features,
  galleryItems,
  heroStats,
  instagramShots,
  menuItems,
  specialOffer,
  stats,
  testimonials,
} from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65 },
}

const processSteps = [
  {
    title: 'Farm Selection',
    text: 'We source expressive micro-lots with tasting notes that stay refined in milk and black brews.',
  },
  {
    title: 'Small-Batch Roasting',
    text: 'Every profile is roasted in short cycles for layered sweetness, gentle body, and a silky finish.',
  },
  {
    title: 'Precision Brewing',
    text: 'Our bar team calibrates grind, temperature, and pour timing to keep every cup consistent.',
  },
]

const faqItems = [
  {
    question: 'Do you host private brunches and celebrations?',
    answer: 'Yes. We curate boutique gatherings, tasting tables, launch brunches, and intimate evening events with custom menus.',
  },
  {
    question: 'Are reservations required for weekends?',
    answer: 'Walk-ins are welcome, but we recommend booking ahead for weekends and golden-hour slots near the reserve bar.',
  },
  {
    question: 'Do you offer work-friendly seating?',
    answer: 'Yes. Dedicated lounge tables, charging points, and calm daytime playlists make the cafe ideal for creative work sessions.',
  },
]

const logos = ['Reserve Daily', 'Monocle Taste', 'Roast Journal', 'Design Table', 'City Luxe', 'Weekend Edit']

export default function Home() {
  usePageMeta('Aura Cafe House | Premium Cafe Experience', 'Luxury cafe website demo with menu, reservation, gallery, blog, and contact experience.')

  return (
    <main className="home-page">
      <section className="hero luxury-hero">
        <div className="hero-overlay" />
        <div className="hero-beans" aria-hidden="true">
          <span className="bean bean-1" />
          <span className="bean bean-2" />
          <span className="bean bean-3" />
          <span className="bean bean-4" />
        </div>
        <div className="shell hero-grid luxury-hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
            <span className="eyebrow">Reserve House Experience</span>
            <h1>Crafted coffee, elevated cuisine, and a quietly luxurious place to linger.</h1>
            <p>
              Aura blends boutique roasting, chef-led plates, and soft modern interiors into a destination made for brunches,
              client meetings, and unhurried evenings.
            </p>

            <div className="hero-cta-row">
              <Link className="button button-solid premium-button" to="/reservation">
                Reserve a Table <FiArrowRight />
              </Link>
              <a className="button button-ghost premium-button" href="#featured-menu">
                <FiPlay /> Explore Signature Menu
              </a>
            </div>

            <div className="hero-metrics">
              {heroStats.map((item, index) => (
                <motion.div key={item.label} className="glass-stat" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 * index + 0.2 }}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="hero-visual-wrap" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="hero-visual-card">
              <img
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=80"
                alt="Premium coffee served inside a luxury cafe"
                className="hero-image"
                loading="eager"
              />
              <div className="hero-rating glass-panel">
                <div>
                  <span>Guest Favourite</span>
                  <strong>4.9/5 average rating</strong>
                </div>
                <div className="stars-row">
                  {[...Array(5)].map((_, idx) => (
                    <FiStar key={idx} />
                  ))}
                </div>
              </div>
              <motion.div className="floating-card floating-top" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4.6 }}>
                <FiTrendingUp />
                <div>
                  <strong>Fast-growing favourite</strong>
                  <span>Featured in 12 city guides</span>
                </div>
              </motion.div>
              <motion.div className="floating-card floating-bottom" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5.2 }}>
                <FiUsers />
                <div>
                  <strong>1,500+ reservations</strong>
                  <span>Booked this month</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
        <a className="scroll-indicator" href="#why-choose-us" aria-label="Scroll to next section">
          <span />
          Scroll
        </a>
      </section>

      <section className="brand-strip">
        <div className="shell">
          <div className="logo-marquee">
            {[...logos, ...logos].map((logo, index) => (
              <span key={`${logo}-${index}`}>{logo}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A premium cafe atmosphere shaped by craft, comfort, and detail"
            text="Every corner is designed to feel polished but welcoming, with warm textures, memorable flavors, and service that feels calm and personal."
          />
          <div className="premium-feature-grid">
            {features.slice(0, 6).map((feature, index) => (
              <motion.article key={feature.title} className="premium-card feature-card" {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.08 }}>
                <div className="feature-icon-wrap">
                  <FiCoffee />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-menu" className="section section-soft">
        <div className="shell">
          <SectionHeading
            eyebrow="Featured Menu"
            title="Signature cups and chef-led plates that feel worthy of the setting"
            text="Large imagery, elegant plating, and high-conviction flavors create a menu that feels indulgent without being overdone."
            align="center"
          />
          <div className="premium-menu-grid">
            {menuItems.slice(0, 6).map((item, index) => (
              <motion.article key={item.id} className="premium-menu-card" {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.06 }}>
                <div className="menu-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <button type="button" className="wishlist" aria-label={`Add ${item.title} to favourites`}>
                    <FiHeart />
                  </button>
                  {item.badge ? <span className="menu-badge">{item.badge}</span> : null}
                </div>
                <div className="menu-content">
                  <div className="menu-topline">
                    <span>{item.category}</span>
                    <div className="rating-pill">
                      <FiStar /> {item.rating}
                    </div>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="menu-bottomline">
                    <strong>{item.price}</strong>
                    <div className="menu-actions-inline">
                      <button type="button" className="text-button">Quick View</button>
                      <Link to="/reservation" className="button button-solid small-button">Order Now</Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell split-luxury">
          <motion.div className="spotlight-image-card" {...fadeUp}>
            <img src={specialOffer.image} alt={specialOffer.title} loading="lazy" />
            <div className="offer-badge glass-panel">{specialOffer.discount}</div>
          </motion.div>
          <motion.div className="spotlight-copy" {...fadeUp} transition={{ duration: 0.7, delay: 0.12 }}>
            <span className="eyebrow">Today&apos;s Special</span>
            <h2>{specialOffer.title}</h2>
            <p>{specialOffer.text}</p>
            <div className="check-list">
              {aboutHighlights.map((item) => (
                <div key={item} className="check-item">
                  <FiCheckCircle />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <Link className="button button-solid premium-button" to="/menu">
              View Full Menu <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="shell split-luxury reverse-on-mobile">
          <motion.div className="spotlight-copy" {...fadeUp}>
            <span className="eyebrow">Signature Coffee</span>
            <h2>Built around aroma, texture, and a refined aftertaste.</h2>
            <p>
              Our reserve coffee program focuses on clean extraction, gentle sweetness, and pairings that make every cup feel intentional.
            </p>
            <div className="signature-points">
              <div className="signature-pill"><FiCoffee /> Single-origin espresso</div>
              <div className="signature-pill"><FiShield /> Weekly roast calibration</div>
              <div className="signature-pill"><FiClock /> Brewed fresh all day</div>
            </div>
          </motion.div>
          <motion.div className="process-stack" {...fadeUp} transition={{ duration: 0.7, delay: 0.1 }}>
            {processSteps.map((step, index) => (
              <div key={step.title} className="process-card glass-panel">
                <span>{`0${index + 1}`}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="shell chef-showcase">
          <motion.div className="chef-card" {...fadeUp}>
            <img src={chef.image} alt={chef.name} loading="lazy" />
          </motion.div>
          <motion.div className="chef-copy" {...fadeUp} transition={{ duration: 0.7, delay: 0.1 }}>
            <span className="eyebrow">Chef Recommendation</span>
            <h2>{chef.name}</h2>
            <p className="chef-role">{chef.title}</p>
            <p>{chef.text}</p>
            <div className="chef-facts">
              <div className="fact-chip">{chef.experience}</div>
              <div className="fact-chip">{chef.awards}</div>
            </div>
            <Link className="button button-ghost premium-button" to="/reservation">
              Book Chef&apos;s Table
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section section-soft stats-section">
        <div className="shell">
          <div className="stats-grid-luxury">
            {stats.map((item, index) => (
              <motion.div key={item.label} className="stat-luxury-card glass-panel" {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.08 }}>
                <strong>
                  <CountUp end={item.value} />
                  {item.suffix}
                </strong>
                <span>{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials-luxury">
        <div className="shell">
          <SectionHeading
            eyebrow="Customer Testimonials"
            title="Guests return for the ambience, then stay loyal for the experience"
            text="A rotating selection of voices from creatives, founders, and food lovers who treat Aura as their regular escape."
            align="center"
          />
          <Swiper modules={[Autoplay]} spaceBetween={24} slidesPerView={1.1} loop autoplay={{ delay: 2800, disableOnInteraction: false }} breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}>
            {testimonials.map((item) => (
              <SwiperSlide key={item.name}>
                <article className="testimonial-premium-card glass-panel">
                  <div className="stars-row filled">
                    {[...Array(5)].map((_, idx) => (
                      <FiStar key={idx} />
                    ))}
                  </div>
                  <p>{item.text}</p>
                  <div className="testimonial-user">
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Instagram Gallery"
            title="Captured moments from our coffee bar, plated brunches, and evening mood"
            text="A visual stream designed to feel editorial, atmospheric, and unmistakably premium."
          />
          <div className="gallery-luxury-grid">
            {[...galleryItems.slice(0, 2), ...instagramShots.slice(0, 4).map((image, index) => ({ image, title: `Instagram ${index + 1}`, category: 'Social' }))].map((item, index) => (
              <motion.a key={`${item.title}-${index}`} className="gallery-premium-card" href="/gallery" {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.05 }}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-overlay-card">
                  <FiInstagram />
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.category}</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="shell reservation-banner glass-panel">
          <motion.div {...fadeUp}>
            <span className="eyebrow">Reservation</span>
            <h2>Reserve your corner for brunch, work, or a slow coffee date.</h2>
            <p>Choose lounge seating, window tables, or a chef-curated tasting setup for intimate gatherings.</p>
          </motion.div>
          <motion.div className="reservation-actions" {...fadeUp} transition={{ duration: 0.7, delay: 0.1 }}>
            <Link className="button button-solid premium-button" to="/reservation">Reserve Now</Link>
            <a className="button button-ghost premium-button" href="tel:+919876543210"><FiPhone /> Call Concierge</a>
          </motion.div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="shell faq-grid">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Everything guests usually ask before they visit"
              text="Helpful details for reservations, private experiences, and the kind of day you can plan around Aura."
            />
          </div>
          <div className="faq-stack">
            {faqItems.map((item, index) => (
              <motion.article key={item.question} className="faq-card glass-panel" {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.08 }}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section newsletter-luxury">
        <div className="shell newsletter-premium glass-panel">
          <motion.div {...fadeUp}>
            <span className="eyebrow">Newsletter</span>
            <h2>Get tasting notes, event invites, and seasonal menu reveals.</h2>
            <p>Join our members list for early reservation windows, private supper announcements, and fresh roast drops.</p>
          </motion.div>
          <motion.form className="newsletter-form-premium" {...fadeUp} transition={{ duration: 0.7, delay: 0.1 }}>
            <div className="input-icon-wrap">
              <FiSearch />
              <input type="email" placeholder="Enter your email address" aria-label="Email address" />
            </div>
            <button type="submit" className="button button-solid premium-button">Join the List</button>
          </motion.form>
        </div>
      </section>

      <section className="section contact-luxury-section">
        <div className="shell contact-luxury-grid">
          <motion.div className="contact-info-card glass-panel" {...fadeUp}>
            <span className="eyebrow">Contact</span>
            <h2>Visit our reserve-inspired cafe house in the heart of the city.</h2>
            <div className="contact-list-luxury">
              <div><FiMapPin /> 28 Orchard Lane, Civil Lines, New Delhi</div>
              <div><FiPhone /> +91 98765 43210</div>
              <div><FiClock /> Daily · 8:00 AM to 11:00 PM</div>
            </div>
          </motion.div>
          <motion.div className="blog-mini-grid" {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }}>
            {blogPosts.slice(0, 2).map((post) => (
              <article key={post.title} className="blog-mini-card">
                <img src={post.image} alt={post.title} loading="lazy" />
                <div>
                  <span>{post.category}</span>
                  <h3>{post.title}</h3>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="floating-quick-actions" aria-hidden="true">
        <a href="https://wa.me/919876543210" className="floating-action whatsapp-action">WA</a>
        <a href="tel:+919876543210" className="floating-action call-action">Call</a>
      </div>

      <Link className="sticky-reserve-button" to="/reservation">Reserve Table</Link>
      <button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">?</button>
    </main>
  )
}

