import { Link } from 'react-router-dom';
import { Award, CheckCircle, Scissors, Sparkles } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import './AboutPage.css';

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="page-banner">
        <div className="container">
          <h1>Our Atelier Story</h1>
          <p>
            Where timeless Italian tailoring meets artisanal heritage for the modern connoisseur.
          </p>
        </div>
      </div>

      <section className="about-intro-section">
        <div className="container about-intro-grid">
          <div className="about-intro-img">
            <SafeImage
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85"
              alt="Designed Suits Boutique Master Tailoring"
            />
          </div>

          <div className="about-intro-content">
            <span className="section-eyebrow">
              <Sparkles size={14} />
              Founded on Craftsmanship
            </span>
            <h2>Designed Suits Boutique</h2>
            <p>
              Born from a passion for architectural silhouettes and tactile luxury, Designed Suits
              Boutique creates bespoke-inspired suits for men and women who value quiet confidence
              and unmistakable presence.
            </p>
            <p>
              Every garment in our atelier—from Super 150s Italian wool executive suits to
              hand-embroidered traditional bandhgalas and silk-lapel wedding tuxedos—undergoes 42
              precision tailoring checks before reaching your wardrobe.
            </p>
            <div className="about-cta-row">
              <Link to="/shop" className="btn btn-primary">
                Explore Our Suits
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Book a Styling Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="about-pillars-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Our Standards</span>
            <h2 className="section-title">Collection &amp; Quality Promise</h2>
          </div>

          <div className="pillars-grid">
            <article className="pillar-card">
              <div className="pillar-icon">
                <Scissors size={24} />
              </div>
              <h3>Precision Tailoring</h3>
              <p>
                Half-canvas and full-canvas chest construction ensures natural drape, sharp lapel
                roll, and lasting structure wear after wear.
              </p>
            </article>

            <article className="pillar-card">
              <div className="pillar-icon">
                <Award size={24} />
              </div>
              <h3>Noble Fabrics</h3>
              <p>
                We source Super 120s–150s merino wool, Italian cotton velvet, mulberry silk, and
                handloom jacquards from heritage mills.
              </p>
            </article>

            <article className="pillar-card">
              <div className="pillar-icon">
                <CheckCircle size={24} />
              </div>
              <h3>Signature Details</h3>
              <p>
                Natural horn buttons, breathable cupro linings, pick-stitched edges, and custom
                gold-trimmed finishes define every piece.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
