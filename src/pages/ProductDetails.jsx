import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import data from '../data.json';
import { getMaterials, getWhatsAppInquiryUrl } from '../data/materialsData';
import { DummyPartPlaceholder } from '../components/CategoryIcons';

export default function ProductDetails() {
  const { slug } = useParams();
  const materials = useMemo(() => getMaterials(), []);

  const material = materials.find(m => m.id === slug);
  const legacyProduct = !material ? data.products.find(p => p.slug === slug) : null;

  if (!material && !legacyProduct) {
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

  if (material) {
    const whatsAppUrl = getWhatsAppInquiryUrl(material, 'Toyota Hiace 3.0L');
    return (
      <div className="product-details-page">
        <Link to={`/products?category=${material.categoryId}`} className="back-link">
          ← Back to {material.categoryName}
        </Link>

        <div className="product-details-container">
          <div className="product-details-image">
            {material.image ? (
              <img src={material.image} alt={material.partName} />
            ) : (
              <div className="placeholder" style={{ width: '100%', height: '100%' }}>
                <DummyPartPlaceholder categoryId={material.categoryId} size={96} label="Dummy Image • Upload Later" />
              </div>
            )}
          </div>

          <div className="product-details-info">
            <div className="meta-info">
              <span className="category-tag">{material.categoryName}</span>
              <span className="rating-tag">{material.origin} • {material.subcategory}</span>
            </div>

            <h1>{material.partName}</h1>
            <p className="price-tag">
              {material.partNumber ? `Part No: ${material.partNumber}` : 'Contact for Wholesale Pricing'}
            </p>

            <div className="specs-box">
              <div className="spec-item">
                <span className="spec-label">Category</span>
                <span className="spec-value">{material.categoryName}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Sub-Category</span>
                <span className="spec-value">{material.subcategory}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Part No.</span>
                <span className="spec-value">{material.partNumber || 'Inquire with Part Name'}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Brand / Origin</span>
                <span className="spec-value">{material.brand} ({material.origin})</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Availability</span>
                <span className="spec-value text-success">
                  {material.status === 'Available' ? 'In Stock (Banasthali Warehouse)' : 'Inquire'}
                </span>
              </div>
            </div>

            <h3>Description & Fitment</h3>
            <div className="description-content">
              <p>{material.description}</p>
            </div>

            <div className="actions" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ width: 'auto', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <i className="fa-brands fa-whatsapp"></i> Inquire on WhatsApp
              </a>
              <a
                href="tel:9841553889"
                className="btn-secondary"
                style={{ width: 'auto' }}
              >
                Call 9841553889
              </a>
            </div>
          </div>
        </div>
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
          {legacyProduct.imageUrl ? (
            <img src={legacyProduct.imageUrl} alt={legacyProduct.name} />
          ) : (
            <div className="placeholder" style={{ width: '100%', height: '100%' }}>
              <DummyPartPlaceholder categoryId="genuine-items" size={96} label="Dummy Image • Upload Later" />
            </div>
          )}
        </div>

        <div className="product-details-info">
          <div className="meta-info">
            <span className="category-tag">{legacyProduct.category}</span>
            <span className="rating-tag">OEM / Genuine</span>
          </div>

          <h1>{legacyProduct.name}</h1>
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
            dangerouslySetInnerHTML={{ __html: legacyProduct.description || 'Premium automobile part guaranteed for quality and durability.' }}
          />

          <div className="actions">
            <Link to="/contact" className="btn-primary">Inquire Now</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
