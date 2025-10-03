import { useState } from 'react';
import '../styles/Contact.css';
import { Github, Linkedin, Twitter } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => {
      setFormStatus('');
    }, 3000);
  };

  return (
    <section id="contact" className="contact">
      {/* Centered Heading */}
      <div className="contact-center">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Feel free to reach out for collaborations, opportunities, or just a friendly chat
        </p>
      </div>

      {/* Contact Info + Form */}
      <div className="contact-content">
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p className="contact-description">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div className="contact-text">
                <h4>Email</h4>
                <a href="mailto:venkatborru986@gmail.com">venkatborru986@gmail.com</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-text">
                <h4>Phone</h4>
                <a href="tel:+918688789462">+91 86887 89462</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-text">
                <h4>Location</h4>
                <p>Bapatla, Andhra Pradesh, India</p>
              </div>
            </div>
          </div>

          <div className="social-links">
            <h4>Connect With Me</h4>
            <div className="social-icons">
              <a
                href="https://github.com/Venkat-612"
                className="social-icon"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github />
              </a>
              <a
                href="https://www.linkedin.com/in/venkat-borru-21b6742b7/"
                className="social-icon"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin />
              </a>
              <a
                href="https://x.com/Venkat3075"
                className="social-icon"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter />
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <h3>Send Message</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="xxxxxxx@gmail.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Message subject"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Your message..."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
            {formStatus && <p className="form-status">{formStatus}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
