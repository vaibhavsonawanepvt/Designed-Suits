import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../context/useStore';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';
import SafeImage from './SafeImage';
import './Modal.css';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();

  if (!quickViewProduct) return null;

  return (
    <QuickViewInner
      key={quickViewProduct.id}
      product={quickViewProduct}
      onClose={() => setQuickViewProduct(null)}
      addToCart={addToCart}
    />
  );
}

function QuickViewInner({ product, onClose, addToCart }) {
  const [size, setSize] = useState(product.sizes?.[0] || 'M');
  const [color, setColor] = useState(product.colors?.[0]?.name || 'Midnight Black');
  const finalPrice = getDiscountedPrice(product.price, product.discount);

  const handleAdd = () => {
    addToCart(product, size, color, 1);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close quick view"
        >
          <X size={18} />
        </button>

        <div className="quickview-grid">
          <div className="quickview-img">
            <SafeImage src={product.images?.[0]} alt={product.name} />
          </div>

          <div className="quickview-info">
            <span className="quickview-cat">{product.category}</span>
            <h2>{product.name}</h2>

            <div className="detail-rating-row">
              <div className="detail-stars">
                <Star size={15} fill="currentColor" />
                <span>{Number(product.rating || 4.8).toFixed(1)}</span>
              </div>
              <span className="detail-reviews">({product.reviewsCount || 40} reviews)</span>
            </div>

            <div className="quickview-price-row">
              <span className="quickview-price">{formatCurrency(finalPrice)}</span>
              {product.discount > 0 && (
                <span className="quickview-orig">{formatCurrency(product.price)}</span>
              )}
            </div>

            <p className="quickview-desc">{product.description}</p>

            {product.colors?.length > 0 && (
              <div className="detail-option-block">
                <div className="option-label-row">
                  <span>Color:</span>
                  <strong>{color}</strong>
                </div>
                <div className="detail-color-list">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`detail-color-btn ${color === c.name ? 'active' : ''}`}
                      onClick={() => setColor(c.name)}
                    >
                      <span className="detail-color-swatch" style={{ backgroundColor: c.hex }} />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className="detail-option-block">
                <div className="option-label-row">
                  <span>Size:</span>
                  <strong>{size}</strong>
                </div>
                <div className="detail-size-list">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`detail-size-btn ${size === s ? 'active' : ''}`}
                      onClick={() => setSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="quickview-actions">
              <button type="button" className="btn btn-primary" onClick={handleAdd}>
                <ShoppingBag size={16} />
                Add to Bag
              </button>
              <Link
                to={`/product/${product.id}`}
                className="btn btn-outline"
                onClick={onClose}
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
