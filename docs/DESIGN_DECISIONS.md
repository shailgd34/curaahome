# Design Decisions Log — Cüraa BlendLabPro 2.0

## Decision 01: Canonical Font Pairing Selection
- **Chosen**: **Clash Display** (Headings) + **General Sans** (Body & UI) from Fontshare.
- **Alternatives Considered**: Syne + Inter, Cabinet Grotesk + Satoshi, Helvetica Neue.
- **Reason for Choice**: Clash Display provides striking editorial edge with industrial geometric strength, reflecting the high-torque blender's culinary performance. General Sans offers Swiss-level legibility for technical data and Indian recipe names.
- **Impact**: Elevates the brand into the luxury D2C echelon alongside Beast Health and Dyson.

---

## Decision 02: Color Token Foundation & Semantic Abstraction
- **Chosen**: Crimson Red (`#FF003C`) reserved as a strategic accent on a palette of Carbon (`#141414`), Warm Ivory (`#F8F6F2`), and Pure White (`#FFFFFF`).
- **Alternatives Considered**: Monochromatic black/white, saturated red backgrounds.
- **Reason for Choice**: Excessive red induces anxiety and cheapens the product. Restricting red to primary actions, warranty shields, and rating stars ensures high visual impact and WCAG AA compliance.

---

## Decision 03: Reusable Component Library First
- **Chosen**: Building atomic components (`Button`, `Badge`, `Swatch`, `Container`, `Stack`) prior to composing pages.
- **Alternatives Considered**: Hardcoding JSX directly inside sections.
- **Reason for Choice**: Guarantees zero code duplication, exact Figma-to-React parity, and effortless maintenance across all future sections.

---

## Decision 04: Mega Menu Architecture & Information Grouping (Phase 02)
- **Chosen**: Asymmetric 2-column Mega Menu (3-col category sidebar + 9-col visual product grid with Clash Display titles, editorial cards, and subtle bottom discovery banner).
- **Alternatives Considered**: Full-screen overlay menu, simple text dropdown, multi-row mega menu without sidebar.
- **Reason for Choice**: The sidebar + grid layout provides instant category hopping without page reloads, preserves the user's scroll context, and gives maximum visual prominence to original Cüraa studio product photography.

---

## Decision 05: Dedicated Mobile Drill-Down Drawer Pattern (Phase 02)
- **Chosen**: Multi-level horizontal slide drill-down (`Root → Categories → Products`) with clear back buttons and fixed 44px+ tap targets.
- **Alternatives Considered**: Vertically expanding accordion lists inside mobile menu.
- **Reason for Choice**: Vertical accordions create excessively tall drawers that force users to scroll back and forth, losing spatial orientation. The horizontal drill-down maintains clean viewport boundaries and matches native iOS/Android navigation paradigms.

---

## Decision 06: Art-Directed Editorial Restraint in Header & Mega Menu (Phase 02)
- **High-Impact Announcement Bar**: Scaled announcement bar to 40–44px with high-contrast text, 1-click coupon code copy button (`COOKTOP5` with checkmark feedback), and pause-on-hover interaction. Removed distracting carousel dots to focus user attention on key promotional claims.
- **Removed Product Card Borders & Shadows**: Stripped away card borders, heavy drop shadows, and oversized corner radiuses inside the mega menu. Product photography now breathes naturally on a restrained warm ivory background (`#F8F6F2`).
- **Clean Category Sidebar with Precise Chevrons**: Replaced heavy SaaS borders with clean category tabs matching live curaahome.com (`Blend & Mix`, `Chop & Dice`, `Heat, Cook & Grill`, `Weigh & Measure`, `Kitchen Essentials`).
- **Preserved Authentic Navigation & Cüraa Identity**: Kept all 5 verified categories and authentic hardware assets without alterations.

---

## Decision 07: Retention & Modernization of Cüraa's Iconic Red Header Background
- **Chosen**: Original Cüraa Primary Red (`#FF003C`) header background with authentic pure white logo (`/assets/brand/logo-white.png`), pure white typography (`#FFFFFF`), white icons, and subtle underline hover transitions.
- **Alternatives Considered**: Generic white navigation bar, dark carbon navigation bar.
- **Reason for Choice**: Preserves the iconic Cüraa visual brand recall established on the live store while radically upgrading the typography to bold Cabinet Grotesk / Clash Display, improving legibility, alignment, and interactive behavior.

---

## Decision 08: Side Thumbnail Carousel Height Edge-to-Edge Alignment (Phase 03)
- **Chosen**: Side thumbnail carousel displays 7 visible thumbnails (more than 5) tightly distributed, locked 1:1 in height to the main image stage (`colHeight: 651px`, `mainHeight: 651px`, `topDifference: 0px`, `bottomDifference: 0px`). Active thumbnail uses clean `border-2 border-[#FF003C] rounded-[10px]` with zero scaling distortion or blurry ring. Mouse wheel scrolling (`onWheel`) enabled.
- **Reason for Choice**: Directly honors the authentic Cüraa desktop layout where the carousel aligns edge-to-edge with the main product stage, eliminating huge empty vertical gaps.

---

## Decision 09: Approved Compact Editorial Image Grid Architecture (Phase 04)
- **Chosen**: Strict image-led compact editorial grid (Direction A) utilizing verified Cüraa original artwork without synthetic backgrounds, artificial marketing copy, or decorative card nesting.
- **Measured Result**: Reduces total storytelling section height from >8,000px down to **1,897px** on desktop (a **76.3% vertical height reduction**), eliminating carousel fatigue while maintaining 100% legibility of original embedded engineering typography.

---

## Decision 10: Customer Reviews & Trust Guarantees
- **Asymmetric Editorial Layout**: 12-column split (Left 4 cols for rating summary; Right 8 cols for vertical editorial reviews) on Warm Ivory (`#F8F6F2`).
- **Authentic Content Fidelity**: Incorporates all verified customer reviews from the original Cüraa product page (Pravin Jagale, Poonam Kotwal, Mamta Bhupatkar, Rukmini Rai, Suresh Madhyan, Rishabh Singh) with actual unboxing photographs.
- **Interactive Filtering**: Real-time filtering by All Reviews, With Photos, and star rating.

---

## Decision 11: Primary Red Marquee & Unified Black Footer Architecture
- **Primary Red Marquee (`BrandMarquee.tsx`)**: High-contrast brand announcement banner on `#FF003C` with white Clash Display uppercase typography and `✦` sparkle separators.
- **Architectural Black Main Footer (`Footer.tsx`)**: Pure black (`#111111`) canvas with an open 4-column balanced architecture, natural text links, Chef Sanjyot Keer co-creation spotlight, monumental reversed Cüraa wordmark, and clean corporate copyright row.

---

## Decision 12: Version 02 (Awwwards-Inspired Swiss Editorial E-Commerce)
- **Chosen**: Dedicated separate route (`#v2`) and component architecture (`src/v2/`) implementing an Awwwards-inspired editorial e-commerce experience while leaving the approved V1 design 100% untouched.
- **Key Foundations**:
  - **Typography**: Clash Display Bold for impactful oversized headlines + General Sans for crisp technical specs and controls.
  - **Color Discipline**: Brand Red `#FF003C`, Warm Cream `#F4F0E8`, Deep Black `#111111`, and Pure White `#FFFFFF`. Flat tactile surfaces with crisp 1px borders.
  - **13 Complete Sections**:
    1. Minimal header with interactive mega menu.
    2. Bold product hero with complete shopping experience.
    3. Sticky product navigation.
    4. Cinematic storytelling: "Small appliance. Big energy."
    5. Interactive product anatomy: "Good things inside."
    6. Product features with asymmetric editorial layouts.
    7. Interactive recipe explorer: "What's cooking?"
    8. Chef collaboration with bold red canvas.
    9. Product video gallery: "See it. Blend it."
    10. Minimal technical specifications and package contents.
    11. Photography-led customer reviews.
    12. Minimal FAQ section.
    13. Animated red marquee and oversized brand footer.
  - **Zero AI Cliché**: Flat tactile surfaces, intentional negative space, domain-specific culinary copy, authentic assets, zero generic bento grids or purple gradients.
  - **Dual Viewport Parity**: Complete 1440px desktop design and fully responsive 390px mobile layout.

---

## Decision 13: Human-Crafted PDP Redesign & Zero Letter-Spacing Policy
- **Chosen**: Strict zero letter-spacing (`tracking-normal`) policy across all text and navigation, authentic Title Case capitalization, and retention of original Cüraa red brand header (`bg-brand`) and white logo (`/assets/brand/logo-white.png`).
- **Elimination of AI Clichés**: Replaced generic card wrappers and bento layouts with flat tactile surfaces, thin 1px `#E0DDD8` borders, asymmetric compositions, and authentic original photography.
- **Unified Storytelling Flow**: Integrated the Chef Sanjyot Keer collaboration seamlessly as Section 7 within `ProductStorytelling.tsx`, eliminating duplicate banners in `App.tsx` and creating a single, cinematic, cohesive culinary journey.

---

## Decision 15: Complete Technical Separation and Preservation of Version 01 & Version 02
- **Context**: The user is preparing two distinct, independent design directions for their UI/UX presentation:
  1. **Version 01**: The original product details page with the approved Cüraa primary red header (`bg-brand` / `#FF003C`), white logo, full purchase module, multi-banner image storytelling grid, video carousel, Chef collaboration banner, customer review slider, and brand footer.
  2. **Version 02**: An alternative, cinematic Awwwards-inspired design with a clean white header, authentic red logo, breadcrumb-free layout, consolidated 3-section storytelling, combined specifications & package unboxing, 5-shorts demonstration reels, and a brand-red marquee footer.
- **Architectural Isolation**:
  - `src/components/`: Houses exclusively Version 01 components. Restored directly from verified project checkpoints without guessing or approximations.
  - `src/v2/`: Houses exclusively Version 02 components, completely independent from `src/components/`.
  - Floating view switcher (`src/App.tsx`) provides instant seamless toggling across `Product PDP (V1)`, `Version 02 (NEW)`, `Components`, and `UX Research`.
  - Mandatory policy: From this point forward, all design modifications are strictly restricted to Version 02 unless the user explicitly requests changes to Version 01.




## Decision 16 — Version 02 Layered Product Story

Use original Cüraa photography and engineering illustrations as transparent WebP layers. The repository contains no verified blender mesh. The story uses one reverse-scrubbable GSAP timeline on desktop, short tap-driven transitions at compact widths, and direct navigation in reduced motion.

`productStoryV2.data.ts` owns the story copy, product layers and focus positions. `ProductExplodedView.tsx` applies motion frames to the physical layers and `useProductStoryMotion.ts` owns the timeline and scroll synchronization. The control simulation uses the original panel image and presents the mode descriptions alongside the product. The remaining original feature and lifestyle imagery sits below the stage within the same Version 02 storytelling block.
