import './Product.css'
import { flavors } from '../../data/flavors'

const Product = () => {
  return (
    <div className="products" aria-label="Our flavours">
      {flavors.map((f, i) => (
        <div
          id={`flavour-${f.slug}`}
          key={f.id}
          className={`product-row ${i % 2 === 1 ? 'is-reversed' : ''}`}
          style={{ '--row-accent': f.accent, '--row-soft': f.soft }}
        >
          <div className="wrap product-row-inner">
            <div className="product-media">
              <img src={f.image} alt={f.name} loading={i < 2 ? 'eager' : 'lazy'} />
            </div>

            <div className="product-copy">
              <span className="product-tag">{f.tag}</span>
              <h3>{f.name}</h3>
              <p>{f.desc}</p>

              <ul className="product-highlights">
                {f.highlights.map(point => (
                  <li key={point}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>

              <p className="product-serve">{f.serve}</p>

              <span className="product-pack">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="4" y="1.5" width="8" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M6 4.5H10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                {f.pack} cans
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Product
