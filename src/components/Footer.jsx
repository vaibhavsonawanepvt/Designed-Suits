import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useStore } from '../context/useStore';
import './Footer.css';

export default function Footer() {
  const { categories } = useStore();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-main">DESIGNED SUITS</span>
            <span className="footer-logo-sub">BOUTIQUE</span>
          </Link>
          <p className="footer-desc">
            Crafting timeless bespoke and ready-to-wear luxury suits with Italian wool, artisanal
            embroidery, and uncompromising attention to silhouette.
          </p>
          <a
            href="https://wa.me/919820455100?text=Hello%20Designed%20Suits%20Boutique%2C%20I%20would%20like%20assistance%20with%20a%20suit."
            target="_blank"
            rel="noreferrer"
            className="footer-whatsapp-btn"
          >
            <MessageCircle size={16} />
            Chat with Stylist on WhatsApp
          </a>
        </div>

        <div className="footer-col">
          <h4>Boutique</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/shop">Shop All Suits</Link>
            </li>
            <li>
              <Link to="/categories">Collections</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/admin">Admin Dashboard</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            {categories.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <Link to={`/shop?category=${encodeURIComponent(cat.name)}`}>{cat.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Atelier Contact</h4>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={16} />
              <span>24 Heritage Row, Luxury Fashion District, Mumbai &amp; New York</span>
            </li>
            <li>
              <Phone size={16} />
              <span>+91 98204 55100</span>
            </li>
            <li>
              <Mail size={16} />
              <span>concierge@designedsuits.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} Designed Suits Boutique. All rights reserved.</p>
          <p className="footer-tagline">Tailored Elegance • Cream, Black &amp; Gold Atelier</p>
        </div>
      </div>
    </footer>
  );
}
