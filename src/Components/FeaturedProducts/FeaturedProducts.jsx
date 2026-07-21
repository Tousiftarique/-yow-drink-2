import './FeaturedProducts.css'
import { flavors } from '../../data/flavors'

const FeaturedProducts = () => {
  return (
    <section className="featured-products">
      <div className="wrap featured-products-inner">
        <span className="featured-products-badge">Featured products</span>
        <h2 className="featured-products-title">Seven flavours, endless refreshment.</h2>

        <div className="featured-products-grid">
          {flavors.map((f, i) => (
            <div className="featured-card" key={f.id}>
              <div className="featured-card-media">
                <div className="featured-card-case">
                  <img src={f.image} alt={`${f.name} case pack`} loading={i < 4 ? 'eager' : 'lazy'} />
                  <span className="featured-card-note">Case photo coming soon</span>
                </div>
                <img className="featured-card-can" src={f.image} alt={f.name} loading={i < 4 ? 'eager' : 'lazy'} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
