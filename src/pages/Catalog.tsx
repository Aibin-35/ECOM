import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/ProductCard';

export const Catalog: React.FC = () => {
  const {
    filteredProducts,
    searchQuery,
    selectedCategories,
    toggleCategory,
    selectedBrands,
    toggleBrand,
    selectedRAMs,
    toggleRAM,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    clearFilters
  } = useProducts();

  const categories = ['Gaming', 'Ultrabook', 'Business', 'Budget'];
  const brands = ['Apple', 'Dell', 'Lenovo', 'HP', 'ASUS', 'Acer'];
  const ramOptions = ['8GB', '16GB', '32GB'];

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPriceRange([0, parseInt(e.target.value)]);
  };

  const isFiltersDirty =
    searchQuery !== '' ||
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    selectedRAMs.length > 0 ||
    priceRange[1] !== 3000 ||
    sortBy !== 'featured';

  return (
    <div style={{ paddingTop: 'calc(var(--navbar-height) + 40px)', paddingBottom: '80px', minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Breadcrumb / Title */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800 }}>
            Search & Filter Laptops
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '2px' }}>
            Choose from our highly-vetted selection of notebooks.
          </p>
        </div>

        {/* Catalog Grid Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '270px 1fr',
          gap: '32px',
          alignItems: 'flex-start',
        }} className="catalog-layout">
          
          {/* SIDEBAR FILTERS (Checkboxes layout similar to Amazon) */}
          <aside className="glass-panel" style={{
            padding: '20px',
            position: 'sticky',
            top: 'calc(var(--navbar-height) + 20px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            background: '#fff',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'stretch', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color-light)', paddingBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Filter size={16} color="var(--accent-primary)" />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>Filter Laptops</h3>
              </div>
              {isFiltersDirty && (
                <button
                  onClick={clearFilters}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.75rem',
                    color: 'var(--accent-primary)',
                    cursor: 'pointer',
                    fontWeight: 700,
                  }}
                >
                  <RotateCcw size={10} />
                  <span>Reset All</span>
                </button>
              )}
            </div>

            {/* Laptop Brand Checkboxes */}
            <div>
              <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>Brand</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {brands.map((brand) => (
                  <label key={brand} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 500 }}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand as any)}
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Laptop Category Checkboxes */}
            <div>
              <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>Laptop Type</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {categories.map((cat) => (
                  <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 500 }}>
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                    />
                    <span>{cat === 'Ultrabook' ? 'Thin & Light' : cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* RAM Options Checkboxes */}
            <div>
              <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>System RAM</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {ramOptions.map((ram) => (
                  <label key={ram} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 500 }}>
                    <input
                      type="checkbox"
                      checked={selectedRAMs.includes(ram)}
                      onChange={() => toggleRAM(ram)}
                    />
                    <span>{ram}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Max Price Range Slider */}
            <div style={{ borderTop: '1px solid var(--border-color-light)', paddingTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Price Range</h4>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-primary)' }}>Under ${priceRange[1].toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="300"
                max="3000"
                step="100"
                value={priceRange[1]}
                onChange={handlePriceChange}
                style={{
                  width: '100%',
                  accentColor: 'var(--accent-primary)',
                  cursor: 'pointer',
                  height: '4px',
                  background: 'var(--border-color-light)',
                  borderRadius: '2px',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                <span>$300</span>
                <span>$3,000</span>
              </div>
            </div>

            {/* Sorting */}
            <div style={{ borderTop: '1px solid var(--border-color-light)', paddingTop: '16px' }}>
              <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>Sort By</h4>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  padding: '8px 10px',
                  fontSize: '0.85rem',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                <option value="featured">Best Matches</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating">Avg. Customer Rating</option>
              </select>
            </div>
          </aside>

          {/* PRODUCT LISTINGS PANEL */}
          <main style={{ width: '100%' }}>
            {/* Header info */}
            <div style={{
              background: '#fff',
              border: '1px solid var(--border-color-light)',
              borderRadius: '8px',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              fontSize: '0.85rem',
            }}>
              <span>
                Showing <strong>{filteredProducts.length}</strong> laptops
              </span>
              {searchQuery && (
                <span>
                  Search results for: "<strong style={{ color: 'var(--accent-primary)' }}>{searchQuery}</strong>"
                </span>
              )}
            </div>

            {/* Mobile Filter Chips Bar (hidden on large displays via css/layout changes) */}
            <div className="mobile-filters-chips" style={{ display: 'none', gap: '8px', marginBottom: '20px', overflowX: 'auto', paddingBottom: '8px' }}>
              <button
                onClick={clearFilters}
                style={{
                  padding: '6px 12px',
                  borderRadius: '16px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)',
                  whiteSpace: 'nowrap',
                }}
              >
                Reset
              </button>
              {brands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => toggleBrand(brand as any)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '16px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    background: selectedBrands.includes(brand) ? 'var(--accent-primary)' : '#fff',
                    color: selectedBrands.includes(brand) ? '#fff' : 'var(--text-secondary)',
                    border: '1px solid',
                    borderColor: selectedBrands.includes(brand) ? 'transparent' : 'var(--border-color)',
                    cursor: 'pointer',
                  }}
                >
                  {brand}
                </button>
              ))}
            </div>

            {/* Card Grid */}
            {filteredProducts.length === 0 ? (
              <div className="glass-panel" style={{
                padding: '60px 40px',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                background: '#fff',
              }}>
                <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>No laptops match your criteria.</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Try adjusting filters, sliding max prices, or modifying terms.</p>
                <button
                  onClick={clearFilters}
                  className="btn btn-primary"
                  style={{ marginTop: '12px', borderRadius: '4px' }}
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid-cols-3">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="animate-scale-up">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Responsive Inline CSS overrides */}
      <style>{`
        @media (max-width: 992px) {
          .catalog-layout {
            grid-template-columns: 1fr !important;
          }
          aside {
            display: none !important;
          }
          .mobile-filters-chips {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
};
