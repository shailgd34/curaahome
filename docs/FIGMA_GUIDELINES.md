# Figma Guidelines — Cüraa "Blend Beyond Ordinary"

## 1. File Structure & Page Organization
The master Figma file **"Cüraa — Blend Beyond Ordinary"** is organized into designated functional pages:
- **00 — Cover and Project Overview**: Title, team metadata, design brief link, version status.
- **01 — UX Audit**: Visual teardown of original curaahome.com PDP and friction points.
- **02 — Research and Design Opportunities**: D2C competitive analysis (Apple, Beast Health, Dyson).
- **03 — Information Architecture**: Site tree and 16-step narrative section sequence.
- **04 — Wireframes**: Structural lo-fi wireframes testing content hierarchy and spacing.
- **05 — Foundations and Variables**: Color tokens, typography styles, spacing, radius, and elevation.
- **06 — Component Library**: Auto-layout component sets (Buttons, Badges, Swatches, Cards, Inputs).
- **07 — Asset Library**: High-res master imagery, cutouts, vector logos, and review thumbnails.
- **08 — Desktop Design**: High-fidelity 1440px product detail page (assembled section-by-section).
- **09 — Mobile Design**: High-fidelity 390px mobile viewport responsive screens.
- **10 — Interactive Prototype**: Clickable micro-interactions, variant switching, and drawer transitions.
- **11 — Design Decisions**: Architectural changelog and design rationale.

---

## 2. Figma Variables Setup
- **Primitive Colors**: Red 50–900, Carbon `#141414`, Ivory `#F8F6F2`, Zinc 50–900.
- **Semantic Colors**: `brand/primary`, `background/primary`, `background/secondary`, `surface/default`, `text/primary`, `text/secondary`, `border/default`.
- **Spacing Variables**: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 128.
- **Radius Variables**: 0, 4, 8, 12, 16, 9999.

---

## 3. Auto Layout & Component Rules
- **No Absolute Positioning for Content**: Every container holding multiple elements MUST use Auto Layout (`figma.createAutoLayout()`).
- **Resizing Defaults**:
  - Top containers: `FIXED` width (1440px desktop, 390px mobile).
  - Inner sections: `FILL` width.
  - Text blocks: `FILL` horizontal width with `textAutoResize = 'HEIGHT'`.
  - Badges / Buttons: `HUG` horizontal and vertical.
- **Asset Preservation**: Do not stretch or distort product images. Always maintain original aspect ratios (`1:1` for hero, `2.44:1` for banners, `4:3` for recipes).
