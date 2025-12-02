
import { Link } from 'react-router-dom'
import './Navbar.css'
import '../../pages/pagestyle/Contact.css'

function Contact() {
  return (
    <div className="contact-container">

      <section className="contact-header">
        <h1>Contact Us</h1>
        <p>If you have any questions or need assistance, feel free to reach out.</p>
      </section>

      <section className="contact-content">

        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Email: support@yourproject.com</p>
          <p>Phone: +63 912 345 6789</p>
          <p>Address: Taytay, Rizal</p>
        </div>

        <form className="contact-form">
          <h2>Send a Message</h2>

          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <textarea placeholder="Your Message..." rows="5" required></textarea>

          <button type="submit">Submit</button>
        </form>

      </section>
    </div>
  );
}

export default Contact;