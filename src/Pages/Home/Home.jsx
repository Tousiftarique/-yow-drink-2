import { useState } from 'react'
import SEO from '../../Components/SEO/SEO'
import Hero from '../../Components/Hero/Hero'
import About from '../../Components/About/About'
import Product from '../../Components/Product/Product'
//import FeaturedProducts from '../../Components/FeaturedProducts/FeaturedProducts'
import SectionHeading from '../../Components/SectionHeading/SectionHeading'
import Spotlight from '../../Components/Spotlight/Spotlight'
import './Home.css'

const TRUST_FACTS = [
  { value: '7', label: 'Bold flavours' },
  { value: '24×330ml', label: 'Case size' },
  // { value: 'Worldwide', label: 'Shipping' },
]

const Home = () => {
  const [result, setResult] = useState('')
  const [sending, setSending] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    setSending(true)
    setResult('Sending...')
    const formData = new FormData(event.target)
    formData.append('access_key', '7b41a41c-10ee-41c2-8c4d-4939905b2d51')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (data.success) {
        setResult("Thanks — your message is on its way. We'll be in touch soon.")
        event.target.reset()
      } else {
        setResult(data.message)
      }
    } catch (err) {
      setResult('Something went wrong. Please try again in a moment.')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <SEO
        title="Sip & Say YOW."
        description="YOW! Drinks — a refreshing range of seven bold flavours in 24×330ml cans, shipped worldwide."
      />
      <Hero />

      <section className="trust-strip">
        <div className="wrap trust-strip-inner">
          {TRUST_FACTS.map(fact => (
            <div className="trust-fact" key={fact.label}>
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </div>
          ))}
        </div>
      </section>

      <About />

      <Spotlight />

      <section className="home-flavours" id="flavours">
        <div className="wrap">
          <div className="flavours-heading-card">
            <SectionHeading
              eyebrow="The full range"
              title="Seven cans. Seven moods."
              sub="Every flavour has its own personality — pick the one that matches yours, or work your way through the whole lineup."
            />
          </div>
        </div>
        <Product />
      </section>

      {/* // <FeaturedProducts /> */}

      <section className="home-cta">
        <div className="wrap home-cta-inner">
          <div>
            <span className="eyebrow">Sell YOW! drinks</span>
            <h2>Let&apos;s stock your shelves.</h2>
            <p>Get in touch and we&apos;ll help you find the right range for your business.</p>
          </div>
          <a href="#contact" className="btn btn-primary">
            Get in touch
          </a>
        </div>
      </section>

      <section className="home-contact" id="contact">
        <div className="wrap contact-inner">
          <div className="contact-intro">
            <SectionHeading eyebrow="Contact us" title="We're ready when you are." align="left" />
            <p>
              Offer your customers a refreshing alternative range that comes
              in seven bold flavours including cola, diet cola, berry,
              orange, lemon, mango and guava. We ship our product range
              internationally.
            </p>
            <p>
              Want to stock your shelves with YOW! Drinks or learn more about
              our products? Fill in the form and one of our team will be in
              touch.
            </p>

            <div className="contact-facts">
              {TRUST_FACTS.map(fact => (
                <div key={fact.label}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-panel">
            <h3>Get in touch</h3>
            <form onSubmit={onSubmit}>
              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="firstname">First name</label>
                  <input id="firstname" type="text" name="firstname" required />
                </div>
                <div className="form-col">
                  <label htmlFor="lastname">Last name</label>
                  <input id="lastname" type="text" name="lastname" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="company">Company name</label>
                  <input id="company" type="text" name="company" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="phone">Phone number</label>
                  <input id="phone" type="text" name="phone" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="4" required></textarea>
                </div>
              </div>
              <button type="submit" className="submit-btn" disabled={sending}>
                {sending ? 'Sending…' : 'Send message'}
              </button>
              {result && <p className="form-result">{result}</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
