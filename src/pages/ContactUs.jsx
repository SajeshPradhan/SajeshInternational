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
            <strong>WhatsApp / Viber:</strong> +977 9841553889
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
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.3828841314644!2d85.29223617570038!3d27.721332024873746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198d097750c1%3A0xeb8c24ee0f57a54a!2sSajesh%20International!5e1!3m2!1sen!2snp!4v1794996829120!5m2!1sen!2snp"
            title="Sajesh International"
            aria-label="Sajesh International"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ width: '100%', height: '300px', border: 'none' }}
          ></iframe>
        </div>
      </div>
    </div>
  );
}
