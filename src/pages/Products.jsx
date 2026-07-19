import { useState } from 'react';
import { Link } from 'react-router-dom';
import data from '../data.json';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Setup categories
  const categories = ['All', ...data.categories.map(c => c.name)];

  const filteredProducts = data.products.filter(product => {
    const matchesCategory = activeCategory === 'All' || (product.categories && product.categories.includes(activeCategory));
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <div className="page-header" style={{ textAlign: 'left' }}>
        <h1>Parts Catalog</h1>
        <p className="page-subtitle">Find the exact premium parts for your vehicle.</p>
      </div>
      
      {/* Search Bar */}
      <div className="search-container">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search for parts..." 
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
              
              <div className="product-description" 
                   dangerouslySetInnerHTML={{ __html: product.description || 'Premium automobile part.' }} />
              
              <div className="product-footer">
                <Link to={`/products/${product.slug}`} className="btn-primary">View Details</Link>
              </div>
            </div>
          ))
        ) : (
          <div style={{ padding: '2rem', textAlign: 'center', gridColumn: '1 / -1' }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)' }}>No products found matching your search.</p>
            <button className="btn-primary" style={{ width: 'auto', marginTop: '1rem' }} onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}>Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
