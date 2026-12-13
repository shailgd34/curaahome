export interface NavProductItem {
  id: string;
  name: string;
  tagline: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  image: string;
  href: string;
}

export interface NavCategoryItem {
  id: string;
  name: string;
  description: string;
  viewAllHref: string;
  products: NavProductItem[];
}

export interface DropdownLinkItem {
  title: string;
  description: string;
  href: string;
  badge?: string;
}

export interface AnnouncementItem {
  id: string;
  badge?: string;
  text: string;
  code?: string;
  ctaText?: string;
  ctaLink?: string;
  highlight?: string;
}

export const ANNOUNCEMENT_ITEMS: AnnouncementItem[] = [
  {
    id: 'black-friday',
    badge: 'LIVE SALE',
    text: 'Black Friday Bash is Live — Save up to ₹3,300 on BlendLabPro 2.0 with Free Express Delivery',
    highlight: 'Save up to ₹3,300',
    ctaText: 'Shop Black Friday',
    ctaLink: '#black-friday',
  },
  {
    id: 'cooktop-offer',
    badge: 'COUPON',
    text: 'Exclusive Flat 5% Off on Induction Cooktops & Blenders — Tap to Copy Coupon:',
    code: 'COOKTOP5',
    highlight: 'Flat 5% Off',
    ctaText: 'Explore Cooktops',
    ctaLink: '#cooktops',
  },
  {
    id: 'all-products',
    badge: 'LIMITED OFFER',
    text: 'Enjoy Extra 10% Off on Orders Above ₹4,999 + Official 2-Year Comprehensive Warranty',
    highlight: 'Extra 10% Off',
    ctaText: 'View Eligible',
    ctaLink: '#offers',
  },
];

export const PRODUCTS_MEGA_MENU_CATEGORIES: NavCategoryItem[] = [
  {
    id: 'blend-mix',
    name: 'Blend & Mix',
    description: 'High-torque copper motor blenders and precision food processors engineered for Indian batter and spices.',
    viewAllHref: '/collections/blend-and-mix',
    products: [
      {
        id: 'blendlabpro-2',
        name: 'BlendLab Pro 2.0',
        tagline: '1200W Commercial-Grade Blender with Vortex Blades',
        price: '₹5,699',
        image: '/assets/products/imgi_293_blp2-red-web-24324f387528b4c8.webp',
        href: '/products/blendlabpro2',
      },
      {
        id: 'blendlab',
        name: 'BlendLab',
        tagline: '1000W High-Torque Nutrient Extractor (Slate Grey)',
        price: '₹4,499',
        image: '/assets/products/imgi_256_blp-grey-customized-b43745e442c9ea28.webp',
        href: '/products/blendlab',
      },
      {
        id: 'hand-mixer',
        name: 'Hand Mixer',
        tagline: '5-Speed Precision Hand Mixer with Attachments',
        price: '₹2,999',
        image: '/assets/products/hand mixer.webp',
        href: '/products/hand-mixer',
      },
    ],
  },
  {
    id: 'chop-dice',
    name: 'Chop & Dice',
    description: 'Quad-blade electric and manual vegetable choppers designed for tearless onion mincing and uniform cuts.',
    viewAllHref: '/collections/chop-and-dice',
    products: [
      {
        id: 'choplab-pro',
        name: 'ChopLab Pro',
        tagline: 'Commercial Dual-Speed Quad Blade Glass Chopper',
        price: '₹2,699',
        image: '/assets/products/choplab pro.webp',
        href: '/products/choplab-pro',
      },
      {
        id: 'choplab-neo',
        name: 'ChopLab Neo',
        tagline: '2-in-1 Dual Speed Electric Kitchen Chopper',
        price: '₹2,199',
        image: '/assets/products/choplab neo.webp',
        href: '/products/choplab-neo',
      },
      {
        id: 'choplab-lite',
        name: 'ChopLab Lite',
        tagline: 'Compact Manual Stainless Steel Pull Chopper',
        price: '₹1,299',
        image: '/assets/products/choplab lite.webp',
        href: '/products/choplab-lite',
      },
    ],
  },
  {
    id: 'heat-cook',
    name: 'Heat, Cook & Grill',
    description: 'Electromagnetic induction surfaces, retro kettles, and non-stick grillers.',
    viewAllHref: '/collections/heat-cook-and-grill',
    products: [
      {
        id: 'retro-electric-kettle',
        name: 'Retro Electric Kettle',
        tagline: 'Vintage Cream Electric Kettle with Temperature Dial',
        price: '₹3,499',
        image: '/assets/products/retro electric cattles.webp',
        href: '/products/retro-electric-kettle',
      },
      {
        id: 'indiepro-induction',
        name: 'IndiePro Induction',
        tagline: 'Smart Induction Cooktop with Indian Cooking Presets',
        price: '₹3,999',
        image: '/assets/products/indiepro induction.webp',
        href: '/products/indiepro-induction',
      },
      {
        id: 'grill-neo',
        name: 'Grill Neo',
        tagline: 'Non-Stick Sandwich Maker & Contact Griller',
        price: '₹2,199',
        image: '/assets/products/grill neo.webp',
        href: '/products/grill-neo',
      },
      {
        id: 'infrared',
        name: 'Infrared',
        tagline: 'High-Efficiency Ceramic Infrared Cooktop',
        price: '₹3,699',
        image: '/assets/products/infrared.webp',
        href: '/products/infrared',
      },
    ],
  },
  {
    id: 'weigh-measure',
    name: 'Weigh & Measure',
    description: 'Chef-grade 0.1g micro-precision digital scales and stainless steel measuring spoons.',
    viewAllHref: '/collections/weigh-and-measure',
    products: [
      {
        id: 'kitchen-weighing-scale',
        name: 'Kitchen Weighing Scale',
        tagline: 'Precision 0.1g Digital Food Scale with Tare Function',
        price: '₹1,499',
        image: '/assets/products/kitchen weighing scale.webp',
        href: '/products/kitchen-weighing-scale',
      },
      {
        id: 'measuring-spoon',
        name: 'Measuring Spoon',
        tagline: 'Heavy-Gauge Food-Grade Stainless Steel Spice Spoons',
        price: '₹699',
        image: '/assets/products/measuring spoon.webp',
        href: '/products/measuring-spoon',
      },
    ],
  },
  {
    id: 'essentials',
    name: 'Kitchen Essentials',
    description: 'Handcrafted masala danis, handheld milk frothers, and gravity electric grinders.',
    viewAllHref: '/collections/kitchen-essentials',
    products: [
      {
        id: 'wooden-masala-dani',
        name: 'Wooden Masala Dani',
        tagline: 'Handcrafted Sheesham Wood Spice Box with Brass Lid',
        price: '₹2,499',
        image: '/assets/products/wooden masala dhani.webp',
        href: '/products/wooden-masala-dani',
      },
      {
        id: 'stainless-steel-masala-dani',
        name: 'Stainless Steel Masala Dani',
        tagline: 'Airtight 7-Compartment Stainless Steel Spice Container',
        price: '₹1,899',
        image: '/assets/products/stainless steel dhani.webp',
        href: '/products/stainless-steel-masala-dani',
      },
      {
        id: 'milk-frother',
        name: 'Milk Frother',
        tagline: 'Rechargeable High-Speed Handheld Coffee & Matcha Frother',
        price: '₹1,299',
        image: '/assets/products/milk frother.webp',
        href: '/products/milk-frother',
      },
      {
        id: 'pepper-grinder',
        name: 'Pepper Grinder',
        tagline: 'Automatic Gravity Electric Salt & Pepper Mill',
        price: '₹1,499',
        image: '/assets/products/pepper grinder.webp',
        href: '/products/pepper-grinder',
      },
    ],
  },
];

export const WARRANTY_DROPDOWN_LINKS: DropdownLinkItem[] = [
  {
    title: 'Warranty Registration',
    description: 'Activate your 2-year warranty with your order ID',
    href: '/warranty/registration',
  },
  {
    title: 'Extended Warranty',
    description: 'Add +1 year comprehensive appliance protection',
    href: '/warranty/extended',
  },
];

export const SPARE_PARTS_DROPDOWN_LINKS: DropdownLinkItem[] = [
  {
    title: 'BlendLab Pro 2.0',
    description: 'Replacement 6-vortex blades, Tritan™ jars, and sealing rings',
    href: '/spare-parts/blendlab-pro-2',
  },
  {
    title: 'BlendLab',
    description: 'Original 1000W motor base jars and cross-blade extractor lids',
    href: '/spare-parts/blendlab',
  },
  {
    title: 'ChopLab Pro',
    description: 'Dual-layer SUS304 blades and 2L tempered glass bowl',
    href: '/spare-parts/choplab-pro',
  },
  {
    title: 'ChopLab Neo',
    description: 'Stainless steel bowl, drive shafts, and anti-slip silicone base',
    href: '/spare-parts/choplab-neo',
  },
  {
    title: 'ChopLab Lite',
    description: 'Compact chopping blades, pull-string lids, and whisk inserts',
    href: '/spare-parts/choplab-lite',
  },
  {
    title: 'Milk Frother',
    description: 'Magnetic double-whisk coils and replacement frothing jugs',
    href: '/spare-parts/milk-frother',
  },
  {
    title: 'Wooden Masala Dani',
    description: 'Handcrafted seasoned sheesham cups and mini spice spoons',
    href: '/spare-parts/wooden-masala-dani',
  },
  {
    title: 'Steel Masala Dani',
    description: 'Airtight food-grade steel containers and transparent view lids',
    href: '/spare-parts/steel-masala-dani',
  },
  {
    title: 'AroMix',
    description: 'Aroma extraction discs and dry spice grinding cup attachments',
    href: '/spare-parts/aromix',
  },
];

export const SUGGESTIONS_DROPDOWN_LINKS: DropdownLinkItem[] = [
  {
    title: 'Product Feedback',
    description: 'Share your everyday cooking reviews and design suggestions',
    href: '/suggestions/product-feedback',
  },
  {
    title: 'New Feature Request',
    description: 'Suggest hardware accessories and vote on upcoming ideas',
    href: '/suggestions/new-feature-request',
  },
];
