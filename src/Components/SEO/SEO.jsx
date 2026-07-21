import { useEffect } from 'react'

const SITE_NAME = 'YOW! Drinks'

const SEO = ({ title, description }) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME

    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])

  return null
}

// eslint-disable-next-line react-refresh/only-export-components -- side-effect-only component, never renders JSX
export default SEO
