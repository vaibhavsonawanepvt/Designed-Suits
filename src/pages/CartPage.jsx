import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import { useStore } from '../context/useStore';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';
import './CartPage.css';

export default function CartPage() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const subtotal = cart.reduce((sum, item) => {
    const unit = getDiscountedPrice(item.price, item.discount);
    return sum + unit * item.quantity;
  }, 0);

  const couponDiscount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.discountPercent) / 100)
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - couponDiscount);
  const shipping = discountedSubtotal >= 5000 || subtotal === 0 ? 0 : 199;
  const total = discountedSubtotal + shipping;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (!res.ok) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponInput('');
    }
  };

  return (
    <div className="cart-page">
      <div className="page-banner">
        <div className="container">
          <h1>Shopping Bag</h1>
          <p>Review your curated suits before proceeding to bespoke delivery.</p>
        </div>
      </div>

      <div className="container cart-container">
        {cart.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <ShoppingBag size={28} />
            </div>
            <h3>Your Shopping Bag is Empty</h3>
            <p>
              Discover our Italian wool suits, wedding tuxedos, and signature designer pieces.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Explore Suits
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-col">
              <div className="cart-header-row">
                <h2>Selected Pieces ({cart.reduce((s, i) => s + i.quantity, 0)})</h2>
                <button type="button" className="clear-bag-btn" onClick={clearCart}>
                  Clear Bag
                </button>
              </div>

              <div className="cart-items-list">
                {cart.map((item) => {
                  const unitPrice = getDiscountedPrice(item.price, item.discount);
                  return (
                    <article key={item.cartItemId} className="cart-item-card">
                      <Link to={`/product/${item.productId}`} className="cart-item-img">
                        <SafeImage src={item.image} alt={item.name} />
                      </Link>

                      <div className="cart-item-info">
                        <span className="cart-item-cat">{item.category}</span>
                        <Link to={`/product/${item.productId}`}>
                          <h3>{item.name}</h3>
                        </Link>
                        <div className="cart-item-attrs">
                          <span>Size: <strong>{item.size}</strong></span>
                          <span>Color: <strong>{item.color}</strong></span>
                        </div>
                        <div className="cart-item-price">
                          <strong>{formatCurrency(unitPrice)}</strong>
                          {item.discount > 0 && (
                            <span className="cart-orig-price">{formatCurrency(item.price)}</span>
                          )}
                        </div>
                      </div>

                      <div className="cart-item-actions">
                        <div className="cart-qty-box">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartItemId, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartItemId, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="cart-line-total">
                          {formatCurrency(unitPrice * item.quantity)}
                        </div>

                        <button
                          type="button"
                          className="remove-item-btn"
                          onClick={() => removeFromCart(item.cartItemId)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <aside className="cart-summary-card">
              <h3>Order Summary</h3>

              {appliedCoupon ? (
                <div className="applied-coupon-pill">
                  <span>
                    <Tag size={14} /> Code <strong>{appliedCoupon.code}</strong> ({appliedCoupon.discountPercent}% OFF)
                  </span>
                  <button type="button" onClick={removeCoupon} aria-label="Remove coupon">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <form className="coupon-form" onSubmit={handleApplyCoupon}>
                  <input
                    type="text"
                    placeholder="Promo code (e.g. ATELIER15)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-outline btn-sm">
                    Apply
                  </button>
                </form>
              )}
              {couponError && <p className="coupon-error">{couponError}</p>}

              <div className="summary-rows">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="summary-row coupon-discount-row">
                    <span>Promo Discount ({appliedCoupon.code})</span>
                    <span>-{formatCurrency(couponDiscount)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Express Insured Shipping</span>
                  <span>{shipping === 0 ? 'Complimentary' : formatCurrency(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="shipping-note">
                    Add {formatCurrency(5000 - discountedSubtotal)} more for complimentary delivery.
                  </p>
                )}
                <div className="summary-divider" />
                <div className="summary-row summary-total">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              <Link to="/checkout" className="btn btn-gold btn-lg cart-checkout-btn">
                Proceed to Checkout
                <ArrowRight size={18} />
              </Link>
              <Link to="/shop" className="continue-shopping-link">
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
