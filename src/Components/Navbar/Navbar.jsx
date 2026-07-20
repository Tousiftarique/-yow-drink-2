<<<<<<< HEAD
import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo_white_bgss.png'
import next from '../../assets/next.png'
import { Link } from 'react-scroll'

const Navbar = () => {
  return (
    <nav>
        <img className='logoclas' src={logo} alt="yodrink logo"/>
        <ul>
          <li className='dropmain'>
          <span className='disbtn'>DISCOVER <img src={next} /></span>
          <ul className='drpmenu'>
            <li>
              
              <Link to='colasec' smooth={true} offset={-50} duration={500} >YOW! COLA</Link>
            </li>
            <li>
            <Link to='orangesec' smooth={true} offset={-50} duration={500} >YOW! ORANGE</Link>
            </li>
            <li>
            <Link to='citrussec' smooth={true} offset={-50} duration={500} >YOW! LEMON</Link>
            </li>
            <li>
            <Link to='berrysec' smooth={true} offset={-50} duration={500} >YOW! BERRY</Link>
            </li>
            <li>
            <Link to='dietsec' smooth={true} offset={-50} duration={500} >YOW! DIET</Link>
            </li>
            <li>
            <Link to='mangosec' smooth={true} offset={-50} duration={500} >YOW! MANGO</Link>
            </li>
            <li>
            <Link to='guavasec' smooth={true} offset={-50} duration={500} >YOW! GUAVA</Link>
            </li>
          </ul>
         </li>
          <li><span className='cnbtn'><Link to='contactsec' smooth={true} offset={-30} duration={500} >CONTACT</Link></span></li>
        </ul>
    </nav>
=======
import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo_dark.png'
import { Link } from 'react-scroll'
import { flavors } from '../../data/flavors'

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
        <a
          href="#"
          className="nav-logo"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        >
          <img src={logo} alt="YOW! Drinks" />
        </a>

        <ul className="nav-links">
          <li className="nav-dropdown">
            <span className="nav-discover">
              Flavours
              <svg width="11" height="7" viewBox="0 0 11 7" fill="none">
                <path d="M1 1L5.5 5.5L10 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <ul className="nav-dropdown-menu">
              {flavors.map(f => (
                <li key={f.id}>
                  <Link to={f.id} smooth={true} offset={-70} duration={500}>
                    <span className="dropdown-swatch" style={{ background: f.accent }} />
                    {f.nav}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <Link to="contactsec" smooth={true} offset={-40} duration={500} className="nav-cta">
              Contact
            </Link>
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
        <p className="nav-mobile-label">Flavours</p>
        <ul>
          {flavors.map(f => (
            <li key={f.id}>
              <Link
                to={f.id}
                smooth={true}
                offset={-70}
                duration={500}
                onClick={() => setOpen(false)}
              >
                <span className="dropdown-swatch" style={{ background: f.accent }} />
                {f.nav}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="contactsec"
          smooth={true}
          offset={-40}
          duration={500}
          className="nav-cta nav-cta-mobile"
          onClick={() => setOpen(false)}
        >
          Contact
        </Link>
      </div>
    </header>
>>>>>>> c731563 (Updated footer and product styles)
  )
}

export default Navbar
