import { useParams, Link } from 'react-router-dom';
import { vehicles, getProductsForVehicle } from '../data/vehicleData';
import data from '../data.json';

export default function VehicleDetail() {
  const { vehicleId } = useParams();
  const vehicle = vehicles.find(v => v.id === vehicleId);

  if (!vehicle) {
    return (
      <div className="page-header" style={{ marginTop: '4rem' }}>
        <h1>Vehicle Not Found</h1>
        <p>Sorry, we couldn't find that vehicle type.</p>
        <Link to="/vehicles" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', width: 'auto' }}>
          Back to Vehicles
        </Link>
      </div>
    );
  }

  const compatibleProducts = getProductsForVehicle(vehicleId, data.products);

  return (
    <div>
      {/* Vehicle Hero Banner */}
      <div className="vehicle-detail-hero" style={{ background: vehicle.color }}>
        <div className="vehicle-detail-hero-content">
          <Link to="/vehicles" className="back-link" style={{ marginBottom: '1rem', display: 'inline-block' }}>
            ← All Vehicles
          </Link>
          <div className="vehicle-detail-meta">
            <span className="vehicle-brand-badge-lg" style={{ background: vehicle.accentColor }}>
              {vehicle.brandLogo}
            </span>
          </div>
          <h1 style={{ color: vehicle.accentColor, marginBottom: '0.5rem' }}>{vehicle.name}</h1>
          <p style={{ color: '#555', fontSize: '1.1rem' }}>{vehicle.subtitle}</p>
          <p style={{ color: '#666', marginTop: '0.75rem', maxWidth: '600px' }}>{vehicle.description}</p>
          <div className="vehicle-stats-bar">
            <div className="vehicle-stat">
              <span className="vehicle-stat-num" style={{ color: vehicle.accentColor }}>
                {compatibleProducts.length}
              </span>
              <span className="vehicle-stat-label">Part Categories</span>
            </div>
            <div className="vehicle-stat">
              <span className="vehicle-stat-num" style={{ color: vehicle.accentColor }}>OEM</span>
              <span className="vehicle-stat-label">Quality Grade</span>
            </div>
            <div className="vehicle-stat">
              <span className="vehicle-stat-num" style={{ color: vehicle.accentColor }}>✓</span>
              <span className="vehicle-stat-label">In Stock</span>
            </div>
          </div>
        </div>
        <div className="vehicle-detail-hero-image">
          <img src={vehicle.image} alt={vehicle.name} />
        </div>
      </div>

      {/* Compatible Parts */}
      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--color-text-primary)' }}>
          Compatible Parts
          <span style={{ marginLeft: '0.75rem', fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
            ({compatibleProducts.length} categories found)
          </span>
        </h2>

        {compatibleProducts.length > 0 ? (
          <div className="products-grid">
            {compatibleProducts.map(product => (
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
                  <span className="product-rating">★ 4.9</span>
                </div>

                <div className="product-title">{product.name}</div>

                <div className="product-footer">
                  <Link to={`/products/${product.slug}`} className="btn-primary">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="info-card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-secondary)' }}>
              No specific parts found in catalog for this vehicle yet.
            </p>
            <Link to="/contact" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', width: 'auto' }}>
              Inquire for Parts
            </Link>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="vehicle-cta-section" style={{ borderColor: vehicle.accentColor }}>
        <h3>Can't find the part you need?</h3>
        <p>Contact us directly - we source parts not listed in our online catalog.</p>
        <Link to="/contact" className="btn-primary" style={{ width: 'auto', display: 'inline-block', background: vehicle.accentColor }}>
          Contact Us →
        </Link>
      </div>
    </div>
  );
}
