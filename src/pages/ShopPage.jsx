import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/useStore';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';
import './ShopPage.css';

const SIZES = ['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function ShopPage() {
  const { products, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('q') || '';
  const sortBy = searchParams.get('sort') || 'latest';

  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [maxPrice, setMaxPrice] = useState(35000);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 260);
    return () => clearTimeout(timer);
  }, []);

  const updateParam = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const availableColors = useMemo(() => {
    const map = new Map();
    products.forEach((p) => {
      p.colors?.forEach((c) => {
        if (!map.has(c.name)) {
          map.set(c.name, c.hex);
        }
      });
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      const effectivePrice = getDiscountedPrice(p.price, p.discount);

      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedSize !== 'All' && !p.sizes?.includes(selectedSize)) return false;
      if (
        selectedColor !== 'All' &&
        !p.colors?.some((c) => c.name.toLowerCase() === selectedColor.toLowerCase())
      ) {
        return false;
      }
      if (effectivePrice > maxPrice) return false;

      if (q) {
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesCat = p.category.toLowerCase().includes(q);
        const matchesDesc = p.description?.toLowerCase().includes(q);
        const matchesColor = p.colors?.some((c) => c.name.toLowerCase().includes(q));
        if (!matchesName && !matchesCat && !matchesDesc && !matchesColor) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      const priceA = getDiscountedPrice(a.price, a.discount);
      const priceB = getDiscountedPrice(b.price, b.discount);

      if (sortBy === 'price-asc') return priceA - priceB;
      if (sortBy === 'price-desc') return priceB - priceA;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
  }, [products, selectedCategory, selectedSize, selectedColor, maxPrice, searchQuery, sortBy]);

  const handleCategorySelect = (cat) => {
    updateParam('category', cat, 'All');
  };

  const resetAllFilters = () => {
    setSelectedSize('All');
    setSelectedColor('All');
    setMaxPrice(35000);
    setSearchParams({});
  };

  return (
    <div className="shop-page">
      <div className="page-banner">
        <div className="container">
          <h1>The Suit Collection</h1>
          <p>
            Explore bespoke-inspired tailoring, ceremonial tuxedos, and signature designer pieces.
          </p>
        </div>
      </div>

      <div className="container shop-layout">
        {/* Sidebar Filters */}
        <aside className={`shop-sidebar ${mobileFiltersOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <h3>
              <SlidersHorizontal size={17} />
              Refine Selection
            </h3>
            <div className="sidebar-header-actions">
              <button type="button" className="reset-link" onClick={resetAllFilters}>
                <RotateCcw size={14} /> Reset
              </button>
              <button
                type="button"
                className="close-filters-btn"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            <div className="filter-options-list">
              <button
                type="button"
                className={`filter-pill ${selectedCategory === 'All' ? 'active' : ''}`}
                onClick={() => handleCategorySelect('All')}
              >
                All Collections
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-pill ${selectedCategory === cat.name ? 'active' : ''}`}
                  onClick={() => handleCategorySelect(cat.name)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Size</h4>
            <div className="size-chips">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-chip ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Color</h4>
            <div className="color-filter-list">
              <button
                type="button"
                className={`color-filter-btn ${selectedColor === 'All' ? 'active' : ''}`}
                onClick={() => setSelectedColor('All')}
              >
                All Colors
              </button>
              {availableColors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  className={`color-filter-btn ${selectedColor === color.name ? 'active' : ''}`}
                  onClick={() => setSelectedColor(color.name)}
                >
                  <span className="swatch-circle" style={{ backgroundColor: color.hex }} />
                  {color.name}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <div className="price-label-row">
              <h4>Max Price</h4>
              <span className="price-cap-value">{formatCurrency(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="35000"
              step="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="price-slider"
            />
            <div className="price-range-bounds">
              <span>₹5,000</span>
              <span>₹35,000</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="shop-main">
          <div className="shop-toolbar">
            <div className="shop-search-box">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search suits by name, style, or color..."
                value={searchQuery}
                onChange={(e) => updateParam('q', e.target.value, '')}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => updateParam('q', '', '')}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="shop-toolbar-right">
              <button
                type="button"
                className="btn btn-outline btn-sm mobile-filter-trigger"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <Filter size={15} />
                Filters
              </button>

              <span className="results-count">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Suit' : 'Suits'}
              </span>

              <select
                value={sortBy}
                onChange={(e) => updateParam('sort', e.target.value, 'latest')}
                className="sort-select"
                aria-label="Sort products"
              >
                <option value="latest">Sort: Latest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {isLoading ? (
            <div className="shop-grid">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="skeleton-card">
                  <div className="skeleton-img" />
                  <div className="skeleton-line" style={{ width: '55%' }} />
                  <div className="skeleton-line" style={{ width: '85%' }} />
                  <div className="skeleton-line" style={{ width: '40%' }} />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Search size={28} />
              </div>
              <h3>No Suits Match Your Filters</h3>
              <p>
                Try broadening your price range, clearing the search term, or selecting another
                collection.
              </p>
              <button type="button" className="btn btn-primary" onClick={resetAllFilters}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="shop-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
