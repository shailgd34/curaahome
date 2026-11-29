# Cüraa Art Direction & Human-Crafted Design Standards

## 1. Executive Summary & Creative Vision

The Cüraa BlendLab Pro 2.0 digital experience is crafted as a contemporary editorial product catalogue for discerning home cooks and culinary enthusiasts. The art direction draws philosophical inspiration from the functional minimalism of **Smeg**, the rugged culinary authority of **Vitamix**, the architectural refinement of **Fellow Products**, and the precision engineering of **Dyson**.

The objective is to present a high-performance commercial kitchen appliance with tactile honesty, deliberate negative space, and commanding typography—avoiding the ubiquitous visual tropes of generic AI-generated landing pages and SaaS templates.

---

## 2. Anti-AI Design Manifesto (Zero Tolerance Clichés)

| Generic AI / SaaS Trope | Human-Crafted Cüraa Standard |
| :--- | :--- |
| **Bento Grids with Nested Cards** | Asymmetrical editorial compositions, full-width photographic spreads, and open technical tables. |
| **Oversized Statistic Cards with Icons** | Architectural typographic specification rows with hairline rules (`#E5E5E5`). |
| **Purple/Blue Gradients & Mesh Fills** | Flat, warm surfaces: Warm Ivory (`#F8F6F2`), Pure White (`#FFFFFF`), Carbon (`#141414`). |
| **Glassmorphism & Glowing Shadows** | Clean flat surfaces with crisp 1px borders and subtle 2xs elevation. |
| **Decorative Eyebrow Chips with Dots** | Understated architectural chapter indices (`01 / CULINARY EXTRACTION`) with subtle hairline rules. |
| **Marketing Fluff Copy** | Grounded, domain-specific culinary engineering prose and authentic quotes from Chef Sanjyot Keer. |
| **Repetitive 3-Column Card Layouts** | Content-driven rhythmic variety across every section. |
| **Excessive Pill Buttons & Bubbles** | Confident geometric rectangles with controlled 10–12px max radiuses. |

---

## 3. Typography Hierarchy & Optical Rhythm

Exclusively powered by **Clash Display** (Headings & Display) and **General Sans** (Body & UI) from Fontshare.

```
Clash Display Bold (56px) ─────► Blending. Reinvented.
                                 [Optical tracking -0.02em, line-height 1.04]

General Sans Regular (16px) ───► Co-engineered with Chef Sanjyot Keer, BlendLab Pro 2.0
                                 merges commercial high-torque extraction with hands-free
                                 kitchen precision. [Line-height 1.6, max-width 56ch]

Clash Display Bold (26px) ─────► 1200W
General Sans Bold (10.5px) ────► PURE COPPER MOTOR
General Sans Regular (11px) ───► Commercial torque curve [Clean hairline divider]
```

### Optical Rules:
- Large headings must have slightly tightened tracking (`tracking-tight`).
- Heading line breaks must follow natural semantic phrasing (never orphan single words).
- Body copy paragraphs should never exceed 60 characters per line for optimal scanning.
- Uppercase text is reserved exclusively for technical labels, specifications, and chapter indices.

---

## 4. Color Discipline & Palette Application

- **Cüraa Brand Red (`#FF003C`)**: Used with extreme discipline—reserved for primary CTAs (`Buy Now`), active selection indicators, and key culinary accents.
- **Carbon Black (`#141414`)**: Used for high-contrast typography and inverse engineering technical surfaces.
- **Warm Ivory (`#F8F6F2`)**: Applied as the primary background for editorial storytelling chapters to evoke natural culinary warmth.
- **Pure White (`#FFFFFF`)**: Primary product showcase surface and card substrate.
- **Border Neutral (`#E5E5E5`)**: Crisp 1px structural framing.

---

## 5. Asset Art Direction & Photography Integrity

- **Original Studio Assets Only**: Always use verified Cüraa assets from `src/data/assets.ts` and `public/assets/`. Never generate synthetic blenders or stock kitchen mockups.
- **Zero Aspect Distortion**: Respect the natural proportions of assets. Master renders (`imgi_246`, `imgi_273`, `herobanner01`) must never be stretched, letterboxed, or cropped awkwardly.
- **No Embedded Text Duplication**: If a downloaded banner has text baked into the pixels, either extract the clean product crop or avoid duplicating that exact text in the adjacent live copy.

---

## 6. Storytelling Structure: The Three Core Experiences

The monolithic stack of 10 promotional banners is consolidated into three cohesive editorial experiences:

1. **Experience 01 — Blending. Reinvented.**:
   - Introductory chapter establishing the brand ethos, Chef Sanjyot Keer co-creation, and key performance triad (1200W, 22,000 RPM, 6-leaf blades) without generic card grids.
2. **Experience 02 — Product Engineering**:
   - Deep dive into the internal anatomy: the 1200W Beast Motor, high-velocity cooling vents, heavy-duty coupler, safety lock, and laser-hardened SUS304 blade vortex.
3. **Experience 03 — Real Kitchen Experience**:
   - Practical culinary mastery: Indian dry spice grinding, chutneys, batters, nut butters, smoothies, and verified Chef Sanjyot Keer recipe testing.
