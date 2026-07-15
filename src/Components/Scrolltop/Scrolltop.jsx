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
  )
}

export default Scrolltop
