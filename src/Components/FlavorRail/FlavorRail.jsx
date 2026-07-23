// import { useEffect, useState } from 'react'
// import { Link } from 'react-scroll'
// import { flavors } from '../../data/flavors'
// import './FlavorRail.css'

// // The signature element of the redesign: a slim rail of can-colour dots
// // that tracks which flavour section is on screen. As the visitor scrolls,
// // it smoothly repaints the page's --accent / --accent-soft CSS variables
// // to match — so buttons, underlines and the eyebrow labels all shift in
// // step with the can currently in view.
// const FlavorRail = () => {
//   const [active, setActive] = useState(flavors[0].slug)
//   const [visible, setVisible] = useState(false)

//   useEffect(() => {
//     const onScroll = () => setVisible(window.scrollY > 560)
//     onScroll()
//     window.addEventListener('scroll', onScroll, { passive: true })
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])

//   useEffect(() => {
//     const sections = flavors
//       .map(f => document.getElementById(`flavour-${f.slug}`))
//       .filter(Boolean)

//     if (!sections.length) return

//     const applyAccent = (flavor) => {
//       const root = document.documentElement
//       root.style.setProperty('--accent', flavor.accent)
//       root.style.setProperty('--accent-soft', flavor.soft)
//     }

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const flavor = flavors.find(f => `flavour-${f.slug}` === entry.target.id)
//             if (flavor) {
//               setActive(flavor.slug)
//               applyAccent(flavor)
//             }
//           }
//         })
//       },
//       { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
//     )

//     sections.forEach(sec => observer.observe(sec))
//     return () => observer.disconnect()
//   }, [])

//   return (
//     <nav className={`flavor-rail ${visible ? 'is-visible' : ''}`} aria-label="Jump to flavour">
//       {flavors.map((f) => (
//         <Link
//           key={f.id}
//           to={`flavour-${f.slug}`}
//           smooth={true}
//           offset={-60}
//           duration={500}
//           className={`rail-dot ${active === f.slug ? 'is-active' : ''}`}
//           style={{ '--dot-color': f.accent }}
//         >
//           <span className="rail-dot-mark" />
//           <span className="rail-dot-label">{f.name.replace('YOW! ', '')}</span>
//         </Link>
//       ))}
//     </nav>
//   )
// }

// export default FlavorRail
