<<<<<<< HEAD
import React from 'react'
import './Scrolltop.css'

const Scrolltop = (props) => {
    const handleVisibleButton = () => {
        const position = window.pageYOffset;
        setSrollPosition(position);
    
        if (scrollPosition > 50) {
          return setshowGoTop("goTop");
        } else if (scrollPosition < 50) {
          return setshowGoTop("goTopHidden");
        }
      };

      useEffect(() => {
        window.addEventListener("scroll", handleVisibleButton);
      });

     

  return (
    <>
    <div className={props.showGoTop} onClick={props.scrollUp}>
      <button className="goTop">
        <i className="goTop__text fas fa-chevron-up" />
      </button>
    </div>
  </>
=======
import React, { useEffect, useState } from 'react'
import './Scrolltop.css'

const Scrolltop = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.pageYOffset > 480)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <button
      className={`go-top ${visible ? 'is-visible' : ''}`}
      onClick={scrollUp}
      aria-label="Back to top"
    >
      <i className="fas fa-chevron-up"></i>
    </button>
>>>>>>> c731563 (Updated footer and product styles)
  )
}

export default Scrolltop
