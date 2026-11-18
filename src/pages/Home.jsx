import data from '../data.json';
import { Link } from 'react-router-dom';
import { vehicles } from '../data/vehicleData';

export default function Home() {
  const featuredProducts = data.products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-text">
          <div className="hero-badge">🇳🇵 Nepal's Trusted Auto Parts Distributor</div>
          <h1 className="hero-title">
            Find the Right<br />
            <span className="hero-title-accent">Parts Fast</span>
          </h1>
          <p className="hero-subtitle">
            Sajesh International - OEM & genuine spare parts for Toyota, Nissan, Kia & EV vehicles across all of Nepal.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary" style={{ width: 'auto', display: 'inline-block' }}>
              Browse Catalog
            </Link>
            <Link to="/vehicles" className="btn-secondary">
              Browse by Vehicle
            </Link>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <span className="stat-num">2004</span>
            <span className="stat-label">Industry Experience Since</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">2010</span>
            <span className="stat-label">Established in Kathmandu</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">OEM</span>
            <span className="stat-label">Certified Supplier</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">🇳🇵</span>
            <span className="stat-label">Nationwide Distribution</span>
          </div>
        </div>
      </div>

      {/* By Vehicle Quick Nav */}
      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">Browse by Vehicle</h2>
          <Link to="/vehicles" className="section-link">See all →</Link>
        </div>
        <div className="vehicle-mini-grid">
          {vehicles.map(vehicle => (
            <Link
              key={vehicle.id}
              to={`/vehicles?vehicle=${vehicle.id}`}
              className="vehicle-mini-card"
              style={{ '--vm-color': vehicle.color, '--vm-accent': vehicle.accentColor }}
            >
              <div className="vehicle-mini-icon-box" style={{ background: vehicle.color }}>
                <span className="vehicle-mini-brand-symbol" style={{ color: vehicle.accentColor }}>
                  {vehicle.brandLogo}
                </span>
              </div>
              <div className="vehicle-mini-info">
                <span className="vehicle-mini-badge" style={{ background: vehicle.accentColor }}>
                  {vehicle.brandLogo}
                </span>
                <span className="vehicle-mini-name">{vehicle.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose Sajesh International</h2>
          <p className="section-subtitle">Your reliable partner for commercial auto parts and fleet maintenance</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>100% Genuine & OEM</h3>
            <p>Direct importer of certified OEM and genuine factory replacement parts with verified quality.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏬</div>
            <h3>Banasthali Central Stock</h3>
            <p>Massive inventory ready for immediate pickup or dispatch from our Kathmandu warehouse.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Nepal-Wide Dispatch</h3>
            <p>Prompt express courier and cargo delivery to all 7 provinces and major transport hubs.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💼</div>
            <h3>Wholesale Pricing</h3>
            <p>Competitive rates tailored for fleet operators, garages, dealers, and transport companies.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">Featured Parts</h2>
          <Link to="/products" className="section-link">View all →</Link>
        </div>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <span className="product-image-placeholder">{product.category}</span>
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
      </section>

      {/* About Teaser */}
      <section className="home-about-teaser">
        <div className="about-teaser-text">
          <h2>Sole Distributor Across Nepal</h2>
          <p>
            Established in 2010, Sajesh International Trading Pvt. Ltd. is a premier import house
            dealing with automobiles, spare parts, and tires all over Nepal. With industry experience
            dating back to 2004, we are a certified OEM product supplier for Toyota Hiace and Kia Pregio.
          </p>
          <Link to="/about" className="btn-secondary" style={{ width: 'auto', display: 'inline-block' }}>
            Learn More →
          </Link>
        </div>
        <div className="about-teaser-brands">
          <div className="brand-chip">Toyota Hiace</div>
          <div className="brand-chip">Nissan Caravan</div>
          <div className="brand-chip">Kia Pregio</div>
          <div className="brand-chip">DFSK EV</div>
          <div className="brand-chip">KYC EV</div>
          <div className="brand-chip">FOTON EV</div>
        </div>
      </section>
    </div>
  );
}
