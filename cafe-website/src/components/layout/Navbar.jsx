import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiMenu, FiPhoneCall, FiX } from 'react-icons/fi'
import { navLinks } from '../../data/siteData'

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
      <div className="shell nav-wrap">
        <Link className="brand" to="/">
          <span className="brand-mark">A</span>
          <span>
            Aura Cafe House
            <small>Luxury brews and all-day dining</small>
          </span>
        </Link>

        <nav className="desktop-nav">
          {navLinks.map((item) => (
            <NavLink key={item.path} className="nav-link" to={item.path}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-call" href="tel:+919876543210">
            <FiPhoneCall />
          </a>
          <Link className="button button-solid nav-cta" to="/reservation">
            Book Table
          </Link>
          <button type="button" className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <div className={`mobile-panel ${open ? 'open' : ''}`}>
        <div className="mobile-panel-inner">
          {navLinks.map((item) => (
            <NavLink key={item.path} className="mobile-link" to={item.path} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <Link className="button button-solid" to="/reservation" onClick={() => setOpen(false)}>
            Reserve Your Table
          </Link>
        </div>
      </div>
    </header>
  )
}
