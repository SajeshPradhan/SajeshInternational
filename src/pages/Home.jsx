import data from '../data.json';
import { Link } from 'react-router-dom';
import { vehicles } from '../data/vehicleData';

const galleryImages = [
  { src: '/assets/WhatsApp-Image-2023-12-28-at-7.48.36-PM.jpeg', label: 'Parts Warehouse' },
  { src: '/assets/WhatsApp-Image-2023-12-28-at-7.48.34-PM-1.jpeg', label: 'Stock Inventory' },
  { src: '/assets/WhatsApp-Image-2023-12-28-at-7.48.29-PM.jpeg', label: 'Quality Parts' },
  { src: '/assets/WhatsApp-Image-2023-12-28-at-7.47.42-PM.jpeg', label: 'Wheel Disc' },
  { src: '/assets/photo1.jpg', label: 'Our Products' },
  { src: '/assets/photo2.jpg', label: 'Spare Parts' },
  { src: '/assets/dfsk-ev-parts.avif', label: 'Spare Partss added ' },
];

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
              to={`/vehicles/${vehicle.id}`}
              className="vehicle-mini-card"
              style={{ '--vm-color': vehicle.color, '--vm-accent': vehicle.accentColor }}
            >
              <div className="vehicle-mini-image" style={{ background: vehicle.color }}>
                <img src={vehicle.image} alt={vehicle.name} />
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

      {/* Photo Gallery */}
      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">Our Inventory</h2>
          <p className="section-subtitle">Real stock from our Banasthali warehouse</p>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((img, i) => (
            <div key={i} className="gallery-item">
              <img src={img.src} alt={img.label} />
              <div className="gallery-overlay">
                <span>{img.label}</span>
              </div>
            </div>
          ))}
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
                <Link to={`/products/${product.slug}`} className="btn-primary">View Details</Link>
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
