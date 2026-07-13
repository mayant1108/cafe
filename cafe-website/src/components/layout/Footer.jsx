import { Link } from 'react-router-dom'
import { FiFacebook, FiInstagram, FiMail, FiMapPin } from 'react-icons/fi'
import { contactInfo, instagramShots, navLinks } from '../../data/siteData'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <span className="eyebrow">Aura Cafe House</span>
          <h3>Luxury coffee experiences shaped for everyday rituals.</h3>
          <p>
            Crafted drinks, warm hospitality, and a premium atmosphere for brunches, work sessions, and evening conversations.
          </p>
        </div>

        <div>
          <h4>Quick links</h4>
          <div className="footer-links">
            {navLinks.map((item) => (
              <Link key={item.path} to={item.path}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4>Contact</h4>
          <div className="footer-contact">
            {contactInfo.map((item) => (
              <p key={item.label}>
                <strong>{item.label}:</strong> {item.value}
              </p>
            ))}
            <div className="footer-socials">
              <a href="https://instagram.com" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="https://facebook.com" aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="mailto:hello@auracafehouse.com" aria-label="Email">
                <FiMail />
              </a>
              <a href="https://maps.google.com" aria-label="Location">
                <FiMapPin />
              </a>
            </div>
          </div>
        </div>

        <div>
          <h4>Instagram</h4>
          <div className="footer-gallery">
            {instagramShots.map((image, index) => (
              <img key={image} src={image} alt={`Cafe moment ${index + 1}`} loading="lazy" />
            ))}
          </div>
        </div>
      </div>

      <div className="shell footer-bottom">
        <p>© 2026 Aura Cafe House. All rights reserved.</p>
        <p>Designed for premium cafe demos with responsive React experience.</p>
      </div>
    </footer>
  )
}

