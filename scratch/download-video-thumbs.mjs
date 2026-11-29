import fs from 'fs';
import path from 'path';

const blendlabShorts = [
  {
    id: "D2q1cXWZ120",
    title: "BlendLab Pro 2.0 Hands-Free Culinary Blending",
    product: "BlendLab Pro 2.0",
    desc: "Hands-free digital preset timer demonstration with 1200W commercial motor.",
    ytThumb: "https://i.ytimg.com/vi/D2q1cXWZ120/hqdefault.jpg",
    localThumb: "/assets/videos/thumb-D2q1cXWZ120.jpg"
  },
  {
    id: "UD1ciYSO-EI",
    title: "BlendLab Pro 2.0 High-Torque Texture Extraction",
    product: "BlendLab Pro 2.0",
    desc: "Heavy Indian recipe test with whole roasted spices and frozen fruits.",
    ytThumb: "https://i.ytimg.com/vi/UD1ciYSO-EI/hqdefault.jpg",
    localThumb: "/assets/videos/thumb-UD1ciYSO-EI.jpg"
  },
  {
    id: "hRmYfgd_LtU",
    title: "BlendLab Pro 2.0 6-Leaf SUS304 Blade Vortex",
    product: "BlendLab Pro 2.0",
    desc: "Laser-hardened stainless steel blade vortex pulverizing fibrous ingredients.",
    ytThumb: "https://i.ytimg.com/vi/hRmYfgd_LtU/hqdefault.jpg",
    localThumb: "/assets/videos/thumb-hRmYfgd_LtU.jpg"
  },
  {
    id: "9zFruWfVYJo",
    title: "BlendLab Pro 2.0 Chutney & Batter Grinding",
    product: "BlendLab Pro 2.0",
    desc: "Silky coconut chutney and dosa batter grinding without thermal heating.",
    ytThumb: "https://i.ytimg.com/vi/9zFruWfVYJo/hqdefault.jpg",
    localThumb: "/assets/videos/thumb-9zFruWfVYJo.jpg"
  },
  {
    id: "gOq9DGPLrVs",
    title: "BlendLab Pro 2.0 In-Kitchen Performance with Chef Sanjyot Keer",
    product: "BlendLab Pro 2.0",
    desc: "Chef Sanjyot Keer kitchen demonstration of commercial vortex speed.",
    ytThumb: "https://i.ytimg.com/vi/gOq9DGPLrVs/hqdefault.jpg",
    localThumb: "/assets/videos/thumb-gOq9DGPLrVs.jpg"
  },
  {
    id: "hseRF0WHduo",
    title: "BlendLab Pro 2.0 Shatterproof Tritan Travel Jars",
    product: "BlendLab Pro 2.0",
    desc: "Blend and carry directly with ergonomic sip lids and dual vessel setup.",
    ytThumb: "https://i.ytimg.com/vi/hseRF0WHduo/hqdefault.jpg",
    localThumb: "/assets/videos/thumb-hseRF0WHduo.jpg"
  },
  {
    id: "i5BPuHDuxo0",
    title: "Blueberry Protein Smoothie Prep Ft. BlendLab",
    product: "BlendLab Pro 2.0",
    desc: "Ultra-smooth nutrient extraction with frozen berries and ice cubes.",
    ytThumb: "https://i.ytimg.com/vi/i5BPuHDuxo0/hqdefault.jpg",
    localThumb: "/assets/videos/thumb-i5BPuHDuxo0.jpg"
  }
];

(async () => {
  const dir = 'public/assets/videos';
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  for (const s of blendlabShorts) {
    try {
      const res = await fetch(s.ytThumb);
      if (res.ok) {
        const buffer = Buffer.from(await res.arrayBuffer());
        const filePath = path.join(dir, `thumb-${s.id}.jpg`);
        fs.writeFileSync(filePath, buffer);
        console.log(`Saved thumbnail for ${s.id} (${buffer.length} bytes)`);
      }
    } catch (e) {
      console.log(`Error saving thumbnail for ${s.id}:`, e.message);
    }
  }
  console.log('Done downloading thumbnails!');
})();
