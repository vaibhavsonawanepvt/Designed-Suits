import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { useStore } from '../context/useStore';
import {
  buildWhatsAppOrderUrl,
  formatCurrency,
  getDiscountedPrice,
} from '../utils/formatters';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const { cart, placeOrder, appliedCoupon } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod] = useState('Cash on Delivery');
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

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

  const validate = () => {
    const nextErrors = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    const cleanPhone = mobile.replace(/[^0-9+]/g, '');
    if (cleanPhone.length < 8) {
      nextErrors.mobile = 'Please enter a valid mobile number (at least 8 digits).';
    }
    if (!address.trim() || address.trim().length < 10) {
      nextErrors.address = 'Please enter your complete delivery address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || cart.length === 0) return;

    const orderItems = cart.map((item) => ({
      productId: item.productId,
      name: item.name,
      size: item.size,
      color: item.color,
      quantity: item.quantity,
      unitPrice: getDiscountedPrice(item.price, item.discount),
    }));

    const created = placeOrder({
      customerName: customerName.trim(),
      mobile: mobile.trim(),
      address: address.trim(),
      notes: notes.trim(),
      paymentMethod,
      items: orderItems,
      subtotal,
      total,
    });

    setConfirmedOrder(created);
  };

  if (confirmedOrder) {
    const whatsappUrl = buildWhatsAppOrderUrl(confirmedOrder);
    return (
      <div className="checkout-page">
        <div className="container checkout-confirm-wrap">
          <div className="order-confirmed-card animate-fade-in">
            <div className="confirm-icon-circle">
              <CheckCircle2 size={36} />
            </div>
            <span className="confirm-eyebrow">Order Confirmed</span>
            <h1>Thank You, {confirmedOrder.customerName}</h1>
            <p className="confirm-sub">
              Your bespoke order <strong>{confirmedOrder.id}</strong> has been received with{' '}
              <strong>{confirmedOrder.paymentMethod}</strong>.
            </p>

            <div className="confirm-details-box">
              <div>
                <span>Order Total</span>
                <strong>{formatCurrency(confirmedOrder.total)}</strong>
              </div>
              <div>
                <span>Mobile</span>
                <strong>{confirmedOrder.mobile}</strong>
              </div>
              <div>
                <span>Delivery Address</span>
                <strong>{confirmedOrder.address}</strong>
              </div>
            </div>

            <div className="confirm-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold btn-lg whatsapp-confirm-btn"
              >
                <MessageCircle size={18} />
                Confirm Order on WhatsApp
              </a>
              <Link to="/shop" className="btn btn-outline btn-lg">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="page-banner">
        <div className="container">
          <h1>Boutique Checkout</h1>
          <p>Complete your delivery details for Cash on Delivery &amp; WhatsApp confirmation.</p>
        </div>
      </div>

      <div className="container checkout-container">
        {cart.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <ShoppingBag size={28} />
            </div>
            <h3>Your Bag is Empty</h3>
            <p>Add a tailored suit to your shopping bag before checking out.</p>
            <Link to="/shop" className="btn btn-primary">
              Browse Suits
            </Link>
          </div>
        ) : (
          <div className="checkout-grid">
            <form className="checkout-form-card" onSubmit={handleSubmit} noValidate>
              <h2>Delivery Information</h2>

              <div className="form-field">
                <label htmlFor="customerName">Full Name *</label>
                <input
                  id="customerName"
                  type="text"
                  placeholder="e.g., Aarav Mehta"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
                {errors.customerName && <span className="field-error">{errors.customerName}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="mobile">Mobile Number (WhatsApp) *</label>
                <input
                  id="mobile"
                  type="tel"
                  placeholder="e.g., +91 98204 55123"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
                {errors.mobile && <span className="field-error">{errors.mobile}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="address">Complete Delivery Address *</label>
                <textarea
                  id="address"
                  rows="3"
                  placeholder="House/Apartment No., Street, Landmark, City, Postal Code"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                {errors.address && <span className="field-error">{errors.address}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="notes">Tailoring or Delivery Notes (Optional)</label>
                <input
                  id="notes"
                  type="text"
                  placeholder="e.g., Evening delivery preferred, sleeve note"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="payment-box">
                <h3>Payment Method</h3>
                <label className="cod-option">
                  <input type="radio" name="payment" checked readOnly />
                  <div className="cod-info">
                    <strong>Cash on Delivery (COD)</strong>
                    <span>Pay in cash or UPI upon delivery of your garment bag.</span>
                  </div>
                  <Truck size={20} />
                </label>
              </div>

              <button type="submit" className="btn btn-primary btn-lg checkout-submit-btn">
                <ShieldCheck size={18} />
                Place Order ({formatCurrency(total)})
              </button>
            </form>

            <aside className="checkout-summary-card">
              <h3>Order Summary</h3>

              <div className="checkout-items-list">
                {cart.map((item) => {
                  const unitPrice = getDiscountedPrice(item.price, item.discount);
                  return (
                    <div key={item.cartItemId} className="checkout-item-row">
                      <div>
                        <p className="checkout-item-name">{item.name}</p>
                        <span className="checkout-item-meta">
                          Size {item.size} • {item.color} • Qty {item.quantity}
                        </span>
                      </div>
                      <strong>{formatCurrency(unitPrice * item.quantity)}</strong>
                    </div>
                  );
                })}
              </div>

              <div className="checkout-totals">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="summary-row" style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                    <span>Promo ({appliedCoupon.code})</span>
                    <span>-{formatCurrency(couponDiscount)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Complimentary' : formatCurrency(shipping)}</span>
                </div>
                <div className="summary-divider" />
                <div className="summary-row summary-total">
                  <span>Total Payable</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="whatsapp-note-box">
                <MessageCircle size={18} />
                <p>
                  After placing your order, you can send an instant{' '}
                  <strong>WhatsApp Order Confirmation</strong> directly to our boutique stylist.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
