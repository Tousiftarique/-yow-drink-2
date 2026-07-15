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
  )
}

export default Hero
