import React from 'react'
import './Product.css'
import { flavors } from '../../data/flavors'

const Product = () => {
  return (
    <section className="products" aria-label="Our flavours">
      <div className="wrap products-head">
        <span className="eyebrow">The full range</span>
        <h2>Seven cans. Seven moods.</h2>
        <p className="products-head-sub">
          Every flavour has its own personality — pick the one that matches
          yours, or work your way through the whole lineup.
        </p>
      </div>

      {flavors.map((f, i) => (
        <div
          id={f.id}
          key={f.id}
          className={`product-row ${i % 2 === 1 ? 'is-reversed' : ''}`}
          style={{ '--row-accent': f.accent, '--row-soft': f.soft }}
        >
          <div className="wrap product-row-inner">
            <div className="product-media">
              <div className="product-media-glow" />
              <img src={f.image} alt={f.name} />
            </div>

            <div className="product-copy">
              <span className="product-tag">{f.tag}</span>
              <h3>{f.name}</h3>
              <p>{f.desc}</p>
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
    </section>
  )
}

export default Product
