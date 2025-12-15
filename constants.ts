import { Category, Product } from './types';

export const PRODUCTS: Product[] = [
  // --- Lighting ---
  {
    id: '1',
    name: 'LED Ceiling Light 18W',
    price: 850.00,
    category: Category.LIGHTING,
    description: 'Slim round LED ceiling light for home/office.',
    image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&auto=format&fit=crop&q=80',
    rating: 4.5,
    specs: ['18W Power', '6500K', '1600 lumens', '2-yr warranty']
  },
  {
    id: '2',
    name: 'LED Tube Light 20W',
    price: 350.00,
    category: Category.LIGHTING,
    description: 'Bright and energy-efficient tube light for daily use.',
    image: 'https://images.unsplash.com/photo-1534720138980-36357053e832?w=600&auto=format&fit=crop&q=80',
    rating: 4.4,
    specs: ['20W Power', 'Flicker-free', 'BIS certified']
  },
  {
    id: '3',
    name: 'LED Bulb 9W',
    price: 110.00,
    category: Category.LIGHTING,
    description: 'Standard LED bulb for rooms and hallways.',
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    specs: ['9W Power', 'Warm/Cool options', '15,000 hrs life']
  },
  {
    id: '4',
    name: 'LED Panel Light 24W',
    price: 1250.00,
    category: Category.LIGHTING,
    description: 'Square panel light ideal for offices and shops.',
    image: 'https://images.unsplash.com/photo-1595856417768-45e2283a044d?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    specs: ['24W Power', 'Ultra-slim design', '2000 lumens']
  },
  {
    id: '5',
    name: 'Outdoor Flood Light 50W',
    price: 1499.00,
    category: Category.LIGHTING,
    description: 'High-brightness outdoor flood light for security.',
    image: 'https://images.unsplash.com/photo-1563603417646-7c05073e5bf4?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    specs: ['50W Power', 'IP65 Waterproof', 'Aluminium body']
  },

  // --- Fans ---
  {
    id: '6',
    name: 'Ceiling Fan 56″',
    price: 2499.00,
    category: Category.COOLING,
    description: 'Silent copper motor fan for large rooms.',
    image: 'https://images.unsplash.com/photo-1618423696510-1c098dfc274b?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    specs: ['56″ blades', '280 RPM', '65W Power']
  },
  {
    id: '7',
    name: 'Wall Fan 16″',
    price: 1699.00,
    category: Category.COOLING,
    description: '3-speed oscillating wall fan for home/shops.',
    image: 'https://images.unsplash.com/photo-1565151443833-29bf2ba5dd8d?w=600&auto=format&fit=crop&q=80',
    rating: 4.3,
    specs: ['16″ Size', '55W Power', 'Adjustable tilt']
  },
  {
    id: '8',
    name: 'Exhaust Fan 9″',
    price: 899.00,
    category: Category.COOLING,
    description: 'Powerful kitchen/bathroom exhaust fan.',
    image: 'https://images.unsplash.com/photo-1585232004423-244e0e6904e3?w=600&auto=format&fit=crop&q=80',
    rating: 4.2,
    specs: ['9″ Blade', '1400 RPM', 'ABS body']
  },
  {
    id: '9',
    name: 'Table Fan 12″',
    price: 1299.00,
    category: Category.COOLING,
    description: 'Portable 3-speed table fan for personal cooling.',
    image: 'https://images.unsplash.com/photo-1617260064560-c4e94b2cb380?w=600&auto=format&fit=crop&q=80',
    rating: 4.5,
    specs: ['12″ Size', '45W Power', 'Low-noise motor']
  },

  // --- Wires & Cables ---
  {
    id: '10',
    name: 'House Wire 1.5mm (FR PVC)',
    price: 2199.00,
    category: Category.WIRING,
    description: 'Flame-retardant copper wire for domestic wiring.',
    image: 'https://images.unsplash.com/photo-1544724569-5f546fd6dd2d?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    specs: ['1.5mm', 'FR PVC', '90m roll']
  },
  {
    id: '11',
    name: 'House Wire 2.5mm (FR PVC)',
    price: 3499.00,
    category: Category.WIRING,
    description: 'Heavy-duty cable for appliances and circuits.',
    image: 'https://images.unsplash.com/photo-1558494949-ef526b01201b?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    specs: ['2.5mm', 'FR PVC', '90m roll']
  },
  {
    id: '12',
    name: 'CAT6 Ethernet Cable',
    price: 120.00,
    category: Category.WIRING,
    description: 'High-speed LAN cable for routers and computers.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bbcbf?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    specs: ['CAT6', 'UTP', '1–50m options']
  },
  {
    id: '13',
    name: 'Coaxial Cable 90m',
    price: 850.00,
    category: Category.WIRING,
    description: 'Standard coax cable for TV/DTH installations.',
    image: 'https://images.unsplash.com/photo-1555617766-c94804975da3?w=600&auto=format&fit=crop&q=80',
    rating: 4.3,
    specs: ['90m roll', 'Copper-clad steel']
  },

  // --- Switches & Accessories ---
  {
    id: '14',
    name: '1-Gang Modular Switch',
    price: 65.00,
    category: Category.ACCESSORIES,
    description: 'Premium white modular switch.',
    image: 'https://images.unsplash.com/photo-1563351236-07a72d1f9547?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    specs: ['6A', 'ISI marked', 'Scratch-resistant']
  },
  {
    id: '15',
    name: '2-Gang Power Socket',
    price: 130.00,
    category: Category.ACCESSORIES,
    description: 'Dual outlet for home & office setups.',
    image: 'https://images.unsplash.com/photo-1574620614138-b4b32b0f2c41?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    specs: ['16A', 'Safety shutters']
  },
  {
    id: '16',
    name: 'Fan Regulator (Modular)',
    price: 180.00,
    category: Category.ACCESSORIES,
    description: 'Smooth rotary fan speed controller.',
    image: 'https://images.unsplash.com/photo-1599427303058-f61aa11a422b?w=600&auto=format&fit=crop&q=80',
    rating: 4.4,
    specs: ['4-step', 'ISI certified']
  },
  {
    id: '17',
    name: 'Bulb Holder (B22)',
    price: 25.00,
    category: Category.ACCESSORIES,
    description: 'Standard bulb holder for indoor use.',
    image: 'https://images.unsplash.com/photo-1588693721703-a2d9876274e7?w=600&auto=format&fit=crop&q=80',
    rating: 4.2,
    specs: ['B22', 'Polycarbonate']
  },

  // --- Security & Power ---
  {
    id: '18',
    name: '5MP Bullet CCTV Camera',
    price: 2999.00,
    category: Category.SECURITY,
    description: 'Outdoor night-vision camera for home/shops.',
    image: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    specs: ['5MP', 'IR range 30m', 'Waterproof']
  },
  {
    id: '19',
    name: 'DVR 8-Channel Unit',
    price: 4999.00,
    category: Category.SECURITY,
    description: 'CCTV recording system for 8 cameras.',
    image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3d63?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    specs: ['H.265+ compression', 'HDMI output']
  },
  {
    id: '20',
    name: 'Voltage Stabilizer (TV/AC)',
    price: 1999.00,
    category: Category.POWER,
    description: 'Smart stabilizer for appliances.',
    image: 'https://images.unsplash.com/photo-1563770095-39d468f9583d?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    specs: ['90–290V range', 'Overload protection']
  }
];

export const APP_NAME = "ElectroTech";
export const CURRENCY = "₹";