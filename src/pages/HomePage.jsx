import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Check, Percent, Shield, Sparkles, Truck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import SafeImage from '../components/SafeImage';
import { useStore } from '../context/useStore';
import './HomePage.css';

export default function HomePage() {
  const { products, categories } = useStore();
  const [activeTab, setActiveTab] = useState('trending');

  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const trendingSuits = products.filter((p) => p.isTrending).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const offerSuits = products.filter((p) => (p.discount || 0) >= 15).slice(0, 4);

  const displayedTabProducts = activeTab === 'trending' ? trendingSuits : bestSellers;

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content animate-fade-in">
            <span className="hero-eyebrow">
              <Sparkles size={14} />
              Autumn / Winter Atelier Collection
            </span>
            <h1 className="hero-title">Discover Your Perfect Style</h1>
            <p className="hero-subtitle">
              Bespoke-inspired tailoring crafted from Super 150s Italian wool, luminous silk blends,
              and hand-finished gold accents. Designed for moments that command the room.
            </p>
            <div className="hero-cta-group">
              <Link to="/shop" className="btn btn-gold btn-lg">
                Shop Now
                <ArrowRight size={18} />
              </Link>
              <Link to="/categories" className="btn btn-outline-light btn-lg">
                Explore Collections
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <strong>14+</strong>
                <span>Signature Suits</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Italian &amp; Silk Fabrics</span>
              </div>
              <div>
                <strong>4.9★</strong>
                <span>Client Rating</span>
              </div>
            </div>
          </div>

          <div className="hero-visuals">
            <div className="hero-img-primary">
              <SafeImage
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85"
                alt="Luxury black tailored suit"
              />
            </div>
            <div className="hero-img-secondary">
              <SafeImage
                src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=700&q=85"
                alt="Bespoke wedding tuxedo"
              />
              <div className="hero-floating-card">
                <span className="floating-tag">Atelier Edition</span>
                <p>Save up to 20% on Wedding &amp; Designer Suits</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Guarantees */}
      <section className="guarantees-strip">
        <div className="container guarantees-grid">
          <div className="guarantee-item">
            <Award size={22} />
            <div>
              <h4>Master Tailoring</h4>
              <p>Precision silhouettes &amp; hand-basted structure</p>
            </div>
          </div>
          <div className="guarantee-item">
            <Truck size={22} />
            <div>
              <h4>Complimentary Delivery</h4>
              <p>Express insured shipping on all boutique orders</p>
            </div>
          </div>
          <div className="guarantee-item">
            <Shield size={22} />
            <div>
              <h4>Cash on Delivery</h4>
              <p>Seamless COD &amp; instant WhatsApp confirmation</p>
            </div>
          </div>
          <div className="guarantee-item">
            <Check size={22} />
            <div>
              <h4>Finest Fabrics</h4>
              <p>Merino wool, velvet &amp; handloom silk blends</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Categories */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Curated Wardrobes</span>
            <h2 className="section-title">Signature Suit Categories</h2>
            <p className="section-subtitle">
              From sharp executive tailoring to regal wedding ensembles, explore six distinct
              collections crafted for every occasion.
            </p>
          </div>

          <div className="home-categories-grid">
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="home-cat-card"
              >
                <SafeImage src={cat.image} alt={cat.name} className="home-cat-img" />
                <div className="home-cat-overlay">
                  <h3>{cat.name}</h3>
                  <span className="home-cat-link">
                    Explore <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="home-section home-section-white">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Just Landed</span>
              <h2 className="section-title">New Arrivals</h2>
            </div>
            <Link to="/shop?sort=latest" className="btn btn-outline btn-sm">
              View All New
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="products-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="promo-banner-section">
        <div className="container promo-banner-box">
          <div className="promo-banner-text">
            <span className="promo-pill">
              <Percent size={14} />
              Limited Time Boutique Offer
            </span>
            <h2>Up to 20% Off Wedding &amp; Gala Suits</h2>
            <p>
              Elevate your celebration wardrobe with our hand-selected ceremonial tuxedos, velvet
              party jackets, and royal bandhgalas.
            </p>
            <Link to="/shop" className="btn btn-gold">
              Claim Seasonal Offer
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="promo-banner-highlight">
            <div className="promo-discount-circle">
              <span>UP TO</span>
              <strong>20%</strong>
              <span>OFF</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trending & Best Sellers */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Client Favorites</span>
            <h2 className="section-title">Trending &amp; Best Sellers</h2>
            <div className="collection-tabs">
              <button
                type="button"
                className={`tab-btn ${activeTab === 'trending' ? 'active' : ''}`}
                onClick={() => setActiveTab('trending')}
              >
                Trending Collections
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === 'bestsellers' ? 'active' : ''}`}
                onClick={() => setActiveTab('bestsellers')}
              >
                Best Sellers
              </button>
            </div>
          </div>

          <div className="products-grid">
            {displayedTabProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Discounted Picks */}
      {offerSuits.length > 0 && (
        <section className="home-section home-section-white">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow">Exclusive Privileges</span>
                <h2 className="section-title">Special Offers &amp; Discounts</h2>
              </div>
              <Link to="/shop" className="btn btn-outline btn-sm">
                Shop All Offers
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className="products-grid">
              {offerSuits.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
