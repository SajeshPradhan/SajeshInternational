import { Link } from 'react-router-dom';
import { vehicles } from '../data/vehicleData';

export default function Vehicles() {
  return (
    <div>
      <div className="page-header">
        <h1>Browse by Vehicle</h1>
        <p className="page-subtitle">
          Select your vehicle to find compatible parts from our catalog.
        </p>
      </div>

      <div className="vehicles-grid">
        {vehicles.map(vehicle => (
          <Link
            key={vehicle.id}
            to={`/vehicles/${vehicle.id}`}
            className="vehicle-card"
            style={{ '--vehicle-color': vehicle.color, '--vehicle-accent': vehicle.accentColor }}
          >
            <div className="vehicle-card-image" style={{ background: vehicle.color }}>
              <img src={vehicle.image} alt={vehicle.name} />
              <div className="vehicle-card-overlay">
                <span className="vehicle-brand-badge" style={{ background: vehicle.accentColor }}>
                  {vehicle.brandLogo}
                </span>
              </div>
            </div>
            <div className="vehicle-card-body">
              <h2 className="vehicle-card-name">{vehicle.name}</h2>
              <p className="vehicle-card-subtitle">{vehicle.subtitle}</p>
              <p className="vehicle-card-desc">{vehicle.description}</p>
              <div className="vehicle-card-cta" style={{ color: vehicle.accentColor }}>
                View Compatible Parts →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
