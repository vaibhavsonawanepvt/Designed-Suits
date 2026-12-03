import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useStore } from '../context/useStore';
import './ContactPage.css';

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !form.email.includes('@')) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = 'Please enter a message (at least 8 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    showToast('Your inquiry has been sent to our boutique concierge');
  };

  return (
    <div className="contact-page">
      <div className="page-banner">
        <div className="container">
          <h1>Contact Our Concierge</h1>
          <p>
            Private styling appointments, wedding group fittings, or bespoke inquiries—we are at
            your service.
          </p>
        </div>
      </div>

      <div className="container contact-container">
        <div className="contact-grid">
          <div className="contact-info-col">
            <span className="section-eyebrow">Boutique Salon</span>
            <h2>Visit or Reach Us</h2>
            <p className="contact-lead">
              Connect with our master tailors and style advisors for sizing guidance, custom fabric
              requests, or order support.
            </p>

            <div className="contact-cards">
              <div className="contact-detail-card">
                <Phone size={20} />
                <div>
                  <h4>Mobile &amp; Concierge</h4>
                  <p>+91 98204 55100</p>
                </div>
              </div>

              <div className="contact-detail-card">
                <Mail size={20} />
                <div>
                  <h4>Email</h4>
                  <p>concierge@designedsuits.com</p>
                </div>
              </div>

              <div className="contact-detail-card">
                <MapPin size={20} />
                <div>
                  <h4>Flagship Atelier</h4>
                  <p>24 Heritage Row, Luxury Fashion District, Mumbai 400050</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919820455100?text=Hello%20Designed%20Suits%20Boutique%2C%20I%20have%20a%20styling%20inquiry."
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold btn-lg whatsapp-direct-btn"
            >
              <MessageCircle size={18} />
              Message Us on WhatsApp
            </a>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success-box">
                <CheckCircle2 size={40} />
                <h3>Message Received</h3>
                <p>
                  Thank you, <strong>{form.name}</strong>. Our boutique stylist will respond within
                  24 hours.
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', phone: '', message: '' });
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3>Send a Direct Inquiry</h3>

                <div className="form-field">
                  <label htmlFor="contactName">Your Name *</label>
                  <input
                    id="contactName"
                    type="text"
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contactEmail">Email Address *</label>
                  <input
                    id="contactEmail"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contactPhone">Mobile Number (Optional)</label>
                  <input
                    id="contactPhone"
                    type="tel"
                    placeholder="+91 98204 55100"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contactMessage">Message *</label>
                  <textarea
                    id="contactMessage"
                    rows="4"
                    placeholder="Tell us about the occasion, suit style, or sizing question..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
