import { useState } from 'react';
import { Link } from 'react-router-dom';
import data from '../data.json';

// Static highlighted items from the original Products page
const staticHighlights = [
  {
    id: 'wheel-disc',
    label: 'Wheel Disc',
    description: 'Available 15×6J',
    items: [
      { name: 'Toyota Hiace (15×6J)', available: true },
      { name: 'Nissan E26 (15×5.5J)', available: true },
    ],
  },
  {
    id: 'windshield',
    label: 'Auto Windshield Glass',
    description: 'Front windshield glass',
    items: [
      { name: 'Toyota Hiace Front Windshield', available: true },
      { name: 'Toyota Small Hiace Front Windshield', available: true },
      { name: 'Nissan E26 Front Windshield', available: true },
    ],
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All Parts');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Static category nav
  const categories = ['All Parts', 'Filters', 'Brake Shoe', 'Shock Absorbers', 'Brake Pad', 'Glass'];

  const filteredProducts = data.products.filter(product => {
    const matchesCategory = activeCategory === 'All Parts' || (product.categories && product.categories.includes(activeCategory));
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <div className="page-header" style={{ textAlign: 'left' }}>
        <h1>Parts Catalog</h1>
        <p className="page-subtitle">Find the exact premium parts for your vehicle.</p>
      </div>

      {/* Static Featured Highlights */}
      <div className="highlights-bar">
        {staticHighlights.map(highlight => (
          <div key={highlight.id} className="highlight-card">
            <div className="highlight-header">
              <span className="highlight-label">{highlight.label}</span>
              <span className="highlight-desc">{highlight.description}</span>
            </div>
            <ul className="highlight-list">
              {highlight.items.map((item, i) => (
                <li key={i} className="highlight-item">
                  <span className="highlight-check">✓</span>
                  <span>{item.name}</span>
                  <span className="highlight-status available">Available</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Browse by Vehicle Shortcut */}
      <div className="vehicle-shortcut-bar">
        <span className="vehicle-shortcut-label">Browse by Vehicle:</span>
        <Link to="/vehicles/jumbo-hiace" className="vehicle-shortcut-chip">Jumbo Hiace</Link>
        <Link to="/vehicles/kyc-ev" className="vehicle-shortcut-chip">KYC EV</Link>
        <Link to="/vehicles/dfsk-ev" className="vehicle-shortcut-chip">DFSK EV</Link>
        <Link to="/vehicles/foton-ev" className="vehicle-shortcut-chip">FOTON EV</Link>
      </div>
      
      {/* Search Bar */}
      <div className="search-container">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search for parts (e.g. brake pad, shock absorber)..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      {/* Horizontal scrolling categories for mobile */}
      <div className="category-scroller">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      
      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} className="product-image" />
                ) : (
                  <span className="product-image-placeholder">No Image Available</span>
                )}
              </div>
              
              <div className="product-meta">
                <span className="product-category-text">{product.category}</span>
                <span className="product-rating">★ 4.8</span>
              </div>
              
              <div className="product-title">{product.name}</div>
              
              <div className="product-footer">
                <Link to={`/products/${product.slug}`} className="btn-primary">View Details</Link>
              </div>
            </div>
          ))
        ) : (
          <div style={{ padding: '2rem', textAlign: 'center', gridColumn: '1 / -1' }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)' }}>No products found matching your search.</p>
            <button className="btn-primary" style={{ width: 'auto', marginTop: '1rem' }} onClick={() => { setSearchQuery(''); setActiveCategory('All Parts'); }}>Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
