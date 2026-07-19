import data from '../data.json';
import { Link } from 'react-router-dom';

export default function Home() {
  const featuredProducts = data.products.slice(0, 4); 

  return (
    <div>
      <div className="page-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
        <h1>Find Your<br/>Perfect Parts</h1>
        <p className="page-subtitle">Sajesh International Trading</p>
      </div>
      
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} className="product-image" />
                ) : (
                  <span className="product-image-placeholder">No Image</span>
                )}
              </div>
              
              <div className="product-meta">
                <span className="product-category-text">{product.category}</span>
                <span className="product-rating">★ 4.9</span>
              </div>
              
              <div className="product-title">{product.name}</div>
              
              <div className="product-footer">
                <Link to="/products" className="btn-primary">See Collection</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
