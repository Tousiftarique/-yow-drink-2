import React from 'react'
import './Footer.css'
import logo from '../../assets/logo_white.png'
<<<<<<< HEAD
import bgimg from '../../assets/bgg.jpeg'

const Footer = () => {
  return (
    <div
      className='footer-container'
      style={{ backgroundImage: `url(${bgimg})` }}
    >
      <p>info@yowdrinksuk.com</p>
      <div>
        {/* <a href='https://www.facebook.com/YoDrinksUk?mibextid=LQQJ4d' target='_blank'><i class="fa-brands fa-facebook"></i></a>&nbsp;&nbsp;&nbsp;&nbsp;
        <a href='https://www.instagram.com/yodrinks_uk/?igsh=a2UzaXpneThraDgw&utm_source=qr' target='_blank'><i class="fa-brands fa-instagram"></i></a>&nbsp;&nbsp;&nbsp;&nbsp;
        <a href='https://www.tiktok.com/@yo.drinks?_t=8mv6iGoa4Su&_r=1' target='_blank'><i class="fa-brands fa-tiktok"></i></a> */}
      </div>
      {/* <div className='footeritlyfont'>Tastes so good you’ll sip and say yo!</div> */}
      <div className="footer-img">
        {/* <h3 className='footh3'>EXPLORE YO!</h3> */}
        <img src={logo} />
        {/* <h3 className='footh3'>CONTACT US</h3> */}
      </div>
      <p>Copyright © Yow Drinks UK</p>
    </div>
=======

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-top">
          <img src={logo} alt="YOW! Drinks" className="footer-logo" />
          <p className="footer-tagline">Sip &amp; say YOW.</p>
        </div>

        <div className="footer-mid">
          <a href="mailto:info@yowdrinksuk.com" className="footer-email">
            info@yowdrinksuk.com
          </a>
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

        <div className="footer-bottom">
          <p>Copyright © {new Date().getFullYear()} Yow Drinks UK</p>
        </div>
      </div>
    </footer>
>>>>>>> c731563 (Updated footer and product styles)
  )
}

export default Footer
