import React from 'react'
import './Contact.css'

const Contact = () => {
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
  )
}

export default Contact
