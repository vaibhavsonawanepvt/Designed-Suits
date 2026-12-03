import { useState } from 'react';
import {
  ClipboardList,
  Edit3,
  FolderPlus,
  Package,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import SafeImage from '../components/SafeImage';
import { useStore } from '../context/useStore';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';
import './AdminPage.css';

const EMPTY_PRODUCT_FORM = {
  name: '',
  category: "Men's Suits",
  price: '',
  discount: '0',
  fabric: '',
  description: '',
  imageUrl: '',
  sizes: 'S, M, L, XL',
  colorName: 'Midnight Black',
  colorHex: '#141414',
  isNewArrival: true,
};

export default function AdminPage() {
  const {
    products,
    categories,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
    updateOrderStatus,
  } = useStore();

  const [activeTab, setActiveTab] = useState('products');
  const [editingId, setEditingId] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [formError, setFormError] = useState('');

  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catImage, setCatImage] = useState('');
  const [catError, setCatError] = useState('');

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

  const openAddProduct = () => {
    setEditingId(null);
    setProductForm({
      ...EMPTY_PRODUCT_FORM,
      category: categories[0]?.name || "Men's Suits",
    });
    setFormError('');
    setShowProductForm(true);
  };

  const openEditProduct = (product) => {
    setEditingId(product.id);
    setProductForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      discount: String(product.discount || 0),
      fabric: product.fabric || '',
      description: product.description || '',
      imageUrl: product.images?.[0] || '',
      sizes: (product.sizes || ['S', 'M', 'L', 'XL']).join(', '),
      colorName: product.colors?.[0]?.name || 'Midnight Black',
      colorHex: product.colors?.[0]?.hex || '#141414',
      isNewArrival: Boolean(product.isNewArrival),
    });
    setFormError('');
    setShowProductForm(true);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    const numericPrice = Number(productForm.price);
    const numericDiscount = Number(productForm.discount) || 0;

    if (!productForm.name.trim()) {
      setFormError('Product name is required.');
      return;
    }
    if (!numericPrice || numericPrice <= 0) {
      setFormError('Please enter a valid positive price.');
      return;
    }
    if (numericDiscount < 0 || numericDiscount > 90) {
      setFormError('Discount must be between 0% and 90%.');
      return;
    }

    const parsedSizes = productForm.sizes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const fallbackImg =
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80';
    const mainImg = productForm.imageUrl.trim() || fallbackImg;

    const payload = {
      name: productForm.name.trim(),
      category: productForm.category,
      price: numericPrice,
      discount: numericDiscount,
      fabric: productForm.fabric.trim() || '100% Super 130s Italian Merino Wool',
      description:
        productForm.description.trim() ||
        'Bespoke-inspired luxury suit tailored for sharp silhouette and timeless elegance.',
      images: [mainImg, fallbackImg],
      sizes: parsedSizes.length > 0 ? parsedSizes : ['S', 'M', 'L', 'XL'],
      colors: [{ name: productForm.colorName.trim() || 'Midnight Black', hex: productForm.colorHex }],
      isNewArrival: productForm.isNewArrival,
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }

    setShowProductForm(false);
    setEditingId(null);
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!catName.trim()) {
      setCatError('Category name is required.');
      return;
    }
    if (categories.some((c) => c.name.toLowerCase() === catName.trim().toLowerCase())) {
      setCatError('This category already exists.');
      return;
    }
    addCategory({
      name: catName.trim(),
      description: catDesc.trim(),
      image: catImage.trim(),
    });
    setCatName('');
    setCatDesc('');
    setCatImage('');
    setCatError('');
  };

  return (
    <div className="admin-page">
      <div className="page-banner">
        <div className="container">
          <h1>Boutique Admin Dashboard</h1>
          <p>Manage suit inventory, pricing, discounts, categories, and client orders.</p>
        </div>
      </div>

      <div className="container admin-container">
        {/* KPI Row */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <span>Total Suits</span>
            <strong>{products.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Categories</span>
            <strong>{categories.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Customer Orders</span>
            <strong>{orders.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Total Order Value</span>
            <strong>{formatCurrency(totalRevenue)}</strong>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-tabs-bar">
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <Package size={16} />
            Products ({products.length})
          </button>
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            <FolderPlus size={16} />
            Categories ({categories.length})
          </button>
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <ClipboardList size={16} />
            Orders ({orders.length})
          </button>
        </div>

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <section className="admin-panel">
            <div className="admin-panel-header">
              <h2>Product Inventory &amp; Pricing</h2>
              <button type="button" className="btn btn-gold btn-sm" onClick={openAddProduct}>
                <Plus size={16} />
                Add New Suit
              </button>
            </div>

            {showProductForm && (
              <form className="admin-form-card" onSubmit={handleProductSubmit}>
                <div className="admin-form-top">
                  <h3>{editingId ? 'Edit Suit Details' : 'Add New Suit'}</h3>
                  <button
                    type="button"
                    onClick={() => setShowProductForm(false)}
                    aria-label="Close form"
                  >
                    <X size={20} />
                  </button>
                </div>

                {formError && <p className="admin-form-error">{formError}</p>}

                <div className="admin-form-grid">
                  <div className="form-field">
                    <label>Suit Name *</label>
                    <input
                      type="text"
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      placeholder="e.g., Sovereign Velvet Tuxedo"
                    />
                  </div>

                  <div className="form-field">
                    <label>Category *</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Price (INR ₹) *</label>
                    <input
                      type="number"
                      min="1"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      placeholder="16999"
                    />
                  </div>

                  <div className="form-field">
                    <label>Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="90"
                      value={productForm.discount}
                      onChange={(e) => setProductForm({ ...productForm, discount: e.target.value })}
                      placeholder="15"
                    />
                  </div>

                  <div className="form-field">
                    <label>Sizes (comma separated)</label>
                    <input
                      type="text"
                      value={productForm.sizes}
                      onChange={(e) => setProductForm({ ...productForm, sizes: e.target.value })}
                      placeholder="S, M, L, XL"
                    />
                  </div>

                  <div className="form-field">
                    <label>Primary Color Name</label>
                    <input
                      type="text"
                      value={productForm.colorName}
                      onChange={(e) =>
                        setProductForm({ ...productForm, colorName: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-field admin-full-col">
                    <label>Image URL</label>
                    <input
                      type="url"
                      value={productForm.imageUrl}
                      onChange={(e) =>
                        setProductForm({ ...productForm, imageUrl: e.target.value })
                      }
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>

                  <div className="form-field admin-full-col">
                    <label>Description</label>
                    <textarea
                      rows="2"
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm({ ...productForm, description: e.target.value })
                      }
                      placeholder="Describe fabric, cut, and tailoring details..."
                    />
                  </div>
                </div>

                <div className="admin-form-actions">
                  <button type="submit" className="btn btn-primary btn-sm">
                    {editingId ? 'Save Changes' : 'Create Product'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setShowProductForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Suit</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Discount</th>
                    <th>Final Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="table-product-cell">
                          <SafeImage src={p.images?.[0]} alt={p.name} className="table-thumb" />
                          <span>{p.name}</span>
                        </div>
                      </td>
                      <td>{p.category}</td>
                      <td>{formatCurrency(p.price)}</td>
                      <td>
                        <span className="discount-tag">{p.discount || 0}%</span>
                      </td>
                      <td>
                        <strong>{formatCurrency(getDiscountedPrice(p.price, p.discount))}</strong>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="action-icon-btn"
                            onClick={() => openEditProduct(p)}
                            title="Edit product"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            type="button"
                            className="action-icon-btn danger"
                            onClick={() => deleteProduct(p.id)}
                            title="Delete product"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <section className="admin-panel">
            <div className="admin-panel-header">
              <h2>Manage Categories</h2>
            </div>

            <form className="admin-cat-form" onSubmit={handleAddCategory}>
              <input
                type="text"
                placeholder="New category name (e.g., Linen Summer Suits)"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Short description"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
              />
              <input
                type="url"
                placeholder="Image URL (optional)"
                value={catImage}
                onChange={(e) => setCatImage(e.target.value)}
              />
              <button type="submit" className="btn btn-gold btn-sm">
                <Plus size={16} />
                Add Category
              </button>
            </form>
            {catError && <p className="admin-form-error">{catError}</p>}

            <div className="admin-cat-grid">
              {categories.map((cat) => (
                <div key={cat.id} className="admin-cat-card">
                  <SafeImage src={cat.image} alt={cat.name} className="admin-cat-thumb" />
                  <div className="admin-cat-info">
                    <h4>{cat.name}</h4>
                    <p>{cat.description}</p>
                  </div>
                  <button
                    type="button"
                    className="action-icon-btn danger"
                    onClick={() => deleteCategory(cat.id)}
                    title="Delete category"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <section className="admin-panel">
            <div className="admin-panel-header">
              <h2>Customer Orders</h2>
            </div>

            {orders.length === 0 ? (
              <div className="empty-state">
                <h3>No Orders Yet</h3>
                <p>Customer orders placed from checkout will appear here.</p>
              </div>
            ) : (
              <div className="admin-orders-list">
                {orders.map((order) => (
                  <article key={order.id} className="admin-order-card">
                    <div className="order-card-top">
                      <div>
                        <span className="order-id">{order.id}</span>
                        <h4>{order.customerName}</h4>
                        <p className="order-meta">
                          {order.mobile} • {order.address}
                        </p>
                      </div>
                      <div className="order-right-col">
                        <strong className="order-total">{formatCurrency(order.total)}</strong>
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="order-status-select"
                          aria-label={`Order status for ${order.id}`}
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>
                    </div>

                    <div className="order-items-strip">
                      {order.items.map((item, idx) => (
                        <span key={idx} className="order-item-pill">
                          {item.name} ({item.size}, {item.color}) × {item.quantity}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
