import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import Scrolltop from '../Scrolltop/Scrolltop'
import FlavorRail from '../FlavorRail/FlavorRail'

const Layout = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="site">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Scrolltop />
      <FlavorRail />
    </div>
  )
}

export default Layout
