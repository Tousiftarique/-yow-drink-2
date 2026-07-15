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
  )
}

export default Navbar
