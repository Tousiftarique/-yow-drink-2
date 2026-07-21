import { useEffect, useState } from 'react'
import './Navbar.css'
import logoDark from '../../assets/logo_dark.png'
import { Link } from 'react-router-dom'
import { flavors } from '../../data/flavors'

const NAV_LINKS = [
  { to: '#about', label: 'About' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="wrap nav-inner">
        <Link to="/" className="nav-logo">
          <img src={logoDark} alt="YOW! Drinks" />
        </Link>

        <ul className="nav-links">
          {NAV_LINKS.map(link => (
            <li key={link.to}>
              <a href={link.to} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}

          <li className="nav-dropdown">
            <a href="#flavours" className="nav-discover">
              Flavours
              <svg width="11" height="7" viewBox="0 0 11 7" fill="none">
                <path d="M1 1L5.5 5.5L10 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <ul className="nav-dropdown-menu">
              {flavors.map(f => (
                <li key={f.id}>
                  <a href={`#flavour-${f.slug}`}>
                    <span className="dropdown-swatch" style={{ background: f.accent }} />
                    {f.nav}
                  </a>
                </li>
              ))}
            </ul>
          </li>

          <li>
            <a href="#contact" className="nav-cta">
              Contact
            </a>
          </li>
        </ul>

        <button
          className={`nav-burger ${open ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setOpen(o => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>

      <div className={`nav-mobile ${open ? 'is-open' : ''}`}>
        <ul className="nav-mobile-top">
          {NAV_LINKS.map(link => (
            <li key={link.to}>
              <a href={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="nav-mobile-label">Flavours</p>
        <ul>
          {flavors.map(f => (
            <li key={f.id}>
              <a
                href={`#flavour-${f.slug}`}
                onClick={() => setOpen(false)}
              >
                <span className="dropdown-swatch" style={{ background: f.accent }} />
                {f.nav}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="nav-cta nav-cta-mobile"
          onClick={() => setOpen(false)}
        >
          Contact
        </a>
      </div>
    </header>
  )
}

export default Navbar
