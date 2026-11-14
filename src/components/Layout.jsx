import { useState, useRef } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

export default function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const hoverTimeout = useRef(null);

  const closeMenu = () => setMobileMenuOpen(false);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const productCategories = [
    { label: 'All Parts', slug: 'all-parts' },
    { label: 'Filters', slug: 'filters' },
    { label: 'Brake Shoe', slug: 'brake-shoe' },
    { label: 'Shock Absorbers', slug: 'shock-absorbers' },
    { label: 'Brake Pad', slug: 'brake-pad' },
    { label: 'Glass', slug: 'glass' },
  ];

  const handleMouseEnter = () => {
    clearTimeout(hoverTimeout.current);
    setProductsOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => setProductsOpen(false), 150);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo" onClick={closeMenu}>
            Sajesh International
          </Link>

          {/* Desktop Nav */}
          <nav className="nav-links">
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
            <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About Us</Link>
            {/* Products dropdown */}
            <div
              className={`nav-dropdown-wrapper ${isActive('/products') ? 'active' : ''}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <span className="nav-link nav-dropdown-trigger">
                Products <i className="fa-solid fa-chevron-down nav-chevron"></i>
              </span>
              {productsOpen && (
                <div className="nav-dropdown-menu" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                  {productCategories.map(cat => (
                    <Link
                      key={cat.slug}
                      to={`/products?category=${cat.slug}`}
                      className="nav-dropdown-item"
                      onClick={() => setProductsOpen(false)}
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/vehicles" className={`nav-link nav-link-vehicle ${isActive('/vehicles') ? 'active' : ''}`}>
              By Vehicle
            </Link>
            <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact Us</Link>
          </nav>

          {/* Mobile Hamburger Icon */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-links">
          <Link to="/" className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`} onClick={closeMenu}>Home</Link>
          <Link to="/about" className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`} onClick={closeMenu}>About Us</Link>
          <Link to="/products" className={`mobile-nav-link ${isActive('/products') ? 'active' : ''}`} onClick={closeMenu}>Products</Link>
          <Link to="/vehicles" className={`mobile-nav-link ${isActive('/vehicles') ? 'active' : ''}`} onClick={closeMenu}>
            By Vehicle
          </Link>
          <Link to="/contact" className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`} onClick={closeMenu}>Contact Us</Link>
        </div>
      </div>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <h3>Sajesh International Trading Pvt. Ltd.</h3>
            <p>Premium automobile spare parts distributor across Nepal</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Navigation</h4>
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/products">Products</Link>
              <Link to="/vehicles">By Vehicle</Link>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <a href="tel:+9779851098055">+977 9851098055</a>
              <a href="tel:+9779841553889">+977 9841553889</a>
              <a href="mailto:suren@sajeshintl.com.np">suren@sajeshintl.com.np</a>
              <a href="mailto:spdn@sajeshintl.com.np">spdn@sajeshintl.com.np</a>
            </div>
            <div className="footer-col">
              <h4>Address</h4>
              <p>Bagmati Province, Banasthali</p>
              <p>Kathmandu, Nepal</p>
              <p>P.O. Box: 5767</p>
              <p>WeChat: Surendra-Pradhan</p>
            </div>
          </div>
          <div className="footer-bottom">
            © {new Date().getFullYear()} Sajesh International. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
