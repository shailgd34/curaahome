export interface ProductVariant {
  id: string;
  name: string;
  colorName: string;
  hex: string;
  inStock: boolean;
  imageAssetId: string;
}

export interface ProductSpec {
  label: string;
  value: string;
  category: 'performance' | 'build' | 'capacity' | 'dimensions' | 'safety';
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  avatarAssetId?: string;
}

export const PRODUCT_DATA = {
  id: 'curaa-blendlabpro-2',
  name: 'Cüraa BlendLabPro 2.0',
  subtitle: 'Commercial-Grade 1200W High-Torque Mixer Grinder & Blender',
  tagline: 'Blend Beyond Ordinary',
  rating: 4.88,
  reviewCount: 1428,
  price: 5699,
  originalPrice: 8999,
  currency: '₹',
  savings: 3300,
  discountPercentage: 37,
  shippingNotice: 'Free Express Delivery across India (2–4 business days)',
  warrantyNotice: '1-Year Hassle-Free Doorstep Replacement Warranty',
  founder: {
    name: 'Chef Sanjyot Keer',
    title: 'Culinary Director & Founder, Your Food Lab',
    quote: 'We engineered the BlendLabPro 2.0 to give professional kitchen power to every home cook without compromise.'
  },
  variants: [
    {
      id: 'crimson-red',
      name: 'BlendLabPro 2.0 — Crimson Red',
      colorName: 'Crimson Red',
      hex: '#FF003C',
      inStock: true,
      imageAssetId: 'product.hero.red'
    },
    {
      id: 'slate-grey',
      name: 'BlendLabPro 2.0 — Slate Grey',
      colorName: 'Slate Grey',
      hex: '#373A40',
      inStock: true,
      imageAssetId: 'product.variant.grey'
    }
  ] as ProductVariant[],
  highlights: [
    {
      id: 'motor',
      label: '1200W Turbo Motor',
      description: 'Heavy-duty 100% copper-wound motor delivering 22,000 RPM peak velocity'
    },
    {
      id: 'coupler',
      label: 'Metal-to-Metal Coupling',
      description: 'Zero plastic teeth stripping under heavy loads like idli batter or turmeric'
    },
    {
      id: 'cooling',
      label: 'Dual Aerodynamic Cooling',
      description: 'Directional airflow chambers maintain motor thermal efficiency during prolonged grinding'
    },
    {
      id: 'blades',
      label: 'Vortex 6-Blade System',
      description: 'Laser-tempered surgical stainless steel creates true vortex liquefaction in seconds'
    }
  ],
  specs: [
    { label: 'Power Consumption', value: '1200 Watts Peak', category: 'performance' },
    { label: 'Motor Type', value: '100% Pure Copper High-Torque Induction Motor', category: 'performance' },
    { label: 'Rotational Speed', value: '22,000 RPM (No Load)', category: 'performance' },
    { label: 'Blade Construction', value: 'Laser-Hardened SUS304 Stainless Steel 6-Leaf', category: 'build' },
    { label: 'Coupler Mechanism', value: 'Reinforced Metal-to-Metal Drive Gear', category: 'build' },
    { label: 'Main Jar Capacity', value: '1000 ml Tritan™ Heavy-Duty Jar with Spill-Proof Sip Lid', category: 'capacity' },
    { label: 'Chutney / Grinding Jar', value: '700 ml Tritan™ Precision Grinding Jar', category: 'capacity' },
    { label: 'Body Material', value: 'Matte Impact-Resistant ABS Shell + Silicone Base Feet', category: 'build' },
    { label: 'Safety Protections', value: 'Thermal Overload Protector + Jar Interlock Safety Sensor', category: 'safety' },
    { label: 'Dimensions (Base + Jar)', value: '385 mm × 155 mm × 155 mm', category: 'dimensions' },
    { label: 'Net Weight', value: '3.85 kg', category: 'dimensions' },
    { label: 'Voltage / Frequency', value: '220–240V AC, 50Hz', category: 'performance' }
  ] as ProductSpec[],
  boxContents: [
    { item: '1200W BlendLabPro 2.0 Heavy-Duty Base Unit', qty: 1 },
    { item: '1000ml Impact-Resistant Tritan™ Blending Jar', qty: 1 },
    { item: '700ml Precision Tritan™ Wet/Dry Grinding Jar', qty: 1 },
    { item: '6-Leaf Surgical Stainless Steel Extractor Blade Base', qty: 1 },
    { item: 'Ergonomic Sip & Seal On-The-Go Lids', qty: 2 },
    { item: 'Storage Seal Ring Flat Lid', qty: 1 },
    { item: 'Chef Sanjyot Keer Curated Indian Recipe Book', qty: 1 },
    { item: 'Warranty Card & Detailed Instruction Manual', qty: 1 }
  ]
};

export default PRODUCT_DATA;
