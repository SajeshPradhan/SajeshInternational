export const CATEGORIES = [
  {
    id: 'body-glass',
    name: 'Body & Glass',
    description: 'Windshields, window glasses, rear glasses, headlights, tail lamps, mirrors, doors, bumpers, show grills & body panels.',
    badge: 'Exterior & Vision',
    subcategories: ['Windshields & Front Glass', 'Side Window Glass', 'Rear Back Glass', 'Lights & Mirrors', 'Bumpers & Body Panels']
  },
  {
    id: 'filters',
    name: 'Filters',
    description: 'Air filters, cabin A/C filters, fuel filters, oil filters, element sub-assemblies & air intake boxes.',
    badge: 'Filtration',
    subcategories: ['Air Filters', 'Cabin A/C Filters', 'Fuel & Oil Filters', 'Filter Sub-Assemblies']
  },
  {
    id: 'brake-system',
    name: 'Brake System',
    description: 'Brake pads, rear brake shoes, front rotor discs, brake drums, calipers, wheel cylinders & master cylinders.',
    badge: 'Safety & Braking',
    subcategories: ['Brake Pads & Shoes', 'Rotor Discs & Drums', 'Brake Cylinders & Hydraulics']
  },
  {
    id: 'suspension-steering',
    name: 'Suspension & Steering',
    description: 'Front & rear shock absorbers, stabilizer bars, lower & upper control arms, tie rod ends, rack ends & rubber bushes.',
    badge: 'Ride & Handling',
    subcategories: ['Shock Absorbers', 'Control Arms & Links', 'Stabilizer Bars & Bushings', 'Steering & Tie Rods']
  },
  {
    id: 'wheels-bearings',
    name: 'Wheels, Hubs & Bearings',
    description: 'Front & rear hub assemblies, wheel bearings, axle bearings, wheel discs, wheel nuts & hub studs.',
    badge: 'Drivetrain & Hubs',
    subcategories: ['Hub Assemblies', 'Wheel & Axle Bearings', 'Wheel Discs & Accessories']
  },
  {
    id: 'engine-transmission',
    name: 'Engine & Transmission',
    description: 'Cylinder heads, timing belts, alternators, gearbox assemblies, head gaskets, turbos, clutch discs & power pumps.',
    badge: 'Powertrain',
    subcategories: ['Timing & Drive Belts', 'Cylinder Heads & Gaskets', 'Alternators & Pumps', 'Gearbox & Transmission']
  },
  {
    id: 'genuine-items',
    name: 'Genuine Items',
    description: '100% Certified Toyota Genuine Parts, OEM Taiho bearings, genuine oil seals, timing belts, universal kits & thrust washers.',
    badge: 'OEM Certified',
    subcategories: ['Toyota Genuine Belts & Seals', 'Genuine Taiho Bearings', 'Engine Overhaul & Universal Kits']
  }
];

/**
 * Clean Dummy Spare Parts Inventory
 * Ready to be populated with real products from Products_Inventory_Template.xlsx / CSV
 */
export const DUMMY_MATERIALS = [
  // --- BRAKE SYSTEM ---
  {
    id: 'mat-1',
    partName: 'Front Brake Pad Set',
    cleanTitle: 'Front Brake Pad Set (Hiace 3.0L / 5L)',
    partNumber: '04465-26420',
    description: 'Front Axle / Disc Brake (2KD / 5L / 3.0L)',
    status: 'Available',
    categoryId: 'brake-system',
    categoryName: 'Brake System',
    subcategory: 'Brake Pads & Shoes',
    brand: 'SNB Brand',
    origin: 'Aftermarket',
    vehicles: ['jumbo-hiace', 'universal'],
    sourceProduct: 'Brake Pad and Brake Shoe Set',
    image: null,
    price: 'NPR 2,450'
  },
  {
    id: 'mat-2',
    partName: 'Rear Brake Shoe Set',
    cleanTitle: 'Rear Brake Shoe Set (Hiace 3.0L)',
    partNumber: '04495-26240',
    description: 'Rear Axle / Heavy Duty Drum Brake',
    status: 'Available',
    categoryId: 'brake-system',
    categoryName: 'Brake System',
    subcategory: 'Brake Pads & Shoes',
    brand: 'Toyota Genuine',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Brake Pad and Brake Shoe Set',
    image: null,
    price: 'NPR 3,200'
  },
  {
    id: 'mat-3',
    partName: 'Front Ventilated Rotor Disc',
    cleanTitle: 'Front Ventilated Brake Rotor Disc',
    partNumber: '43512-26130',
    description: 'Front Axle Coated Disc Rotor (Toyota Hiace)',
    status: 'Available',
    categoryId: 'brake-system',
    categoryName: 'Brake System',
    subcategory: 'Rotor Discs & Drums',
    brand: 'OEM Certified',
    origin: 'Aftermarket',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Brake Pad and Brake Shoe Set',
    image: null,
    price: 'NPR 3,800'
  },

  // --- FILTERS ---
  {
    id: 'mat-4',
    partName: 'Air Filter Element Sub-Assy',
    cleanTitle: 'Engine Air Filter Element Sub-Assy',
    partNumber: '17801-30070',
    description: 'Engine Air Intake (Toyota 2KD / 5L Diesel)',
    status: 'Available',
    categoryId: 'filters',
    categoryName: 'Filters',
    subcategory: 'Air Filters',
    brand: 'Toyota Genuine',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Air Filter & Cabin A/C Filter',
    image: null,
    price: 'NPR 1,650'
  },
  {
    id: 'mat-5',
    partName: 'Cabin A/C Air Filter',
    cleanTitle: 'Cabin A/C Clean Air Filter',
    partNumber: '87139-30040',
    description: 'Dashboard A/C Blower Box Assembly',
    status: 'Available',
    categoryId: 'filters',
    categoryName: 'Filters',
    subcategory: 'Cabin A/C Filters',
    brand: 'OEM Certified',
    origin: 'Aftermarket',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Air Filter & Cabin A/C Filter',
    image: null,
    price: 'NPR 950'
  },
  {
    id: 'mat-6',
    partName: 'Diesel Fuel Filter Cartridge',
    cleanTitle: 'Hiace Diesel Fuel Filter Element',
    partNumber: '23390-YZZA1',
    description: 'Diesel Fuel Water Separator Filter',
    status: 'Available',
    categoryId: 'filters',
    categoryName: 'Filters',
    subcategory: 'Fuel & Oil Filters',
    brand: 'Toyota Genuine',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Air Filter & Cabin A/C Filter',
    image: null,
    price: 'NPR 1,250'
  },

  // --- SUSPENSION & STEERING ---
  {
    id: 'mat-7',
    partName: 'Front Shock Absorber Strut',
    cleanTitle: 'Front Gas Shock Absorber (KYB)',
    partNumber: '344203',
    description: 'Front Left / Right Heavy Duty Gas Pressurized',
    status: 'Available',
    categoryId: 'suspension-steering',
    categoryName: 'Suspension & Steering',
    subcategory: 'Shock Absorbers',
    brand: 'KYB Japan',
    origin: 'Aftermarket',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Heavy Duty Shock Absorber',
    image: null,
    price: 'NPR 3,800'
  },
  {
    id: 'mat-8',
    partName: 'Rear Shock Absorber',
    cleanTitle: 'Rear Heavy Duty Gas Shock Absorber',
    partNumber: '344100',
    description: 'Rear Axle Heavy Load / Commercial Transport',
    status: 'Available',
    categoryId: 'suspension-steering',
    categoryName: 'Suspension & Steering',
    subcategory: 'Shock Absorbers',
    brand: 'KYB Japan',
    origin: 'Aftermarket',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Heavy Duty Shock Absorber',
    image: null,
    price: 'NPR 3,600'
  },
  {
    id: 'mat-9',
    partName: 'Lower Control Arm Bushing & Ball Joint',
    cleanTitle: 'Front Suspension Lower Control Arm (LH / RH)',
    partNumber: '48068-26140',
    description: 'Front Suspension Arm with Pre-fitted Bushings',
    status: 'Available',
    categoryId: 'suspension-steering',
    categoryName: 'Suspension & Steering',
    subcategory: 'Control Arms & Links',
    brand: '555 Japan',
    origin: 'Aftermarket',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Heavy Duty Shock Absorber',
    image: null,
    price: 'NPR 4,200'
  },

  // --- WHEELS, HUBS & BEARINGS ---
  {
    id: 'mat-10',
    partName: 'Front Wheel Hub & Bearing Assembly',
    cleanTitle: 'Front Hub Assembly with Bearing (5L / 2KD)',
    partNumber: '43502-26040',
    description: 'Complete front wheel hub assembly with pressed bearing',
    status: 'Available',
    categoryId: 'wheels-bearings',
    categoryName: 'Wheels, Hubs & Bearings',
    subcategory: 'Hub Assemblies',
    brand: 'Taiho Japan',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Hub Assembly & Wheel Bearings',
    image: null,
    price: 'NPR 4,500'
  },
  {
    id: 'mat-11',
    partName: 'Rear Axle Roller Bearing',
    cleanTitle: 'Rear Wheel Axle Roller Bearing',
    partNumber: '90363-40068',
    description: 'Rear Axle Shaft Precision High Load Bearing',
    status: 'Available',
    categoryId: 'wheels-bearings',
    categoryName: 'Wheels, Hubs & Bearings',
    subcategory: 'Wheel & Axle Bearings',
    brand: 'Toyota Genuine',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Hub Assembly & Wheel Bearings',
    image: null,
    price: 'NPR 2,100'
  },
  {
    id: 'mat-12',
    partName: 'Steel Wheel Disc (15x6J)',
    cleanTitle: 'Hiace Heavy Duty Wheel Rim Disc 15x6J',
    partNumber: '42611-26210',
    description: 'OEM Spec 6-Hole 15-inch Heavy Duty Steel Rim',
    status: 'Available',
    categoryId: 'wheels-bearings',
    categoryName: 'Wheels, Hubs & Bearings',
    subcategory: 'Wheel Discs & Accessories',
    brand: 'OEM Certified',
    origin: 'Aftermarket',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Hub Assembly & Wheel Bearings',
    image: null,
    price: 'NPR 5,800'
  },

  // --- ENGINE & TRANSMISSION ---
  {
    id: 'mat-13',
    partName: 'Engine Timing Belt (1KD / 2KD / 5L)',
    cleanTitle: 'Camshaft Engine Timing Belt 97RU25',
    partNumber: '13568-39016',
    description: 'OEM heat-resistant HNBR rubber timing belt',
    status: 'Available',
    categoryId: 'engine-transmission',
    categoryName: 'Engine & Transmission',
    subcategory: 'Timing & Drive Belts',
    brand: 'Toyota Genuine',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Engine & Transmission Components',
    image: null,
    price: 'NPR 2,850'
  },
  {
    id: 'mat-14',
    partName: 'Cylinder Head Gasket (5L / 3.0L)',
    cleanTitle: 'Multi-Layer Steel Cylinder Head Gasket',
    partNumber: '11115-54130',
    description: 'Toyota 5L 3.0L Diesel Multi-Layer Steel Head Gasket',
    status: 'Available',
    categoryId: 'engine-transmission',
    categoryName: 'Engine & Transmission',
    subcategory: 'Cylinder Heads & Gaskets',
    brand: 'Toyota Genuine',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Engine & Transmission Components',
    image: null,
    price: 'NPR 3,400'
  },
  {
    id: 'mat-15',
    partName: 'Heavy Duty Alternator Assembly (5L / 2KD)',
    cleanTitle: '12V 80A Commercial Alternator Assembly',
    partNumber: '27060-54210',
    description: '12V 80A Alternator with Vacuum Pump',
    status: 'Available',
    categoryId: 'engine-transmission',
    categoryName: 'Engine & Transmission',
    subcategory: 'Alternators & Pumps',
    brand: 'OEM Certified',
    origin: 'Aftermarket',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Engine & Transmission Components',
    image: null,
    price: 'NPR 11,500'
  },

  // --- BODY & GLASS ---
  {
    id: 'mat-16',
    partName: 'Front Windshield Glass (Laminated)',
    cleanTitle: 'Hiace Front Windscreen Laminated Safety Glass',
    partNumber: '56111-26010',
    description: 'Shatterproof dual-layer laminated safety windshield',
    status: 'Available',
    categoryId: 'body-glass',
    categoryName: 'Body & Glass',
    subcategory: 'Windshields & Front Glass',
    brand: 'OEM Certified',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Automotive Safety Glass & Windshield',
    image: null,
    price: 'NPR 7,500'
  },
  {
    id: 'mat-17',
    partName: 'Headlight Assembly (Left Hand LH)',
    cleanTitle: 'Clear Crystal Headlight Assembly (LH)',
    partNumber: '81150-26180',
    description: 'Front Left Side Crystal Lens Headlamp',
    status: 'Available',
    categoryId: 'body-glass',
    categoryName: 'Body & Glass',
    subcategory: 'Lights & Mirrors',
    brand: 'OEM Certified',
    origin: 'Aftermarket',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Automotive Safety Glass & Windshield',
    image: null,
    price: 'NPR 4,200'
  },
  {
    id: 'mat-18',
    partName: 'Side Sliding Window Glass',
    cleanTitle: 'Hiace Middle Passenger Sliding Window Glass',
    partNumber: '68112-26140',
    description: 'Tempered tinted side passenger sliding glass',
    status: 'Available',
    categoryId: 'body-glass',
    categoryName: 'Body & Glass',
    subcategory: 'Side Window Glass',
    brand: 'OEM Certified',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Automotive Safety Glass & Windshield',
    image: null,
    price: 'NPR 3,200'
  },

  // --- GENUINE ITEMS ---
  {
    id: 'mat-19',
    partName: 'Toyota Genuine Universal Joint Kit',
    cleanTitle: 'Driveshaft Universal Joint Kit (Genuine Boxed)',
    partNumber: '04371-60071',
    description: 'Rear propeller driveshaft spider universal joint kit',
    status: 'Available',
    categoryId: 'genuine-items',
    categoryName: 'Genuine Items',
    subcategory: 'Engine Overhaul & Universal Kits',
    brand: 'Toyota Genuine',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Toyota Genuine Spare Parts',
    image: null,
    price: 'NPR 2,600'
  },
  {
    id: 'mat-20',
    partName: 'Toyota Genuine Crankshaft Oil Seal',
    cleanTitle: 'Front / Rear Crankshaft Viton Oil Seal',
    partNumber: '90311-32019',
    description: 'High temperature viton genuine oil seal',
    status: 'Available',
    categoryId: 'genuine-items',
    categoryName: 'Genuine Items',
    subcategory: 'Toyota Genuine Belts & Seals',
    brand: 'Toyota Genuine',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Toyota Genuine Spare Parts',
    image: null,
    price: 'NPR 850'
  },
  {
    id: 'mat-21',
    partName: 'Connecting Rod Bearing Set (Taiho)',
    cleanTitle: 'Taiho Connecting Rod Bearings (STD)',
    partNumber: 'R720A1-STD',
    description: 'Made in Japan Taiho Standard Connecting Bearings',
    status: 'Available',
    categoryId: 'genuine-items',
    categoryName: 'Genuine Items',
    subcategory: 'Genuine Taiho Bearings',
    brand: 'Taiho Japan',
    origin: 'OEM',
    vehicles: ['jumbo-hiace'],
    sourceProduct: 'Toyota Genuine Spare Parts',
    image: null,
    price: 'NPR 3,100'
  },

  // --- ELECTRIC VEHICLES (EV) DUMMY SPARE PARTS ---
  {
    id: 'mat-22',
    partName: 'Front Brake Pad (KYC EV)',
    cleanTitle: 'KYC Electric Van Front Caliper Brake Pad Set',
    partNumber: 'KYC-BP-01',
    description: 'High-friction brake pads for KYC Electric Cargo / Van',
    status: 'Available',
    categoryId: 'brake-system',
    categoryName: 'Brake System',
    subcategory: 'Brake Pads & Shoes',
    brand: 'KYC OEM',
    origin: 'OEM',
    vehicles: ['kyc-ev'],
    sourceProduct: 'Electric Vehicle (EV) Spare Parts',
    image: null,
    price: 'NPR 2,200'
  },
  {
    id: 'mat-23',
    partName: 'Front Shock Absorber Strut (KYC EV)',
    cleanTitle: 'KYC EV Front Suspension Gas Strut',
    partNumber: 'KYC-SA-01',
    description: 'Front McPherson strut for KYC Electric Vehicle',
    status: 'Available',
    categoryId: 'suspension-steering',
    categoryName: 'Suspension & Steering',
    subcategory: 'Shock Absorbers',
    brand: 'KYC OEM',
    origin: 'OEM',
    vehicles: ['kyc-ev'],
    sourceProduct: 'Electric Vehicle (EV) Spare Parts',
    image: null,
    price: 'NPR 3,900'
  },
  {
    id: 'mat-24',
    partName: 'Front Brake Rotor Disc (DFSK EC36)',
    cleanTitle: 'DFSK EC36 EV Front Vented Rotor Disc',
    partNumber: 'DFSK-RD-01',
    description: 'Ventilated disc brake rotor for DFSK EC36 electric van',
    status: 'Available',
    categoryId: 'brake-system',
    categoryName: 'Brake System',
    subcategory: 'Rotor Discs & Drums',
    brand: 'DFSK OEM',
    origin: 'OEM',
    vehicles: ['dfsk-ev'],
    sourceProduct: 'Electric Vehicle (EV) Spare Parts',
    image: null,
    price: 'NPR 2,900'
  },
  {
    id: 'mat-25',
    partName: 'Rear Brake Shoe Set (DFSK EC36)',
    cleanTitle: 'DFSK EC36 Rear Axle Brake Shoe Assembly',
    partNumber: 'DFSK-BS-02',
    description: 'Rear drum brake shoes for DFSK EC36 EV',
    status: 'Available',
    categoryId: 'brake-system',
    categoryName: 'Brake System',
    subcategory: 'Brake Pads & Shoes',
    brand: 'DFSK OEM',
    origin: 'OEM',
    vehicles: ['dfsk-ev'],
    sourceProduct: 'Electric Vehicle (EV) Spare Parts',
    image: null,
    price: 'NPR 2,400'
  },
  {
    id: 'mat-26',
    partName: 'Front Regenerative Brake Pad Set (Foton EV)',
    cleanTitle: 'Foton Electric Van Heavy Duty Front Brake Pads',
    partNumber: 'FT-BP-01',
    description: 'Ceramic composite brake pads for Foton EV commercial',
    status: 'Available',
    categoryId: 'brake-system',
    categoryName: 'Brake System',
    subcategory: 'Brake Pads & Shoes',
    brand: 'Foton OEM',
    origin: 'OEM',
    vehicles: ['foton-ev'],
    sourceProduct: 'Electric Vehicle (EV) Spare Parts',
    image: null,
    price: 'NPR 2,300'
  },
  {
    id: 'mat-27',
    partName: 'Rear Shock Absorber Assembly (Foton EV)',
    cleanTitle: 'Foton EV Van Rear Gas Shock Absorber',
    partNumber: 'FT-SA-02',
    description: 'Heavy payload rear suspension shock absorber',
    status: 'Available',
    categoryId: 'suspension-steering',
    categoryName: 'Suspension & Steering',
    subcategory: 'Shock Absorbers',
    brand: 'Foton OEM',
    origin: 'OEM',
    vehicles: ['foton-ev'],
    sourceProduct: 'Electric Vehicle (EV) Spare Parts',
    image: null,
    price: 'NPR 3,700'
  }
];

import importedData from './importedMaterials.json';

export function getMaterials() {
  if (importedData && importedData.length > 0) {
    return importedData;
  }
  return DUMMY_MATERIALS;
}

/**
 * Filter materials by vehicle, category, subcategory, origin, brand, search, and availability
 */
export function filterMaterials({
  vehicleId,
  categoryId,
  subcategory,
  origin,
  brand,
  search,
  availableOnly
}) {
  let list = getMaterials();

  if (vehicleId && vehicleId !== 'all') {
    list = list.filter(m => m.vehicles.includes(vehicleId));
  }

  if (categoryId && categoryId !== 'all') {
    list = list.filter(m => m.categoryId === categoryId);
  }

  if (subcategory && subcategory !== 'all') {
    list = list.filter(m => m.subcategory === subcategory);
  }

  if (origin && origin !== 'all') {
    list = list.filter(m => m.origin === origin);
  }

  if (brand && brand !== 'all') {
    list = list.filter(m => m.brand === brand);
  }

  if (availableOnly) {
    list = list.filter(m => m.status === 'Available');
  }

  if (search && search.trim()) {
    const q = search.trim().toUpperCase();
    list = list.filter(m =>
      m.partName.toUpperCase().includes(q) ||
      m.cleanTitle.toUpperCase().includes(q) ||
      m.description.toUpperCase().includes(q) ||
      (m.partNumber && m.partNumber.toUpperCase().includes(q)) ||
      m.brand.toUpperCase().includes(q) ||
      m.subcategory.toUpperCase().includes(q)
    );
  }

  return list;
}

/**
 * Generates counts for each category given a selected vehicle
 */
export function getCategoryCounts(vehicleId) {
  const materials = getMaterials();
  const counts = {};

  CATEGORIES.forEach(cat => {
    let list = materials.filter(m => m.categoryId === cat.id);
    if (vehicleId && vehicleId !== 'all') {
      list = list.filter(m => m.vehicles.includes(vehicleId));
    }
    counts[cat.id] = list.length;
  });

  return counts;
}

/**
 * Generates WhatsApp inquiry link for a specific material
 */
export function getWhatsAppInquiryUrl(material, vehicleName = 'Toyota Hiace 3.0L') {
  const phone = '9779841553889';
  const text = `Hello Sajesh International, I am inquiring about this spare part from your website:
• Item: ${material.cleanTitle || material.partName}
• Vehicle: ${vehicleName}
• Category: ${material.categoryName} (${material.subcategory})
• Brand: ${material.brand} (${material.origin})
${material.description ? `• Details: ${material.description}` : ''}
${material.partNumber ? `• Part No: ${material.partNumber}` : ''}
${material.price ? `• Price: ${material.price}` : ''}
Please let me know about current availability and order confirmation. Thank you!`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
