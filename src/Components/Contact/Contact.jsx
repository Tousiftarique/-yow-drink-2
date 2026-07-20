import React from 'react'
import './Contact.css'

const Contact = () => {
<<<<<<< HEAD
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "7b41a41c-10ee-41c2-8c4d-4939905b2d51");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contactsec'>
      <div className='contactsectext'>
        <h2>SELL YOW! DRINKS</h2>
        <p>
        Offer your customers a refreshing alternative range that comes in six different popular flavours including cola, diet cola, berry, orange, lemon and mango. We ship our product range internationally. 
        </p>
        <p>
        Want to stock your shelves with Yow! Drinks or learn more about our products? Get in touch by filling the form below and one of our customer representatives will be more than happy to address your inquiry.
        </p>

      </div>
      <div className='contactformsec'>
      <h2>GET IN TOUCH</h2>
      <form onSubmit={onSubmit}>
      <div className='forminputrow'>
        <div className='forminputcolumn'>
          <label>First Name:</label>
          <input type="text" name="firstname" required/>
        </div>
        <div className='forminputcolumn'>
          <label>Last Name:</label>
          <input type="text" name="lastname" required/>
        </div>
      </div>
      <div className='forminputrow'>
        <div className='forminputcolumn'>
          <label>Company Name:</label>
          <input type="text" name="company" required/>
        </div>
        
      </div>
      <div className='forminputrow'>
        <div className='forminputcolumn'>
          <label>Phone Number:</label>
          <input type="text" name="phone" required/>
        </div>
        
        
      </div>
      <div className='forminputrow'>
        <div className='forminputcolumn'>
          <label>Message:</label>
          <textarea name="message" required></textarea>
        </div>
        
      </div>
<center><button type="submit" className='submitbtn'>SUBMIT</button></center>
</form>
      <span>{result}</span>
      

      </div>
    </div>
=======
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
>>>>>>> c731563 (Updated footer and product styles)
  )
}

export default Contact
