import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/useStore';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';
import SafeImage from './SafeImage';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const finalPrice = getDiscountedPrice(product.price, product.discount);
  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes?.[0], product.colors?.[0]?.name, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-media">
        <SafeImage src={product.images?.[0]} alt={product.name} className="product-card-img" />

        <div className="product-card-badges">
          {product.discount > 0 && (
            <span className="badge badge-discount">-{product.discount}%</span>
          )}
          {product.isNewArrival && <span className="badge badge-new">New</span>}
        </div>

        <button
          type="button"
          className={`wishlist-float-btn ${wishlisted ? 'active' : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        <div className="product-card-overlay">
          <button type="button" className="overlay-action" onClick={handleQuickView}>
            <Eye size={16} />
            Quick View
          </button>
        </div>
      </Link>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="product-category">{product.category}</span>
          <span className="product-rating">
            <Star size={13} fill="currentColor" />
            {Number(product.rating || 4.8).toFixed(1)}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-title-link">
          <h3 className="product-title">{product.name}</h3>
        </Link>

        <div className="product-colors">
          {product.colors?.slice(0, 4).map((color) => (
            <span
              key={color.name}
              className="color-dot"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>

        <div className="product-card-footer">
          <div className="product-price-group">
            <span className="price-current">{formatCurrency(finalPrice)}</span>
            {product.discount > 0 && (
              <span className="price-original">{formatCurrency(product.price)}</span>
            )}
          </div>

          <button
            type="button"
            className="add-bag-btn"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to bag`}
          >
            <ShoppingBag size={15} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
