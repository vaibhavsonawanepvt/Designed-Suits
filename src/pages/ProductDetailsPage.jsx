import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import SafeImage from '../components/SafeImage';
import SizeGuideModal from '../components/SizeGuideModal';
import { useStore } from '../context/useStore';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';
import './ProductDetailsPage.css';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 24px' }}>
        <div className="empty-state">
          <h3>Suit Not Found</h3>
          <p>This piece may have been archived from our seasonal collection.</p>
          <Link to="/shop" className="btn btn-primary">
            Return to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ProductDetailsContent
      key={product.id}
      product={product}
      products={products}
      addToCart={addToCart}
      toggleWishlist={toggleWishlist}
      wishlisted={isWishlisted(product.id)}
    />
  );
}

function ProductDetailsContent({ product, products, addToCart, toggleWishlist, wishlisted }) {
  const navigate = useNavigate();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || 'Midnight Black'
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const finalPrice = getDiscountedPrice(product.price, product.discount);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    navigate('/checkout');
  };

  return (
    <div className="product-details-page">
      <div className="container">
        <div className="breadcrumb-row">
          <Link to="/shop" className="back-link">
            <ArrowLeft size={16} />
            Back to Collection
          </Link>
          <span className="breadcrumb-sep">/</span>
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
        </div>

        <div className="product-detail-grid">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="gallery-thumbs">
              {(product.images || []).map((imgUrl, index) => (
                <button
                  key={index}
                  type="button"
                  className={`thumb-btn ${selectedImageIdx === index ? 'active' : ''}`}
                  onClick={() => setSelectedImageIdx(index)}
                >
                  <SafeImage src={imgUrl} alt={`${product.name} view ${index + 1}`} />
                </button>
              ))}
            </div>

            <div className="gallery-main">
              <SafeImage
                src={product.images?.[selectedImageIdx] || product.images?.[0]}
                alt={product.name}
              />
              {product.discount > 0 && (
                <span className="detail-discount-badge">Save {product.discount}%</span>
              )}
            </div>
          </div>

          {/* Info Column */}
          <div className="product-info-col">
            <span className="detail-category">{product.category}</span>
            <h1 className="detail-title">{product.name}</h1>

            <div className="detail-rating-row">
              <div className="detail-stars">
                <Star size={16} fill="currentColor" />
                <span>{Number(product.rating || 4.8).toFixed(1)}</span>
              </div>
              <span className="detail-reviews">
                ({product.reviewsCount || 42} Verified Client Reviews)
              </span>
            </div>

            <div className="detail-price-box">
              <span className="detail-price-current">{formatCurrency(finalPrice)}</span>
              {product.discount > 0 && (
                <>
                  <span className="detail-price-original">{formatCurrency(product.price)}</span>
                  <span className="detail-save-pill">{product.discount}% OFF</span>
                </>
              )}
            </div>

            <p className="detail-description">{product.description}</p>

            {product.fabric && (
              <div className="detail-fabric">
                <strong>Fabric &amp; Craft:</strong> {product.fabric}
              </div>
            )}

            {/* Color Selection */}
            {product.colors?.length > 0 && (
              <div className="detail-option-block">
                <div className="option-label-row">
                  <span>Color:</span>
                  <strong>{selectedColor}</strong>
                </div>
                <div className="detail-color-list">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      className={`detail-color-btn ${
                        selectedColor === color.name ? 'active' : ''
                      }`}
                      onClick={() => setSelectedColor(color.name)}
                    >
                      <span
                        className="detail-color-swatch"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes?.length > 0 && (
              <div className="detail-option-block">
                <div className="option-label-row option-label-between">
                  <div>
                    <span>Select Size:</span>
                    <strong>{selectedSize}</strong>
                  </div>
                  <button
                    type="button"
                    className="size-guide-trigger"
                    onClick={() => setSizeGuideOpen(true)}
                  >
                    <Ruler size={14} />
                    Size Guide
                  </button>
                </div>
                <div className="detail-size-list">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`detail-size-btn ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="detail-option-block">
              <div className="option-label-row">
                <span>Quantity:</span>
              </div>
              <div className="qty-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="detail-actions">
              <button type="button" className="btn btn-primary btn-lg" onClick={handleAddToCart}>
                <ShoppingBag size={18} />
                Add to Cart
              </button>
              <button type="button" className="btn btn-gold btn-lg" onClick={handleBuyNow}>
                <Zap size={18} />
                Buy Now
              </button>
            </div>

            <button
              type="button"
              className={`btn btn-outline detail-wishlist-btn ${wishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
              {wishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}
            </button>

            <div className="detail-perks">
              <div className="perk-row">
                <Truck size={17} />
                <span>Complimentary express shipping &amp; garment bag included</span>
              </div>
              <div className="perk-row">
                <ShieldCheck size={17} />
                <span>Cash on Delivery &amp; WhatsApp order confirmation available</span>
              </div>
              <div className="perk-row">
                <Check size={17} />
                <span>14-day hassle-free exchange &amp; complimentary sleeve alteration</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="related-section">
            <div className="section-header">
              <span className="section-eyebrow">Complete The Wardrobe</span>
              <h2 className="section-title">You May Also Admire</h2>
            </div>
            <div className="related-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
}
