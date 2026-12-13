export const storyAssetPath = '/assets/version02/cinematic/';
export const storyWidth = 640;
export const storyHeight = 580;

export const parts = {
  grey: [195, 380],
  base: [175, 257],
  blade: [123, 82],
  'tall-jar': [117, 214],
  sipper: [131, 81],
  'short-jar': [119, 131],
  storage: [121, 39],
  spare: [99, 66],
  motor: [440, 301],
  'blade-closeup': [378, 347],
  'engineering-housing': [310, 238],
  'engineering-seals': [163, 114],
  'engineering-shaft': [141, 193],
  'control-panel': [256, 228],
} as const;

export type Part = keyof typeof parts;
export type Pose = { x: number; y: number; scale: number; angle: number; opacity: number };
export type Stage = Record<Part, Pose>;
type StoryBeat = {
  id: string;
  title: string;
  description: string;
  part?: Part;
  hotspot?: readonly [number, number];
  spec?: string;
  specLabel?: string;
};

export const storyBeats: readonly StoryBeat[] = [
  { id: 'intro', title: 'Blending. Reinvented.', description: 'Power meets precision in the next evolution of blending.' },
  { id: 'sipper', title: 'Sipper Lid', description: 'Twist, flip and sip on the go.', part: 'sipper', hotspot: [-42, 0] },
  { id: 'tall-jar', title: '1000ml Tall Jar', description: 'A crystal-clear Tritan™ jar for blending and sipping.', part: 'tall-jar', hotspot: [-42, 0] },
  { id: 'blade', title: '2× Blending Blades', description: 'Two blade assemblies are included.', part: 'blade', hotspot: [-42, 0] },
  { id: 'base', title: 'Power Base', description: 'The red base houses the drive and digital controls.', part: 'base', hotspot: [-42, 0] },
  { id: 'short-jar', title: '700ml Short Jar', description: 'For wet blends such as chutneys and spice pastes.', part: 'short-jar', hotspot: [-42, 0] },
  { id: 'storage', title: 'Storage Lid', description: 'Seal and store blends in the fridge.', part: 'storage', hotspot: [-42, 0] },
  { id: 'motor', title: '1200W Beast Motor', description: 'Pure copper winding.', spec: '22,000 RPM', specLabel: 'No-load speed', part: 'motor', hotspot: [128, 82] },
  { id: 'steel', title: '6-leaf Stainless Steel Blades', description: 'Laser-cut blades for smooth, consistent blending.', part: 'blade-closeup', hotspot: [-28, -12] },
  { id: 'sealing', title: 'Engineered for Durability', description: 'Precision sealing for leak-proof construction.', part: 'engineering-seals', hotspot: [0, 0] },
  { id: 'controls', title: 'Blend with Precision', description: 'Interactive demo with an LED countdown timer. Select a mode or hold Pulse Blend.' },
  { id: 'complete', title: 'BlendLab Pro 2.0', description: '' },
];

export const anatomyBeats = storyBeats.slice(1, storyBeats.findIndex(beat => beat.id === 'motor'));
export const lastBeat = storyBeats.length - 1;
export const controlBeat = storyBeats.findIndex(beat => beat.id === 'controls');
export const featuresHeading = 'Engineering details';
export const lifestyleHeading = 'Blend Faster. Blend Smarter.';
export const lifestyleKitchen = storyAssetPath + 'lifestyle-kitchen.webp';

function pose(x: number, y: number, scale = 1, angle = 0, opacity = 1): Pose {
  return { x, y, scale, angle, opacity };
}

const assembled: Stage = {
  grey: pose(135, 350, 0.8, 0, 0),
  base: pose(330, 405),
  blade: pose(330, 255, 0.92, 0, 0),
  'tall-jar': pose(330, 179, 1, 180),
  sipper: pose(330, 78, 0.7, 0, 0),
  'short-jar': pose(524, 377, 0.7, 0, 0),
  storage: pose(524, 306, 0.7, 0, 0),
  spare: pose(524, 479, 0.68, 0, 0),
  motor: pose(433, 380, 0.74, 0, 0),
  'blade-closeup': pose(395, 331, 0.72, 0, 0),
  'engineering-housing': pose(466, 413, 0.8, 0, 0),
  'engineering-seals': pose(393, 341, 0.8, 0, 0),
  'engineering-shaft': pose(362, 300, 0.8, 0, 0),
  'control-panel': pose(330, 365, 0.36, 0, 0),
};

const exploded: Stage = {
  ...assembled,
  base: pose(331, 441, 0.76),
  blade: pose(331, 302, 0.88),
  'tall-jar': pose(331, 163, 0.89, 180),
  sipper: pose(161, 147, 0.81),
  'short-jar': pose(507, 360, 0.91),
  storage: pose(507, 259, 0.91),
  spare: pose(507, 493, 0.9),
};

const detail: Stage = {
  ...assembled,
  base: pose(373, 500, 1.2, 0, 0),
  'tall-jar': pose(373, 233, 1.2, 180, 0),
};

export function stageFor(beat: number): Stage {
  switch (storyBeats[beat].id) {
    case 'intro':
      return {
        ...assembled,
        grey: pose(205, 326, 0.95),
        base: pose(414, 380),
        'tall-jar': pose(414, 154, 1, 180),
      };
    case 'complete':
      return assembled;
    case 'motor':
      return { ...detail, motor: pose(347, 322, 1.09) };
    case 'steel':
      return { ...detail, 'blade-closeup': pose(380, 315, 1.16) };
    case 'sealing':
      return {
        ...detail,
        'engineering-shaft': pose(169, 157),
        'engineering-seals': pose(315, 290),
        'engineering-housing': pose(444, 407),
      };
    case 'controls':
      return {
        ...assembled,
        base: pose(330, 605, 2.8),
        'tall-jar': pose(330, -27, 2.8, 180),
        'control-panel': pose(330, 365),
      };
    default:
      return exploded;
  }
}

export function partAsset(part: Part) {
  const id = part === 'spare' ? 'blade' : part === 'grey' ? 'grey-assembled' : part;
  return storyAssetPath + id + '.webp';
}

export const modes = [
  { name: 'On/Off', duration: 60, x: 269, y: 326, description: 'One-touch start and stop. Blends continuously for up to 60 seconds.' },
  { name: 'Smart Blend', duration: 45, x: 395, y: 326, description: 'Automatic 45-second cycle for smoothies, shakes and sauces.' },
  { name: 'Pulse Blend', duration: 0, x: 288, y: 401, description: 'Press and hold for short bursts of blending.' },
  { name: 'Power Blend', duration: 60, x: 373, y: 401, description: 'Automatic 60-second high-power cycle.' },
] as const;

export const engineeringFeatures = [
  { id: 'coupler', name: 'Heavy-duty coupler', description: 'Heavy-duty coupling for long life.', at: [50, 46] },
  { id: 'lock', name: 'Safety lock', description: 'Ensures the jar is aligned before blending.', at: [68, 68] },
  { id: 'cooling', name: 'Smart cooling vents', description: 'Side vents help prevent overheating.', at: [53, 60] },
  { id: 'bottom-vent', name: 'Bottom vent', description: 'A bottom vent helps circulate air.', at: [51, 72] },
  { id: 'suction', name: 'Suction feet', description: 'Keep the blender steady on the countertop.', at: [53, 45] },
  { id: 'pads', name: 'Mounting rubber pads', description: 'Absorb vibration.', at: [51, 69] },
  { id: 'spillage', name: 'Spillage hole', description: 'Allows spills to drain from the jar mount.', at: [49, 66] },
  { id: 'hands-free', name: 'Hands-free operation', description: 'Twist the jar into place for hands-free blending.', at: [56, 57] },
] as const;

export const lifestyleCategories = [
  { id: 'smoothie', name: 'Smoothies & Shakes', ingredients: 'Fruits, protein, dairy', alt: 'BlendLab Pro smoothie jar with its sipper lid' },
  { id: 'spices', name: 'Spice Mixes', ingredients: 'Turmeric, masalas, coffee', alt: 'Original Cüraa kitchen setup with the blender and ingredients' },
  { id: 'nuts', name: 'Nut Butters', ingredients: 'Almonds, cashews, peanuts', alt: 'Fitting the lid on a BlendLab Pro jar with nuts' },
  { id: 'sauces', name: 'Chutneys & Sauces', ingredients: 'Ginger, garlic, coriander, tomato', alt: 'BlendLab Pro jars and ingredients on a kitchen counter' },
  { id: 'everyday', name: 'Everyday Fixes', ingredients: 'Soups, dressings, purées', alt: 'Using a BlendLab Pro blender on the kitchen counter' },
] as const;
