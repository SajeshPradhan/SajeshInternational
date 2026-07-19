export default function ContactUs() {
  return (
    <div>
      <div className="page-header">
        <h1>Contact Us</h1>
        <p className="page-subtitle">Get in touch for wholesale and retail inquiries.</p>
      </div>
      
      <div className="info-card">
        <h3>Contact Details</h3>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          <li>
            <strong>Company name:</strong> Sajesh International
          </li>
          <li>
            <strong>Address:</strong> Bagmati Province, Banasthali, Kathmandu, Nepal
          </li>
          <li>
            <strong>Contact No:</strong> +977 9851098055 / +977 9841553889
          </li>
          <li>
            <strong>P.O.Box No:</strong> 5767
          </li>
          <li>
            <strong>WeChat:</strong> Surendra-Pradhan
          </li>
          <li>
            <strong>WhatsApp / Viber:</strong> +977 9851098055
          </li>
          <li>
            <strong>Email:</strong> suren@sajeshintl.com.np, spdn@sajeshintl.com.np
          </li>
        </ul>
      </div>
      
      <div className="info-card" style={{ marginTop: '2rem' }}>
        <h3>Location</h3>
        <div style={{ marginTop: '1rem', borderRadius: '16px', overflow: 'hidden' }}>
          <iframe 
            loading="lazy"
            src="https://maps.google.com/maps?q=Kathmandu%20Banasthali&t=m&z=12&output=embed&iwloc=near"
            title="Kathmandu Banasthali"
            aria-label="Kathmandu Banasthali"
            style={{ width: '100%', height: '300px', border: 'none' }}
          ></iframe>
        </div>
      </div>
    </div>
  );
}
