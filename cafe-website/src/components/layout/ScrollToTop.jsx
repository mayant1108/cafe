import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiArrowUp, FiMessageCircle, FiPhone } from 'react-icons/fi'

export default function ScrollToTop() {
  const { pathname } = useLocation()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      const ratio = total > 0 ? (window.scrollY / total) * 100 : 0
      setProgress(ratio)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="floating-actions">
        <a href="https://wa.me/919876543210" className="floating-chip" aria-label="WhatsApp">
          <FiMessageCircle />
        </a>
        <a href="tel:+919876543210" className="floating-chip" aria-label="Call">
          <FiPhone />
        </a>
        <button className="floating-chip" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <FiArrowUp />
        </button>
      </div>
      <Link className="sticky-reserve" to="/reservation">
        Reserve Now
      </Link>
    </>
  )
}
