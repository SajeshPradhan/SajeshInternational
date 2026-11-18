// Vehicle definitions for the "By Vehicle" browser
// Keywords are searched case-insensitively in product names and descriptions

export const vehicles = [
  {
    id: 'jumbo-hiace',
    name: 'Toyota Hiace 3.0L',
    shortName: 'Toyota Hiace',
    subtitle: 'Toyota Hiace Jumbo (2KD / 5L / 3.0L)',
    description: 'Complete genuine & aftermarket spare parts catalog for the Toyota Hiace 3.0L Jumbo. Includes body & glass, filters, brake system, suspension, hubs, engine and genuine items.',
    color: '#E8F4F7',
    accentColor: '#0284c7',
    brandLogo: 'Toyota',
    keywords: ['JAMBO', 'HIACE', 'JUMBO HIACE', '2KD', '5L', 'RH200', 'RZH104', '3.0L'],
  },
  {
    id: 'kyc-ev',
    name: 'KYC EV',
    shortName: 'KYC EV',
    subtitle: 'KYC Electric Vehicle (V5 / V7)',
    description: 'Complete spare parts catalog for KYC electric vehicles including brake, suspension, body parts, and more.',
    color: '#E8F7EE',
    accentColor: '#2E7D32',
    brandLogo: 'KYC',
    keywords: ['KYC'],
  },
  {
    id: 'dfsk-ev',
    name: 'DFSK EV',
    shortName: 'DFSK EV',
    subtitle: 'DFSK EC36 Electric Vehicle',
    description: 'Genuine and compatible spare parts for DFSK EV (EC36) including hub bearing, brake system, lights, and suspension.',
    color: '#FFF3E0',
    accentColor: '#E65100',
    brandLogo: 'DFSK',
    keywords: ['DFSK'],
  },
  {
    id: 'foton-ev',
    name: 'FOTON EV',
    shortName: 'FOTON EV',
    subtitle: 'FOTON Electric Vehicle',
    description: 'High-quality spare parts for FOTON EV vehicles including brakes, shock absorbers, lights, and suspension components.',
    color: '#EDE7F6',
    accentColor: '#4527A0',
    brandLogo: 'FOTON',
    keywords: ['FOTON'],
  },
];

// Returns all products from data.json that match a given vehicle's keywords
// Searches both product name and raw description HTML
export function getProductsForVehicle(vehicleId, allProducts) {
  const vehicle = vehicles.find(v => v.id === vehicleId);
  if (!vehicle) return [];

  return allProducts.filter(product => {
    const searchText = (product.name + ' ' + (product.description || '')).toUpperCase();
    return vehicle.keywords.some(keyword => searchText.includes(keyword.toUpperCase()));
  });
}
