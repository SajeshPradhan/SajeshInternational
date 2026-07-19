export default function AboutUs() {
  return (
    <div>
      <div className="page-header">
        <h1>About Us</h1>
        <p className="page-subtitle">Sajesh International Trading Pvt. Ltd.</p>
      </div>

      {/* Stats Banner */}
      <div className="about-stats-banner">
        <div className="about-stat">
          <span className="about-stat-num">2004</span>
          <span className="about-stat-label">Industry Experience Since</span>
        </div>
        <div className="about-stat">
          <span className="about-stat-num">2010</span>
          <span className="about-stat-label">Company Established</span>
        </div>
        <div className="about-stat">
          <span className="about-stat-num">OEM</span>
          <span className="about-stat-label">Certified Supplier</span>
        </div>
        <div className="about-stat">
          <span className="about-stat-num">All Nepal</span>
          <span className="about-stat-label">Distribution Network</span>
        </div>
      </div>

      {/* Main Description */}
      <div className="info-card" style={{ marginBottom: '1.5rem' }}>
        <h3>Who We Are</h3>
        <p style={{ marginTop: '1rem', lineHeight: 1.8 }}>
          Sajesh International Trading Pvt. Ltd. is an import house which deals with automobile spare 
          parts and tires in all over Nepal as a sole distributor. It was established in 2010 in Kathmandu, 
          Nepal, but we have experience in the automobile sector from 2004.
        </p>
        <p style={{ marginTop: '1rem', lineHeight: 1.8 }}>
          We are also the OEM product supplier for <strong>Toyota Hiace</strong> and <strong>Kia Pregio</strong>. 
          We distribute quality and branded products in all areas of Nepal.
        </p>
      </div>

      {/* What We Do */}
      <div className="info-card" style={{ marginBottom: '1.5rem' }}>
        <h3>What We Do</h3>
        <div className="about-features">
          <div className="about-feature">
            <div className="about-feature-icon">🔧</div>
            <div>
              <strong>Genuine OEM Parts</strong>
              <p>We stock and distribute certified OEM spare parts for Toyota Hiace, Kia Pregio, and leading EV brands.</p>
            </div>
          </div>
          <div className="about-feature">
            <div className="about-feature-icon">🇳🇵</div>
            <div>
              <strong>Nationwide Distribution</strong>
              <p>As the sole distributor for many product lines, we reach every corner of Nepal with quality auto parts.</p>
            </div>
          </div>
          <div className="about-feature">
            <div className="about-feature-icon">⚡</div>
            <div>
              <strong>EV Parts Specialist</strong>
              <p>We carry parts for modern EV vehicles including KYC, DFSK, and FOTON electric vehicles.</p>
            </div>
          </div>
          <div className="about-feature">
            <div className="about-feature-icon">🏆</div>
            <div>
              <strong>Quality Guaranteed</strong>
              <p>All products are sourced from reputable manufacturers and meet stringent quality standards.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Brands We Serve */}
      <div className="info-card">
        <h3>Vehicles We Cover</h3>
        <div className="brand-chips-grid" style={{ marginTop: '1rem' }}>
          {['Toyota Hiace', 'Kia Pregio', 'Nissan Caravan', 'KYC EV', 'DFSK EV', 'FOTON EV', 'Hyundai', 'Mitsubishi', 'Isuzu D-Max', 'Mercedes Sprinter'].map(brand => (
            <div key={brand} className="brand-chip">{brand}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
