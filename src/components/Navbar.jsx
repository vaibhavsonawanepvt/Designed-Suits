import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShieldCheck, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/useStore';
import './Navbar.css';

export default function Navbar() {
  const { cartCount, wishlist, setWishlistOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <div className="container announcement-inner">
          <Sparkles size={14} className="announcement-icon" />
          <span>
            Free Pan-India Delivery Above ₹5,000 • Use Code: <strong>ATELIER15</strong> for Extra 15% OFF
          </span>
        </div>
      </div>

      <nav className="navbar" aria-label="Main Navigation">
        <div className="container navbar-inner">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="brand-logo" onClick={closeMenu}>
            <span className="brand-main">DESIGNED SUITS</span>
            <span className="brand-sub">BOUTIQUE</span>
          </Link>

          <ul className="nav-links">
            <li>
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/shop" className={({ isActive }) => (isActive ? 'active' : '')}>
                Shop
              </NavLink>
            </li>
            <li>
              <NavLink to="/categories" className={({ isActive }) => (isActive ? 'active' : '')}>
                Categories
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin" className={({ isActive }) => `nav-admin ${isActive ? 'active' : ''}`}>
                <ShieldCheck size={15} />
                Admin
              </NavLink>
            </li>
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search suits"
            >
              <Search size={20} />
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setWishlistOpen(true)}
              aria-label="Saved suits wishlist"
            >
              <Heart size={20} />
              {wishlist.length > 0 && <span className="cart-badge">{wishlist.length}</span>}
            </button>

            <Link to="/cart" className="icon-btn cart-btn" aria-label="Shopping bag">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className="nav-search-drawer">
            <div className="container">
              <form className="nav-search-form" onSubmit={handleSearchSubmit}>
                <Search size={18} className="search-drawer-icon" />
                <input
                  type="text"
                  placeholder="Search tailored suits, tuxedos, bandhgalas, or colors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Search
                </button>
                <button
                  type="button"
                  className="search-close-btn"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <X size={18} />
                </button>
              </form>
            </div>
          </div>
        )}

        {mobileOpen && (
          <div className="mobile-drawer">
            <ul className="mobile-nav-links">
              <li>
                <NavLink to="/" end onClick={closeMenu}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/shop" onClick={closeMenu}>
                  Shop All Suits
                </NavLink>
              </li>
              <li>
                <NavLink to="/categories" onClick={closeMenu}>
                  Categories
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" onClick={closeMenu}>
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" onClick={closeMenu}>
                  Contact Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/cart" onClick={closeMenu}>
                  Shopping Bag ({cartCount})
                </NavLink>
              </li>
              <li>
                <NavLink to="/admin" onClick={closeMenu}>
                  Admin Dashboard
                </NavLink>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
