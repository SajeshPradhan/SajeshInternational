import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { vehicles } from '../data/vehicleData';
import { CATEGORIES, filterMaterials, getCategoryCounts, getWhatsAppInquiryUrl } from '../data/materialsData';
import { CategoryIcon, DummyPartPlaceholder } from '../components/CategoryIcons';

export default function Vehicles() {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL query params
  const vehicleParam = searchParams.get('vehicle') || 'jumbo-hiace';
  const categoryParam = searchParams.get('category'); // e.g. 'brake-system'
  const subcategoryParam = searchParams.get('sub');

  // Active vehicle & category
  const activeVehicle = useMemo(() => {
    return vehicles.find(v => v.id === vehicleParam) || vehicles[0];
  }, [vehicleParam]);

  const activeCategory = useMemo(() => {
    if (!categoryParam) return null;
    return CATEGORIES.find(c => c.id === categoryParam) || null;
  }, [categoryParam]);

  // View state: 'grid' (cards with images like reference) vs 'table' (data table)
  const [viewMode, setViewMode] = useState('grid');

  // Search filter for category icons grid (initial reference screen)
  const [categoryFilterText, setCategoryFilterText] = useState('');

  // Sidebar filters inside materials view (matching boodmo reference)
  const [materialSearchText, setMaterialSearchText] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState('all'); // 'all', 'OEM', 'Aftermarket'
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState(subcategoryParam || 'all');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState('best-match');

  // Detail / Quick View Modal
  const [quickViewPart, setQuickViewPart] = useState(null);
  const [copiedPartId, setCopiedPartId] = useState(null);

  // Sync subcategory param
  useEffect(() => {
    if (subcategoryParam) {
      setSelectedSubcategory(subcategoryParam);
    } else {
      setSelectedSubcategory('all');
    }
  }, [subcategoryParam, categoryParam]);

  // Scroll to top when category changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categoryParam, subcategoryParam]);

  // Navigation handlers
  const handleSelectVehicle = (vId) => {
    const params = new URLSearchParams(searchParams);
    if (vId === 'jumbo-hiace') {
      params.delete('vehicle');
    } else {
      params.set('vehicle', vId);
    }
    setSearchParams(params);
  };

  const handleOpenCategory = (catId, subCat = null) => {
    const params = new URLSearchParams(searchParams);
    params.set('category', catId);
    if (subCat) {
      params.set('sub', subCat);
    } else {
      params.delete('sub');
    }
    setSearchParams(params);
    setMaterialSearchText('');
    setSelectedOrigin('all');
    setSelectedBrand('all');
    setAvailableOnly(false);
  };

  const handleBackToCategories = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('category');
    params.delete('sub');
    setSearchParams(params);
    setMaterialSearchText('');
    setSelectedOrigin('all');
    setSelectedBrand('all');
    setSelectedSubcategory('all');
    setAvailableOnly(false);
  };

  const handleResetFilters = () => {
    setMaterialSearchText('');
    setSelectedOrigin('all');
    setSelectedBrand('all');
    setSelectedSubcategory('all');
    setAvailableOnly(false);
    setSortBy('best-match');
  };

  // Counts for the 7 main categories
  const categoryCounts = useMemo(() => {
    return getCategoryCounts(activeVehicle.id);
  }, [activeVehicle.id]);

  // Filtered categories for the main icon grid
  const visibleCategories = useMemo(() => {
    if (!categoryFilterText.trim()) return CATEGORIES;
    const q = categoryFilterText.toLowerCase();
    return CATEGORIES.filter(cat =>
      cat.name.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q) ||
      cat.badge.toLowerCase().includes(q)
    );
  }, [categoryFilterText]);

  // Filtered materials inside category view
  const materials = useMemo(() => {
    if (!activeCategory) return [];
    let list = filterMaterials({
      vehicleId: activeVehicle.id,
      categoryId: activeCategory.id,
      subcategory: selectedSubcategory,
      origin: selectedOrigin,
      brand: selectedBrand,
      search: materialSearchText,
      availableOnly: availableOnly
    });

    if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.partName.localeCompare(b.partName));
    } else if (sortBy === 'status') {
      list = [...list].sort((a, _b) => (a.status === 'Available' ? -1 : 1));
    }

    return list;
  }, [activeCategory, activeVehicle.id, selectedSubcategory, selectedOrigin, selectedBrand, materialSearchText, availableOnly, sortBy]);

  // Available brands in the active category
  const availableBrands = useMemo(() => {
    if (!activeCategory) return [];
    const allInCat = filterMaterials({
      vehicleId: activeVehicle.id,
      categoryId: activeCategory.id
    });
    const counts = {};
    allInCat.forEach(m => {
      if (m.brand && m.brand.trim()) {
        counts[m.brand] = (counts[m.brand] || 0) + 1;
      }
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [activeCategory, activeVehicle.id]);

  // Origin counts in active category
  const originCounts = useMemo(() => {
    if (!activeCategory) return { oem: 0, aftermarket: 0 };
    const allInCat = filterMaterials({
      vehicleId: activeVehicle.id,
      categoryId: activeCategory.id
    });
    const oem = allInCat.filter(m => m.origin === 'OEM').length;
    const aftermarket = allInCat.filter(m => m.origin === 'Aftermarket').length;
    return { oem, aftermarket };
  }, [activeCategory, activeVehicle.id]);

  const handleCopyPartName = (mat) => {
    navigator.clipboard?.writeText(mat.partName);
    setCopiedPartId(mat.id);
    setTimeout(() => setCopiedPartId(null), 2000);
  };

  return (
    <div className="vehicles-page-wrapper">
      {/* Quick Vehicle Switcher Bar */}
      <div className="vehicle-tabs-container">
        <div className="vehicle-tabs-label">Vehicle:</div>
        <div className="vehicle-tabs-list">
          {vehicles.map(v => (
            <button
              key={v.id}
              onClick={() => handleSelectVehicle(v.id)}
              className={`vehicle-tab-btn ${activeVehicle.id === v.id ? 'active' : ''}`}
            >
              <span className="vehicle-tab-badge">{v.brandLogo}</span>
              <span className="vehicle-tab-name">{v.name}</span>
            </button>
          ))}
          <button
            onClick={() => handleSelectVehicle('all')}
            className={`vehicle-tab-btn ${vehicleParam === 'all' ? 'active' : ''}`}
          >
            <span className="vehicle-tab-badge">Catalog</span>
            <span className="vehicle-tab-name">All Vehicles</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: CATEGORY ICON GRID (When no category is selected) */}
      {!activeCategory ? (
        <div className="category-browse-container">
          <div className="vehicle-catalog-header">
            <div className="vehicle-title-area">
              <h1 className="vehicle-catalog-title">
                <span className="vehicle-title-main">
                  {activeVehicle.name.toUpperCase()}{' '}
                </span>
                <span className="vehicle-title-accent">Spare Parts</span>
              </h1>
              <p className="vehicle-catalog-subtitle">
                Select a category below to explore compatible spare parts, genuine OEM materials and replacement components.
              </p>
              <div style={{ marginTop: '0.6rem' }}>
                <a 
                  href="/Products_Inventory_Template.xlsx" 
                  download 
                  className="excel-template-link"
                  title="Download the inventory spreadsheet to populate your catalog"
                >
                  📥 Download Products Excel Sheet (.xlsx)
                </a>
                <span style={{ color: '#cbd5e1', margin: '0 0.5rem' }}>•</span>
                <a 
                  href="/Products_Inventory_Template.csv" 
                  download 
                  className="excel-template-link"
                >
                  Download .CSV
                </a>
              </div>
            </div>

            <div className="category-search-box">
              <svg className="category-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                className="category-search-input"
                placeholder="Filter Category"
                value={categoryFilterText}
                onChange={(e) => setCategoryFilterText(e.target.value)}
              />
              {categoryFilterText && (
                <button
                  className="category-search-clear"
                  onClick={() => setCategoryFilterText('')}
                  aria-label="Clear filter"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          <div className="category-icons-section">
            <div className="category-grid-reference">
              {visibleCategories.map(cat => {
                const count = categoryCounts[cat.id] || 0;
                return (
                  <div
                    key={cat.id}
                    className="category-icon-card"
                    onClick={() => handleOpenCategory(cat.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleOpenCategory(cat.id); }}
                  >
                    <div className="category-card-icon-wrap">
                      <CategoryIcon categoryId={cat.id} size={76} />
                    </div>

                    <div className="category-card-info">
                      <h3 className="category-card-title">{cat.name}</h3>
                      <div className="category-card-meta">
                        <span className="category-card-count">
                          {count} {count === 1 ? 'Item' : 'Items'}
                        </span>
                      </div>
                    </div>

                    <div className="category-card-hover-cue">
                      <span>Browse Materials →</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {visibleCategories.length === 0 && (
              <div className="no-category-results">
                <p>No category matched "{categoryFilterText}"</p>
                <button
                  className="btn-primary"
                  style={{ width: 'auto', display: 'inline-block', marginTop: '1rem' }}
                  onClick={() => setCategoryFilterText('')}
                >
                  Show All Categories
                </button>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* VIEW 2: INSIDE CATEGORY - BOODMO CATALOG IMAGE LAYOUT */}
      {activeCategory ? (
        <div className="boodmo-catalog-view">
          {/* Breadcrumb Navigation - Exactly like reference */}
          <nav className="boodmo-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/" className="crumb-link">Home</Link>
            <span className="crumb-sep">&gt;</span>
            <span className="crumb-text">{activeVehicle.brandLogo} parts</span>
            <span className="crumb-sep">&gt;</span>
            <button onClick={handleBackToCategories} className="crumb-btn">
              {activeVehicle.name.toUpperCase()} parts
            </button>
            <span className="crumb-sep">&gt;</span>
            <span className="crumb-text">3.0L / Diesel</span>
            <span className="crumb-sep">&gt;</span>
            <span className="crumb-active">{activeCategory.name}</span>
            {selectedSubcategory !== 'all' && (
              <>
                <span className="crumb-sep">&gt;</span>
                <span className="crumb-active">{selectedSubcategory}</span>
              </>
            )}
          </nav>

          {/* Main Title Banner with OEM quick filters */}
          <div className="boodmo-title-header">
            <h1 className="boodmo-page-title">
              {selectedSubcategory !== 'all' ? selectedSubcategory : activeCategory.name} Parts for{' '}
              <span className="vehicle-highlight">{activeVehicle.name.toUpperCase()}</span>
            </h1>

            <div className="boodmo-header-badges">
              <button
                onClick={() => setSelectedOrigin(selectedOrigin === 'OEM' ? 'all' : 'OEM')}
                className={`boodmo-badge-btn ${selectedOrigin === 'OEM' ? 'active' : ''}`}
              >
                OEM parts ({originCounts.oem})
              </button>
              <button
                onClick={() => setSelectedOrigin(selectedOrigin === 'Aftermarket' ? 'all' : 'Aftermarket')}
                className={`boodmo-badge-btn ${selectedOrigin === 'Aftermarket' ? 'active' : ''}`}
              >
                Aftermarket ({originCounts.aftermarket})
              </button>
              <button
                onClick={() => setSelectedOrigin('all')}
                className="boodmo-badge-btn"
              >
                OEM Catalog for {activeVehicle.name}
              </button>
            </div>
          </div>

          {/* Two-Column Layout: Sidebar Filters + Products Grid with Images */}
          <div className="boodmo-layout-grid">
            {/* Left Sidebar Filters */}
            <aside className="boodmo-sidebar">
              <div className="sidebar-filter-block">
                <div className="sidebar-header-row">
                  <h3 className="sidebar-title">Filters</h3>
                  <button onClick={handleResetFilters} className="btn-reset-filters">
                    RESET
                  </button>
                </div>

                {/* Origin Filter */}
                <div className="filter-group">
                  <h4 className="filter-group-title">Origin</h4>
                  <label className="filter-check-item">
                    <input
                      type="radio"
                      name="origin-filter"
                      checked={selectedOrigin === 'all'}
                      onChange={() => setSelectedOrigin('all')}
                    />
                    <span>All Origins</span>
                  </label>
                  <label className="filter-check-item">
                    <input
                      type="radio"
                      name="origin-filter"
                      checked={selectedOrigin === 'OEM'}
                      onChange={() => setSelectedOrigin('OEM')}
                    />
                    <span>OEM Genuine ({originCounts.oem})</span>
                  </label>
                  <label className="filter-check-item">
                    <input
                      type="radio"
                      name="origin-filter"
                      checked={selectedOrigin === 'Aftermarket'}
                      onChange={() => setSelectedOrigin('Aftermarket')}
                    />
                    <span>Aftermarket ({originCounts.aftermarket})</span>
                  </label>
                </div>

                {/* Vehicle Selection dropdowns like reference */}
                <div className="filter-group">
                  <h4 className="filter-group-title">Vehicle</h4>
                  <div className="vehicle-select-stack">
                    <select
                      className="filter-select"
                      value={activeVehicle.id}
                      onChange={(e) => handleSelectVehicle(e.target.value)}
                    >
                      <option value="jumbo-hiace">TOYOTA</option>
                      <option value="kyc-ev">KYC</option>
                      <option value="dfsk-ev">DFSK</option>
                      <option value="foton-ev">FOTON</option>
                    </select>
                    <select className="filter-select" defaultValue="HIACE">
                      <option value="HIACE">HIACE (Jumbo)</option>
                      <option value="EV">EV COMMUTER</option>
                    </select>
                    <select className="filter-select" defaultValue="2013">
                      <option value="2013">2013 - Present</option>
                      <option value="2005">2005 - 2012</option>
                    </select>
                    <select className="filter-select" defaultValue="3.0L">
                      <option value="3.0L">3.0L / Diesel (5L / 2KD)</option>
                    </select>
                  </div>
                </div>

                {/* Stock / Delivery */}
                <div className="filter-group">
                  <h4 className="filter-group-title">Availability</h4>
                  <label className="filter-check-item delivery-pill-label">
                    <input
                      type="checkbox"
                      checked={availableOnly}
                      onChange={(e) => setAvailableOnly(e.target.checked)}
                    />
                    <span className="badge-delivery-tag">
                      <span className="delivery-icon">📦</span> In Stock Only
                    </span>
                  </label>
                </div>

                {/* Brand Filter */}
                {availableBrands.length > 0 && (
                  <div className="filter-group">
                    <h4 className="filter-group-title">Brand</h4>
                    <label className="filter-check-item">
                      <input
                        type="radio"
                        name="brand-filter"
                        checked={selectedBrand === 'all'}
                        onChange={() => setSelectedBrand('all')}
                      />
                      <span>All Brands</span>
                    </label>
                    {availableBrands.map(b => (
                      <label key={b.name} className="filter-check-item">
                        <input
                          type="radio"
                          name="brand-filter"
                          checked={selectedBrand === b.name}
                          onChange={() => setSelectedBrand(b.name)}
                        />
                        <span>{b.name} ({b.count})</span>
                      </label>
                    ))}
                  </div>
                )}

                {/* Category & Subcategories Navigation */}
                <div className="filter-group">
                  <h4 className="filter-group-title">Categories</h4>
                  <div className="sidebar-cat-list">
                    {CATEGORIES.map(cat => {
                      const isActive = cat.id === activeCategory.id;
                      const count = categoryCounts[cat.id] || 0;
                      return (
                        <div key={cat.id} className="sidebar-cat-item-group">
                          <button
                            onClick={() => handleOpenCategory(cat.id)}
                            className={`sidebar-cat-btn ${isActive ? 'active' : ''}`}
                          >
                            <span>{cat.name}</span>
                            <span className="sidebar-cat-count">({count})</span>
                          </button>

                          {isActive && cat.subcategories && (
                            <div className="sidebar-subcat-list">
                              <button
                                onClick={() => setSelectedSubcategory('all')}
                                className={`sidebar-subcat-btn ${selectedSubcategory === 'all' ? 'active' : ''}`}
                              >
                                All {cat.name}
                              </button>
                              {cat.subcategories.map(sub => (
                                <button
                                  key={sub}
                                  onClick={() => setSelectedSubcategory(sub)}
                                  className={`sidebar-subcat-btn ${selectedSubcategory === sub ? 'active' : ''}`}
                                >
                                  {sub}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <main className="boodmo-main-content">
              {/* Controls bar: Total parts, search, view toggle, sort */}
              <div className="boodmo-control-bar">
                <div className="control-bar-left">
                  <span className="boodmo-total-count">
                    Total <strong>{materials.length}</strong> parts
                  </span>
                </div>

                <div className="control-bar-center">
                  <div className="catalog-inline-search">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input
                      type="text"
                      placeholder={`Search parts in ${activeCategory.name}...`}
                      value={materialSearchText}
                      onChange={(e) => setMaterialSearchText(e.target.value)}
                    />
                    {materialSearchText && (
                      <button onClick={() => setMaterialSearchText('')} className="search-clear-btn">×</button>
                    )}
                  </div>
                </div>

                <div className="control-bar-right">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="boodmo-sort-select"
                  >
                    <option value="best-match">Best match</option>
                    <option value="name-asc">Name (A-Z)</option>
                    <option value="status">Availability</option>
                  </select>

                  {/* Grid vs Table View Switchers (Just like reference) */}
                  <div className="boodmo-view-toggle">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                      title="Grid View (with Product Images)"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="7" height="7"></rect>
                        <rect x="14" y="3" width="7" height="7"></rect>
                        <rect x="14" y="14" width="7" height="7"></rect>
                        <rect x="3" y="14" width="7" height="7"></rect>
                      </svg>
                    </button>
                    <button
                      onClick={() => setViewMode('table')}
                      className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                      title="Table / List View"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="8" y1="6" x2="21" y2="6"></line>
                        <line x1="8" y1="12" x2="21" y2="12"></line>
                        <line x1="8" y1="18" x2="21" y2="18"></line>
                        <line x1="3" y1="6" x2="3.01" y2="6"></line>
                        <line x1="3" y1="12" x2="3.01" y2="12"></line>
                        <line x1="3" y1="18" x2="3.01" y2="18"></line>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filter Chips */}
              <div className="boodmo-filter-chips">
                <span className="active-chip">
                  Vehicle: <strong>{activeVehicle.name.toUpperCase()}</strong>
                </span>
                <span className="active-chip">
                  Category: <strong>{activeCategory.name}</strong>
                </span>
                {selectedSubcategory !== 'all' && (
                  <span className="active-chip">
                    Subcategory: <strong>{selectedSubcategory}</strong>
                    <button onClick={() => setSelectedSubcategory('all')} className="chip-remove">×</button>
                  </span>
                )}
                {selectedOrigin !== 'all' && (
                  <span className="active-chip">
                    Origin: <strong>{selectedOrigin}</strong>
                    <button onClick={() => setSelectedOrigin('all')} className="chip-remove">×</button>
                  </span>
                )}
                {selectedBrand !== 'all' && (
                  <span className="active-chip">
                    Brand: <strong>{selectedBrand}</strong>
                    <button onClick={() => setSelectedBrand('all')} className="chip-remove">×</button>
                  </span>
                )}
                <button onClick={handleResetFilters} className="btn-reset-chips">
                  RESET FILTERS
                </button>
              </div>

              {/* Service Kit Offer Banner (Matches Reference Image Banner) */}
              <div className="boodmo-service-banner">
                <div className="service-banner-icon">🛠️</div>
                <div className="service-banner-text">
                  <strong>Service Kit for {activeVehicle.name.toUpperCase()}:</strong> OEM & Aftermarket components available in bulk.
                  <a
                    href={`https://wa.me/9779841553889?text=${encodeURIComponent(`Hello Sajesh International, I want to inquire about complete Service Kit for ${activeVehicle.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-banner-link"
                  >
                    Inquire Package Deal →
                  </a>
                </div>
              </div>

              {/* Section Subheading */}
              <div className="boodmo-section-heading">
                <h2>{selectedSubcategory !== 'all' ? selectedSubcategory : activeCategory.name}</h2>
              </div>

              {/* PRODUCTS DISPLAY: GRID VIEW WITH IMAGES (DEFAULT) */}
              {viewMode === 'grid' && materials.length > 0 && (
                <div className="boodmo-products-grid">
                  {materials.map(mat => {
                    const isAvailable = mat.status === 'Available';
                    const whatsAppUrl = getWhatsAppInquiryUrl(mat, activeVehicle.name);
                    const isCopied = copiedPartId === mat.id;

                    return (
                      <div key={mat.id} className="boodmo-product-card">
                        {/* Part Image Container */}
                        <div
                          className="boodmo-card-image-box"
                          onClick={() => setQuickViewPart(mat)}
                          role="button"
                          tabIndex={0}
                        >
                          {mat.image ? (
                            <img
                              src={mat.image}
                              alt={mat.cleanTitle || mat.partName}
                              loading="lazy"
                              className="boodmo-card-img"
                            />
                          ) : (
                            <div className="boodmo-card-img-placeholder">
                              <DummyPartPlaceholder categoryId={mat.categoryId} size={58} />
                            </div>
                          )}
                          <span className={`boodmo-origin-tag ${mat.origin === 'OEM' ? 'oem' : 'aftermarket'}`}>
                            {mat.origin}
                          </span>
                          {mat.partNumber && (
                            <span className="boodmo-partno-overlay">
                              #{mat.partNumber}
                            </span>
                          )}
                        </div>

                        {/* Part Card Details */}
                        <div className="boodmo-card-body">
                          <div className="boodmo-card-header">
                            <span className="boodmo-brand-name">{mat.brand}</span>
                            <span className={`boodmo-stock-status ${isAvailable ? 'available' : 'inquire'}`}>
                              ● {isAvailable ? 'In Stock' : 'Inquire'}
                            </span>
                          </div>

                          <h3
                            className="boodmo-card-title"
                            onClick={() => setQuickViewPart(mat)}
                          >
                            {mat.cleanTitle || mat.partName}
                          </h3>

                          {/* Fitment & Description */}
                          <div className="boodmo-card-desc">
                            {mat.description}
                          </div>

                          {/* Pricing & Inquiry Row */}
                          <div className="boodmo-card-price-row">
                            <div className="boodmo-price-info">
                              <span className="price-label">Price:</span>
                              <span className="price-val">Wholesale / Inquire</span>
                            </div>
                            <span className="boodmo-delivery-tag">
                              Banasthali Stock
                            </span>
                          </div>

                          {/* Card Action Buttons */}
                          <div className="boodmo-card-actions">
                            <a
                              href={whatsAppUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-boodmo-inquire"
                            >
                              <i className="fa-brands fa-whatsapp"></i> Inquire
                            </a>

                            <button
                              type="button"
                              onClick={() => handleCopyPartName(mat)}
                              className={`btn-boodmo-copy ${isCopied ? 'copied' : ''}`}
                              title="Copy part name"
                            >
                              {isCopied ? '✓' : 'Copy'}
                            </button>

                            <button
                              type="button"
                              onClick={() => setQuickViewPart(mat)}
                              className="btn-boodmo-quickview"
                              title="View details & specs"
                            >
                              🔍
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* PRODUCTS DISPLAY: TABLE VIEW (TOGGLED) */}
              {viewMode === 'table' && materials.length > 0 && (
                <div className="materials-table-wrapper">
                  <table className="materials-table">
                    <thead>
                      <tr>
                        <th style={{ width: '80px' }}>Image</th>
                        <th>Item Details / Part Name</th>
                        <th>Specification / Position</th>
                        <th>Brand & Origin</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {materials.map((mat) => {
                        const isAvailable = mat.status === 'Available';
                        const whatsAppUrl = getWhatsAppInquiryUrl(mat, activeVehicle.name);

                        return (
                          <tr key={mat.id} className="materials-table-row">
                            <td className="mat-cell-img">
                              {mat.image ? (
                                <img
                                  src={mat.image}
                                  alt={mat.partName}
                                  className="table-thumb-img"
                                  onClick={() => setQuickViewPart(mat)}
                                />
                              ) : (
                                <div className="table-thumb-placeholder" onClick={() => setQuickViewPart(mat)}>
                                  <CategoryIcon categoryId={mat.categoryId} size={28} />
                                </div>
                              )}
                            </td>

                            <td className="mat-cell-name">
                              <div className="mat-part-title" onClick={() => setQuickViewPart(mat)}>
                                {mat.cleanTitle || mat.partName}
                              </div>
                              {mat.partNumber && (
                                <div className="mat-part-number">
                                  Part #: <code>{mat.partNumber}</code>
                                </div>
                              )}
                              <div className="mat-source-product">
                                Group: {mat.subcategory}
                              </div>
                            </td>

                            <td className="mat-cell-desc">
                              <span className="mat-spec-tag">{mat.description}</span>
                            </td>

                            <td className="mat-cell-brand">
                              <span className="mat-brand-tag">{mat.brand}</span>
                              <span className={`mat-origin-badge ${mat.origin === 'OEM' ? 'oem' : 'aftermarket'}`}>
                                {mat.origin}
                              </span>
                            </td>

                            <td className="mat-cell-status">
                              <span className={`mat-status-pill ${isAvailable ? 'available' : 'inquire'}`}>
                                <span className="mat-status-dot"></span>
                                {isAvailable ? 'AVAILABLE' : 'INQUIRE'}
                              </span>
                            </td>

                            <td className="mat-cell-actions">
                              <div className="mat-action-buttons">
                                <a
                                  href={whatsAppUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-inquire-whatsapp"
                                >
                                  <i className="fa-brands fa-whatsapp"></i> Inquire
                                </a>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Empty Results State */}
              {materials.length === 0 && (
                <div className="materials-empty-state">
                  <div className="materials-empty-icon">🔍</div>
                  <h3>No parts found matching your filters</h3>
                  <p>
                    Try resetting filters or searching with a different part name or OEM code.
                  </p>
                  <div className="materials-empty-actions">
                    <button onClick={handleResetFilters} className="btn-secondary">
                      Reset All Filters
                    </button>
                    <Link to="/contact" className="btn-primary" style={{ width: 'auto' }}>
                      Inquire for Custom Order →
                    </Link>
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      ) : null}

      {/* QUICK VIEW PART MODAL */}
      {quickViewPart && (
        <div className="part-modal-overlay" onClick={() => setQuickViewPart(null)}>
          <div className="part-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="part-modal-close" onClick={() => setQuickViewPart(null)}>×</button>

            <div className="part-modal-grid">
              <div className="part-modal-image-col">
                {quickViewPart.image ? (
                  <img src={quickViewPart.image} alt={quickViewPart.partName} className="part-modal-img" />
                ) : (
                  <div className="part-modal-img-placeholder">
                    <DummyPartPlaceholder categoryId={quickViewPart.categoryId} size={80} label="Dummy Image • Upload Later" />
                  </div>
                )}
                <span className={`modal-origin-badge ${quickViewPart.origin === 'OEM' ? 'oem' : 'aftermarket'}`}>
                  {quickViewPart.origin} Certified
                </span>
              </div>

              <div className="part-modal-info-col">
                <div className="modal-category-crumb">
                  {activeVehicle.name} • {quickViewPart.categoryName} • {quickViewPart.subcategory}
                </div>

                <h2 className="part-modal-title">{quickViewPart.cleanTitle || quickViewPart.partName}</h2>

                {quickViewPart.partNumber && (
                  <div className="part-modal-code">
                    OEM Part #: <code>{quickViewPart.partNumber}</code>
                  </div>
                )}

                <div className="part-modal-specs">
                  <div className="modal-spec-row">
                    <span className="spec-label">Brand:</span>
                    <span className="spec-value">{quickViewPart.brand}</span>
                  </div>
                  <div className="modal-spec-row">
                    <span className="spec-label">Origin:</span>
                    <span className="spec-value">{quickViewPart.origin}</span>
                  </div>
                  <div className="modal-spec-row">
                    <span className="spec-label">Fitment:</span>
                    <span className="spec-value">{activeVehicle.name} (3.0L / Diesel / 2KD / 5L)</span>
                  </div>
                  <div className="modal-spec-row">
                    <span className="spec-label">Description:</span>
                    <span className="spec-value">{quickViewPart.description}</span>
                  </div>
                  <div className="modal-spec-row">
                    <span className="spec-label">Stock Status:</span>
                    <span className="spec-value text-success">
                      ● {quickViewPart.status === 'Available' ? 'In Stock (Banasthali Warehouse)' : 'Special Order Upon Request'}
                    </span>
                  </div>
                </div>

                <div className="part-modal-actions">
                  <a
                    href={getWhatsAppInquiryUrl(quickViewPart, activeVehicle.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-modal-whatsapp"
                  >
                    <i className="fa-brands fa-whatsapp"></i> Inquire Price & Availability
                  </a>
                  <a
                    href="tel:9841553889"
                    className="btn-modal-call"
                  >
                    📞 Call 9841553889
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
