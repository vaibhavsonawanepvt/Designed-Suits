import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/useStore';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';
import SafeImage from './SafeImage';
import './WishlistDrawer.css';

export default function WishlistDrawer() {
  const { wishlistOpen, setWishlistOpen, wishlistProducts, toggleWishlist, addToCart } =
    useStore();

  if (!wishlistOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      onClick={() => setWishlistOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <aside className="wishlist-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title">
            <Heart size={18} />
            <h3>Saved Suits ({wishlistProducts.length})</h3>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {wishlistProducts.length === 0 ? (
            <div className="drawer-empty">
              <Heart size={32} />
              <h4>No Saved Suits Yet</h4>
              <p>Tap the heart icon on any suit to curate your personal atelier shortlist.</p>
              <Link
                to="/shop"
                className="btn btn-primary btn-sm"
                onClick={() => setWishlistOpen(false)}
              >
                Explore Suits
              </Link>
            </div>
          ) : (
            <div className="drawer-list">
              {wishlistProducts.map((item) => {
                const price = getDiscountedPrice(item.price, item.discount);
                return (
                  <div key={item.id} className="drawer-item">
                    <Link
                      to={`/product/${item.id}`}
                      className="drawer-item-img"
                      onClick={() => setWishlistOpen(false)}
                    >
                      <SafeImage src={item.images?.[0]} alt={item.name} />
                    </Link>

                    <div className="drawer-item-info">
                      <span className="drawer-item-cat">{item.category}</span>
                      <Link
                        to={`/product/${item.id}`}
                        onClick={() => setWishlistOpen(false)}
                      >
                        <h4>{item.name}</h4>
                      </Link>
                      <strong>{formatCurrency(price)}</strong>

                      <div className="drawer-item-actions">
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            addToCart(item, item.sizes?.[0], item.colors?.[0]?.name, 1);
                            setWishlistOpen(false);
                          }}
                        >
                          <ShoppingBag size={13} />
                          Move to Bag
                        </button>
                        <button
                          type="button"
                          className="drawer-remove-btn"
                          onClick={() => toggleWishlist(item)}
                          aria-label={`Remove ${item.name} from wishlist`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
