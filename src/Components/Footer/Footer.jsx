import { Link } from 'react-router-dom'
import './Footer.css'
import logo from '../../assets/logo_white.png'
import { flavors } from '../../data/flavors'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/">
              <img src={logo} alt="YOW! Drinks" className="footer-logo" />
            </Link>
            <p className="footer-tagline">Sip &amp; say YOW.</p>
            <div className="footer-social">
              <a href="https://www.facebook.com/YoDrinksUk?mibextid=LQQJ4d" target="_blank" rel="noreferrer" aria-label="Facebook">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="https://www.instagram.com/yodrinks_uk/?igsh=a2UzaXpneThraDgw&utm_source=qr" target="_blank" rel="noreferrer" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="https://www.tiktok.com/@yo.drinks?_t=8mv6iGoa4Su&_r=1" target="_blank" rel="noreferrer" aria-label="TikTok">
                <i className="fa-brands fa-tiktok"></i>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><a href="#about">About</a></li>
              <li><a href="#flavours">Flavours</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Flavours</h4>
            <ul>
              {flavors.map(f => (
                <li key={f.id}>
                  <a href={`#flavour-${f.slug}`}>{f.nav}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get in touch</h4>
            <a href="mailto:info@yowdrinksuk.com" className="footer-email">
              info@yowdrinksuk.com
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright © {new Date().getFullYear()} Yow Drinks UK</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
