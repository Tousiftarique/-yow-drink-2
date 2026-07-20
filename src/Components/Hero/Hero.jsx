<<<<<<< HEAD
import React from 'react'
import hero from '../../assets/home_banner.jpeg'
import './Hero.css'

const Hero = () => {
  return (
    <div>
      <div className='hero'>
        <img src={hero} />
      </div>
    </div>
=======
import React, { useEffect, useState, useCallback } from 'react'
import hero from '../../assets/home_banner_opt.jpeg'
import './Hero.css'
import { Link, scroller } from 'react-scroll'
import { flavors } from '../../data/flavors'

const Hero = () => {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const active = flavors[index]

  const next = useCallback(() => setIndex(i => (i + 1) % flavors.length), [])
  const prev = useCallback(() => setIndex(i => (i - 1 + flavors.length) % flavors.length), [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, 3200)
    return () => clearInterval(t)
  }, [paused, next])

  const goToProduct = () => {
    scroller.scrollTo(active.id, { smooth: true, duration: 600, offset: -70 })
  }

  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          {/* <span className="eyebrow">UK · 7 Flavours · Zero Compromise</span> */}
          <h1 className="hero-title">
            {/* Crack one open.<br /> */}
            <span className="hero-title-accent">Sip &amp; say YOW.</span>
          </h1>
          <p className="hero-sub">
            A refreshing range of seven bold flavours, brewed for the moments
            that need a little fizz. Grab a can, find your favourite, and
            tell everyone about it.
          </p>
          <div className="hero-actions">
            <Link to="colasec" smooth={true} offset={-70} duration={600} className="btn btn-primary">
              Explore flavours
            </Link>
            <Link to="contactsec" smooth={true} offset={-40} duration={600} className="btn btn-ghost">
              Contact
            </Link>
          </div>
        </div>

        <div
          className="showcase"
          style={{ '--show-accent': active.accent, '--show-soft': active.soft }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="showcase-card" onClick={goToProduct} role="button" tabIndex={0}>
            <div className="showcase-banner">
              <span>Sip &amp; say</span>
              <h3>{active.nav.replace('YOW! ', '')}</h3>
            </div>

            <div className="showcase-media">
              <img key={active.id} src={active.image} alt={active.name} />
            </div>

            <div className="showcase-info">
              <span className="showcase-info-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="4" y="1.5" width="8" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M6 4.5H10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
              </span>
              <div className="showcase-info-text">
                <strong>Ready to ship</strong>
                <span>{active.pack} cans</span>
              </div>
              <span className="showcase-cta">
                Explore
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M3 1.5L9 6L3 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </div>
          </div>

          <div className="showcase-footer">
            <div className="showcase-footer-label">
              <span>Current flavour</span>
              <strong>{active.nav}</strong>
            </div>
            <div className="showcase-arrows">
              <button onClick={prev} aria-label="Previous flavour">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path d="M9.5 2.5L4 7.5L9.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button onClick={next} aria-label="Next flavour">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path d="M5.5 2.5L11 7.5L5.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="showcase-dots">
            {flavors.map((f, i) => (
              <button
                key={f.id}
                className={i === index ? 'is-active' : ''}
                style={{ '--dot-accent': f.accent }}
                onClick={() => setIndex(i)}
                aria-label={`Show ${f.nav}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="hero-banner">
        <img src={hero} alt="The full YOW! Drinks can lineup" />
        <div className="hero-fizz" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
    </section>
>>>>>>> c731563 (Updated footer and product styles)
  )
}

export default Hero
