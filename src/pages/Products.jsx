import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES, getMaterials, getCategoryCounts, getWhatsAppInquiryUrl } from '../data/materialsData';
import { DummyPartPlaceholder } from '../components/CategoryIcons';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');

  const allMaterials = useMemo(() => getMaterials(), []);
  const categoryCounts = useMemo(() => getCategoryCounts('all'), []);

  const activeCategory = useMemo(() => {
    if (categoryParam === 'all') return 'all';
    const match = CATEGORIES.find(
      c => c.id === categoryParam || c.name.toLowerCase() === categoryParam.toLowerCase()
    );
    return match ? match.id : 'all';
  }, [categoryParam]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  const handleSelectCategory = (catId) => {
    const params = new URLSearchParams(searchParams);
    if (catId === 'all') {
      params.delete('category');
    } else {
      params.set('category', catId);
    }
    setSearchParams(params);
  };

  const filteredProducts = useMemo(() => {
    return allMaterials.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.categoryId === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.partName.toLowerCase().includes(q) ||
        (item.partNumber && item.partNumber.toLowerCase().includes(q)) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [allMaterials, activeCategory, searchQuery]);

  const activeCategoryObj = CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div>
      <div className="page-header" style={{ textAlign: 'left' }}>
        <h1>{activeCategoryObj ? activeCategoryObj.name : 'Parts Catalog'}</h1>
        <p className="page-subtitle">
          {activeCategoryObj
            ? activeCategoryObj.description
            : `Browse all ${allMaterials.length} Toyota Hiace spare parts organized by category.`}
        </p>
      </div>

      {/* Browse by Vehicle Shortcut */}
      <div className="vehicle-shortcut-bar">
        <span className="vehicle-shortcut-label">Browse by Vehicle:</span>
        <Link to="/vehicles?vehicle=jumbo-hiace" className="vehicle-shortcut-chip">Toyota Hiace 3.0L</Link>
        <Link to="/vehicles?vehicle=kyc-ev" className="vehicle-shortcut-chip">KYC EV</Link>
        <Link to="/vehicles?vehicle=dfsk-ev" className="vehicle-shortcut-chip">DFSK EV</Link>
        <Link to="/vehicles?vehicle=foton-ev" className="vehicle-shortcut-chip">FOTON EV</Link>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search by part name, part number (e.g. RK 61014, 04495-35250, 54KWH02)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Category Chips matching Sajesh_Hiace_latest.xlsx */}
      <div className="category-scroller">
        <button
          className={`category-chip ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => handleSelectCategory('all')}
        >
          All Parts ({allMaterials.length})
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`category-chip ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => handleSelectCategory(cat.id)}
          >
            {cat.name} ({categoryCounts[cat.id] || 0})
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(item => {
            const isAvailable = item.status === 'Available';
            return (
              <div key={item.id} className="product-card">
                <Link to={`/products/${item.id}`} className="product-image-container" style={{ textDecoration: 'none' }}>
                  {item.image ? (
                    <img src={item.image} alt={item.partName} className="product-image" />
                  ) : (
                    <DummyPartPlaceholder categoryId={item.categoryId} size={64} compact />
                  )}
                </Link>

                <div className="product-meta">
                  <span className={`boodmo-stock-status ${isAvailable ? 'available' : 'inquire'}`}>
                    ● {isAvailable ? 'In Stock' : 'Inquire'}
                  </span>
                </div>

                <Link to={`/products/${item.id}`} className="product-title" style={{ textDecoration: 'none', color: 'inherit' }}>
                  {item.partName}
                </Link>

                {item.partNumber && (
                  <div className="boodmo-card-partno">
                    Part No: <span>{item.partNumber}</span>
                  </div>
                )}

                <div className="product-footer" style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
                  <a
                    href={getWhatsAppInquiryUrl(item, 'Toyota Hiace 3.0L')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-boodmo-inquire"
                    style={{ width: '100%' }}
                  >
                    <i className="fa-brands fa-whatsapp"></i> Inquire
                  </a>
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ padding: '2rem', textAlign: 'center', gridColumn: '1 / -1' }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)' }}>
              No products found matching your search.
            </p>
            <button
              className="btn-primary"
              style={{ width: 'auto', marginTop: '1rem' }}
              onClick={() => {
                setSearchQuery('');
                handleSelectCategory('all');
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
