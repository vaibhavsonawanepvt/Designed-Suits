import { useEffect, useState } from 'react';
import { INITIAL_CATEGORIES, INITIAL_ORDERS, INITIAL_PRODUCTS } from '../data/initialData';
import { StoreContext } from './useStore';

const STORAGE_KEYS = {
  PRODUCTS: 'dsb_products_v2_inr',
  CATEGORIES: 'dsb_categories_v2_inr',
  CART: 'dsb_cart_v2_inr',
  ORDERS: 'dsb_orders_v2_inr',
  WISHLIST: 'dsb_wishlist_v2_inr',
};

const VALID_COUPONS = {
  ATELIER15: 15,
  WELCOME10: 10,
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => readStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS));
  const [categories, setCategories] = useState(() => readStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES));
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.WISHLIST, []));
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Cart Actions
  const addToCart = (product, size, color, quantity = 1) => {
    const selectedSize = size || product.sizes?.[0] || 'M';
    const selectedColor = color || product.colors?.[0]?.name || 'Midnight Black';
    const cartItemId = `${product.id}__${selectedSize}__${selectedColor}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          productId: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          discount: product.discount || 0,
          image: product.images?.[0] || '',
          size: selectedSize,
          color: selectedColor,
          quantity,
        },
      ];
    });
    showToast(`Added "${product.name}" to your shopping bag`);
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    showToast('Item removed from bag', 'info');
  };

  const updateCartQuantity = (cartItemId, quantity) => {
    if (quantity < 1) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Order Actions
  const placeOrder = (orderDetails) => {
    const newOrder = {
      id: `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      ...orderDetails,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setAppliedCoupon(null);
    showToast('Order placed successfully!');
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
    showToast(`Order ${orderId} updated to ${status}`);
  };

  // Admin Product Actions
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: `suit-${Date.now()}`,
      rating: Number(productData.rating) || 4.8,
      reviewsCount: Number(productData.reviewsCount) || 12,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Added "${newProduct.name}" to catalog`);
    return newProduct;
  };

  const updateProduct = (id, updatedData) => {
    setProducts((prev) =>
      prev.map((product) => (product.id === id ? { ...product, ...updatedData } : product))
    );
    showToast('Product updated successfully');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
    showToast('Product deleted from catalog', 'info');
  };

  // Admin Category Actions
  const addCategory = (categoryData) => {
    const slug = categoryData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const newCat = {
      id: slug || `cat-${Date.now()}`,
      slug: slug || `cat-${Date.now()}`,
      name: categoryData.name,
      description: categoryData.description || 'Curated luxury tailoring.',
      image:
        categoryData.image ||
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    };
    setCategories((prev) => [...prev, newCat]);
    showToast(`Category "${newCat.name}" added`);
  };

  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
    showToast('Category removed', 'info');
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((id) => id === product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from saved suits`, 'info');
        return prev.filter((id) => id !== product.id);
      }
      showToast(`Saved "${product.name}" to your wishlist`);
      return [...prev, product.id];
    });
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  const applyCoupon = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { ok: false, message: 'Please enter a promo code.' };
    }
    const percent = VALID_COUPONS[code];
    if (!percent) {
      return { ok: false, message: 'Invalid code. Try ATELIER15 or WELCOME10.' };
    }
    setAppliedCoupon({ code, discountPercent: percent });
    showToast(`Promo code ${code} applied (${percent}% OFF)`);
    return { ok: true };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Promo code removed', 'info');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        cart,
        cartCount,
        orders,
        wishlist,
        wishlistProducts,
        wishlistOpen,
        setWishlistOpen,
        toggleWishlist,
        isWishlisted,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        quickViewProduct,
        setQuickViewProduct,
        toast,
        setToast,
        showToast,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        placeOrder,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        deleteCategory,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
