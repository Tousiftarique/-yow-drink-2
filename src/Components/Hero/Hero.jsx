import { useEffect, useState, useCallback } from 'react'
import hero from '../../assets/home_banner_opt.jpeg'
import './Hero.css'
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
    document.getElementById(`flavour-${active.slug}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" style={{ '--show-accent': active.accent, '--show-soft': active.soft }}>
      <div className="hero-bg" aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">Sip &amp; say YOW.</h1>
        </div>

        <div
          className="showcase"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="showcase-glow" aria-hidden="true" />

          <div className="showcase-row">
            <div className="showcase-meta">
              <span>Current flavour</span>
              <strong>{active.nav}</strong>
            </div>

            <div className="showcase-can-wrap">
              <button className="showcase-arrow" onClick={prev} aria-label="Previous flavour">
                <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
                  <path d="M9.5 2.5L4 7.5L9.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <div className="showcase-can-float">
                <img
                  key={active.id}
                  className="showcase-can-img"
                  src={active.image}
                  alt={active.name}
                  onClick={goToProduct}
                  role="button"
                  tabIndex={0}
                />
              </div>

              <button className="showcase-arrow" onClick={next} aria-label="Next flavour">
                <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
                  <path d="M5.5 2.5L11 7.5L5.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* <div className="showcase-dots">
            {flavors.map((f, i) => (
              <button
                key={f.id}
                className={i === index ? 'is-active' : ''}
                style={{ '--dot-accent': f.accent }}
                onClick={() => setIndex(i)}
                aria-label={`Show ${f.nav}`}
              />
            ))}
          </div> */}
        </div>
      </div>

      <div className="hero-banner">
        <img src={hero} alt="The full YOW! Drinks can lineup" />
        <div className="hero-fizz" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
    </section>
  )
}

export default Hero
