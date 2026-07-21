import './SectionHeading.css'

const SectionHeading = ({ eyebrow, title, sub, align = 'center', className = '' }) => {
  return (
    <div className={`section-heading section-heading-${align} ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && <h2>{title}</h2>}
      {sub && <p className="section-heading-sub">{sub}</p>}
    </div>
  )
}

export default SectionHeading
