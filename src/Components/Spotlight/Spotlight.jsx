import { useCallback, useState } from 'react'
import SectionHeading from '../SectionHeading/SectionHeading'
import { flavors } from '../../data/flavors'
import './Spotlight.css'

const Spotlight = () => {
  const [index, setIndex] = useState(0)
  const active = flavors[index]

  const next = useCallback(() => setIndex(i => (i + 1) % flavors.length), [])
  const prev = useCallback(() => setIndex(i => (i - 1 + flavors.length) % flavors.length), [])

  return (
    <section className="spotlight-section">
      <div className="wrap">
        <div className="flavours-heading-card">
          <SectionHeading
            eyebrow="Up close"
            title="Every can, unpacked."
            sub="Ingredients and nutrition, flavour by flavour."
          />
        </div>
      </div>

      <div
        className="spotlight"
        style={{ '--spot-accent': active.accent, '--spot-soft': active.soft }}
      >
        <div className="wrap">
          <div className="spotlight-row">
            <button className="spotlight-arrow" onClick={prev} aria-label="Previous flavour">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M9.5 2.5L4 7.5L9.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Prev</span>
            </button>

            <div className="spotlight-content">
              <div className="spotlight-copy">
                <h2>{active.name}</h2>
                <span className="spotlight-label">Ingredients</span>
                <p>{active.ingredients}</p>
              </div>

              <div className="spotlight-media">
                <img key={active.id} src={active.image} alt={active.name} />
              </div>

              <div className="spotlight-nutrition">
                <span className="spotlight-label">Nutritional value per 100ml</span>
                <table>
                  <tbody>
                    {active.nutrition.map(row => (
                      <tr key={row.label}>
                        <td>{row.label}</td>
                        <td>{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button className="spotlight-arrow" onClick={next} aria-label="Next flavour">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M5.5 2.5L11 7.5L5.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Next</span>
            </button>
          </div>

          <div className="spotlight-dots">
            {flavors.map((f, i) => (
              <button
                key={f.id}
                className={i === index ? 'is-active' : ''}
                onClick={() => setIndex(i)}
                aria-label={`Show ${f.nav}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Spotlight
