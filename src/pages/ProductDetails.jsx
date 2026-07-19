import { useParams, Link } from 'react-router-dom';
import data from '../data.json';

export default function ProductDetails() {
  const { slug } = useParams();
  const product = data.products.find(p => p.slug === slug);

  if (!product) {
    return (
      <div className="page-header" style={{ marginTop: '4rem' }}>
        <h1>Product Not Found</h1>
        <p>Sorry, we couldn't find the product you're looking for.</p>
        <Link to="/products" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', width: 'auto' }}>
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <Link to="/products" className="back-link">
        ← Back to Catalog
      </Link>
      
      <div className="product-details-container">
        <div className="product-details-image">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} />
          ) : (
            <div className="placeholder">No Image Available</div>
          )}
        </div>
        
        <div className="product-details-info">
          <div className="meta-info">
            <span className="category-tag">{product.category}</span>
            <span className="rating-tag">★ 4.9 Reviews</span>
          </div>
          
          <h1>{product.name}</h1>
          <p className="price-tag">Contact for Pricing</p>
          
          <div className="specs-box">
            <div className="spec-item">
              <span className="spec-label">Brand</span>
              <span className="spec-value">OEM / Genuine</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Availability</span>
              <span className="spec-value text-success">In Stock</span>
            </div>
          </div>
          
          <h3>Description</h3>
          <div 
            className="description-content"
            dangerouslySetInnerHTML={{ __html: product.description || 'Premium automobile part guaranteed for quality and durability.' }} 
          />
          
          <div className="actions">
            <Link to="/contact" className="btn-primary">Inquire Now</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
