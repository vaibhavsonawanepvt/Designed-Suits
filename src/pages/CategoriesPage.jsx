import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import { useStore } from '../context/useStore';
import './CategoriesPage.css';

export default function CategoriesPage() {
  const { categories, products } = useStore();

  return (
    <div className="categories-page">
      <div className="page-banner">
        <div className="container">
          <h1>Suit Collections</h1>
          <p>
            Six signature ateliers—each tailored to celebrate craftsmanship, heritage, and modern
            luxury.
          </p>
        </div>
      </div>

      <section className="categories-section">
        <div className="container categories-grid">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.name).length;

            return (
              <article key={cat.id} className="category-showcase-card">
                <div className="category-showcase-media">
                  <SafeImage src={cat.image} alt={cat.name} />
                  <span className="category-count-badge">
                    {count} {count === 1 ? 'Design' : 'Designs'}
                  </span>
                </div>
                <div className="category-showcase-body">
                  <h2>{cat.name}</h2>
                  <p>{cat.description}</p>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="btn btn-primary btn-sm"
                  >
                    Explore Collection
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
