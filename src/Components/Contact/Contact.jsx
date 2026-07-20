import React from 'react'
import './Contact.css'

const Contact = () => {
  const [result, setResult] = React.useState("")
  const [sending, setSending] = React.useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    setSending(true)
    setResult("Sending...")
    const formData = new FormData(event.target)

    formData.append("access_key", "7b41a41c-10ee-41c2-8c4d-4939905b2d51")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })
      const data = await response.json()

      if (data.success) {
        setResult("Thanks — your message is on its way. We'll be in touch soon.")
        event.target.reset()
      } else {
        setResult(data.message)
      }
    } catch (err) {
      setResult("Something went wrong. Please try again in a moment.")
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contactsec" className="contact">
      <div className="wrap contact-inner">
        <div className="contact-intro">
          <span className="eyebrow">Sell YOW! drinks</span>
          {/* <h2>Let's stock your shelves.</h2> */}
          <p>
            Offer your customers a refreshing alternative range that comes in six different popular flavours including cola, diet cola, berry, orange, lemon and mango. We ship our product range internationally.
          </p>
          <p>
            Want to stock your shelves with Yow! Drinks or learn more about our products? Get in touch by filling the form below and one of our customer representatives will be more than happy to address your inquiry.
          </p>

          <div className="contact-facts">
            <div>
              <strong>7</strong>
              <span>Flavours</span>
            </div>
            <div>
              <strong>24×330ml</strong>
              <span>Case size</span>
            </div>
            <div>
              <strong>Worldwide</strong>
              <span>Shipping</span>
            </div>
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
  )
}

export default Contact
