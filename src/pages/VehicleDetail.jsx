import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

/**
 * Redirects or forwards /vehicles/:vehicleId to the comprehensive category browser /vehicles?vehicle=:vehicleId
 */
export default function VehicleDetail() {
  const { vehicleId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    navigate(`/vehicles?vehicle=${vehicleId || 'jumbo-hiace'}`, { replace: true });
  }, [vehicleId, navigate]);

  return null;
}
