# Cüraa BlendLabPro 2.0 Redesign — Persistent Agent Instructions & Human-Crafted Standards

These instructions are mandatory and persistent for all AI agents and contributors working across every phase of this project.

## Core Mandates & Operating Rules

1. **Mandatory Documentation Check**: Before starting any task, read the relevant documentation in `docs/` (`PROJECT_BRIEF.md`, `DESIGN_SYSTEM.md`, `ASSET_INVENTORY.md`, `COMPONENT_LIBRARY.md`, `INFORMATION_ARCHITECTURE.md`, `FIGMA_GUIDELINES.md`, `INTERACTION_GUIDELINES.md`, `RESPONSIVE_GUIDELINES.md`, `DESIGN_DECISIONS.md`, `ART_DIRECTION.md`, and `PROJECT_PROGRESS.md`).
2. **Approved Design System Adherence**: All code and designs MUST adhere to canonical tokens in `src/design-system/tokens.json` and `figma/design-tokens.json`. Never invent rogue hex codes, off-grid spacing, or random box shadows.
3. **Mandatory Typography System**:
   - **Headings & Display**: Exclusively **Clash Display** (Fontshare, weights: 400, 500, 600, 700).
   - **Body & Controls**: Exclusively **General Sans** (Fontshare, weights: 400, 500, 600, 700).
   - **Zero Tolerance**: Never introduce Inter, Roboto, Arial, Poppins, or any unapproved font families.
4. **Color Discipline**:
   - Primary Brand Red: `#FF003C` (Strategic accents, primary CTAs, active states, key data highlights).
   - Carbon Black: `#141414` (High-contrast typography, inverse surfaces).
   - Warm Ivory: `#F8F6F2` (Editorial background panels, soft containers).
   - Pure White: `#FFFFFF` (Clean product surfaces).
   - Secondary Text: `#71717A` (WCAG AA compliant contrast).
   - Border: `#E5E5E5` / `#E4E4E7`.
5. **Component Reusability**: Always check `src/components/` and reuse existing UI, layout, and product components before creating new ones.
6. **Authentic Assets & Logo Policy**: 
   - **Logo Rule**: Strictly and exclusively use the authentic original logo image file from `Images/logo.webp` (`/assets/brand/logo.webp`). Never recreate, approximate, or replace the Cüraa logo with text spans, custom font renderings, or altered graphics.
   - Use original Cüraa assets cataloged in `src/data/assets.ts` and `docs/ASSET_INVENTORY.md`. Never use generic stock kitchen blenders or AI-generated product images that misrepresent the actual hardware.
7. **Preserve Authentic Product Specs**: Never fabricate customer reviews, power ratings, blade materials, pricing, or warranty terms. All specs must match verified product data in `src/data/product.ts`.
8. **React & Figma Parity**: Maintain strict 1:1 conceptual parity between React components and Figma components as defined in `figma/component-mapping.json`.
9. **Accessible & Responsive by Default**:
   - Touch targets minimum 44×44px on mobile.
   - Visible focus states on interactive controls (`*:focus-visible`).
   - Semantic HTML5 structure (`<header>`, `<main>`, `<section>`, `<article>`, `<button>`).
   - Full responsive layout support for Mobile (390px), Tablet (768px), and Desktop (1440px).
   - Honor `prefers-reduced-motion`.
10. **Incremental Single-Section Delivery**:
    - Build and deliver strictly **one section at a time**.
    - Never modify previously approved sections without explicit permission.
    - Update `docs/PROJECT_PROGRESS.md` and `docs/DESIGN_DECISIONS.md` upon completing any section.
11. **Verification Before Claims**:
    - Always verify actual browser rendering, TypeScript compilation (`tsc --noEmit`), and dev preview before declaring work complete.
    - Never claim Figma synchronization or node creation unless verified via Figma MCP API responses.
12. **Phase Boundary & Stop Rule**:
    - When a phase or section review is complete, provide the comprehensive report, stop execution, and wait for user review and approval before proceeding to subsequent steps.

---

## Human-Crafted Design Standards (Zero AI Cliché Policy)

### 1. Visual & Layout Rules
- **Strictly Avoid**:
  - Purple-to-blue gradients or artificial background effects.
  - Glowing drop shadows and glassmorphism.
  - Generic SaaS hero layouts or three-column feature grids.
  - Unnecessary bento grids.
  - Identical rounded cards wrapping every section.
  - Excessive pill-shaped buttons and floating decorative badges.
  - Random geometric shapes and decorative icons in circles.
  - Unnecessary uppercase eyebrow labels with colored dot chips.
  - Oversized statistics cards and excessive border radiuses.
  - Generic AI-generated illustrations or fake mockups.
- **Instead Use**:
  - Flat tactile surfaces and crisp 1px borders (`#E5E5E5`).
  - Intentional negative space and controlled asymmetry.
  - Strong typographic hierarchy and optical baseline alignment.
  - Original product photography as the primary hero.
  - Varied layout rhythm across sections (full-bleed photography, technical illustrations, compact specification tables, magazine-inspired spreads).

### 2. Copywriting & Micro-Details
- Use simple, natural, domain-specific culinary English.
- Strictly avoid generic AI fluff ("Elevate your everyday experience", "Unlock endless possibilities", "Where innovation meets excellence", "Discover the ultimate experience", "Seamlessly designed for your lifestyle").
- Preserve authentic Cüraa engineering specifications and Chef Sanjyot Keer co-creation messaging.
- No emojis as icons, no excessive em-dashes, and no fabricated customer claims.

### 3. Interaction Design
- Authentic functional interactions (Hover, Focus-visible, Pressed, Selected, Disabled).
- Subtle motion for image transitions, variant selection, and meaningful product exploration.
- Avoid bouncing, scroll hijacking, constant floating animations, and auto-rotating carousels without user control.
- Design must look complete, legible, and refined even with animations disabled.

### 4. Mandatory Exploration Gate
- Before coding any storytelling or complex section, present **two distinct visual layout directions** (low-fidelity wireframe / composition, asset selection, typography hierarchy, information architecture, UX advantages/limitations).
- Stop and wait for explicit user approval before writing production code.
