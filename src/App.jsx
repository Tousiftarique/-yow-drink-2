import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Product from './Components/Product/Product'
import Footer from './Components/Footer/Footer'
import Contact from './Components/Contact/Contact'
import FlavorRail from './Components/FlavorRail/FlavorRail'
import Scrolltop from './Components/Scrolltop/Scrolltop'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Product />
      <Contact />
      <Footer />
      <FlavorRail />
      <Scrolltop />
    </div>
  )
}

export default App
