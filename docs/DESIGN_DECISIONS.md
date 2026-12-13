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

---

## Decision 17 — Version 03 (Beast-Inspired + V1 Identity, Section 01: Header & Navigation)
- **Direction**: Preserve Version 01's recognizable Cüraa Crimson (`#FF003C`) `64px` sticky header and white logo alongside crisp white footer continuity, while pairing the body sections with a restraint-first Beast Health aesthetic and qualitative UX research improvements.
- **Typography Alignment**: Registered `'v3-display'` (`Clash Display`) and `'v3-body'` (`General Sans`) in `tailwind.config.js` to honor `AGENTS.md` typography mandates without altering existing V1/V2 utility classes.
- **Usability & Accessibility Fixes in `V3Header.tsx`**: Replaced V1's `alert()` cart placeholder and sub-44px mobile chevrons with `44×44px` hit boxes across announcement arrows, desktop icon buttons, and mobile nav controls; wired Search (`SearchOverlay`), Account (`LoginModal`), Cart (`CartDrawer`), and keyboard `Escape` dismissal.

---

## Decision 18 — Version 03 Section 02: Product Hero, Gallery, Assurance Grid & Sticky Bar
- **Gallery & Aspect Ratio**: Horizontal thumbnail strip directly below a `1:1` studio container prevents tall left-rail cramping and switches cleanly per `Crimson Red` vs `Slate Grey` colour selection.
- **Swatches Over Cards**: Replaced V1's `72px` photo variant boxes with compact `36px` circular swatches (`44×44px` hit target) showing outer selection ring, checkmark, and selected colour name.
- **Truthful Assurance & Accordions**: Used strictly verified `curaahome.com` terms (`10–12 Days` delivery, `Free Prepaid Delivery`, `2 Years Warranty`, `7 Days Returnable`, `Pan India After Sales Support`, `Secure Transaction`) paired with 4 focused accordions and real `V3PolicyModal` viewers.
---

## Decision 19 — Version 03 Complete Visual & Typography Refinement (Anek Latin + Inter + Original Content Only)
- **Typography Shift (`Anek Latin` + `Inter`)**:
  - **What was observed:** Earlier editorial fonts created an overly stylised / AI-template look across section dividers, while body copy mixed fallback font stacks.
  - **What changed:** Switched V3 tokens in `tailwind.config.js` and `index.html` to `Anek Latin` (SemiBold 600 for all headings/titles/subheadings) paired with `Inter` (400/500/600 for descriptions, nav, pricing, buttons `16px w600`, specs, reviews, FAQs).
  - **Why & Expected customer help:** Matches clean Indian home-appliance readability standards (Atomberg reference) and maintains strong typographic contrast without thin strokes or wide letter spacing.
- **Strict Hero Order & Interactive Polish**:
  - **What was observed:** Customer ratings sat *below* H1 and full descriptions stacked too vertically beside the gallery.
  - **What changed:** Placed compact clickable `4.9 · 106 Verified Reviews` above `BlendLab Pro 2.0`, added a 2-line preview with hover/focus `"See more"` popover box, used circular Red/Grey swatches, matched extended warranty & `QUANTITY` pill controls, kept 3×2 assurance grid, and added 4 concise accordions.
  - **How it helps customers:** Early social proof reassures shoppers immediately while keeping initial pricing and `Add to Cart` cleanly above the desktop fold.
- **Full-Page Natural Flow & Zero-Contradiction Content Audit**:
  - **What was observed:** V2 contained redundant scroll-pinned story chapters, generic marketing prose, a moving review marquee, and contradictory dry-spice/dishwasher FAQ text conflicting with official care photography (`herobanner08.webp` / `09`).
  - **What changed:** Consolidated V3 into 12 varied open-layout sections (`Intro -> What's Included -> Engineering -> Applications & Usage/Manual Cleaning -> Videos -> Philips-Style Specs Grid -> Atomberg-Style Reviews -> Reconciled FAQs -> Final Purchase -> V1 Carbon Footer`) grounded exclusively in verified `curaahome.com/products/blendlabpro2` copy and official photography.
  - **Validation status:** Expert heuristic refinement; actual conversion impact and customer comprehension remain pending qualitative usability testing and analytics validation.

---

## Decision 20 — Version 03 Hero Action Hierarchy, Inline Description & Full-Width Purchase Assurance Strip
- **Full-Width Viewport Frame (`70px` Gutters)**: Applied consistent desktop horizontal gutters (`px-5 sm:px-8 lg:px-[70px]`) without breadcrumbs above the Hero and moved the 6-item `V3PurchaseAssurance` strip below the Hero into an open, unboxed full-width 6-column centered editorial layout (`48px` line icons directly over bold title + subtitle/policy links on crisp white, avoiding decorative card borders).
- **Inline Description Disclosure & Clean Price/Rating Lines**: Removed `"· Free Prepaid Delivery across India"` below the price, simplified the rating line above H1 to a single gold star + dotted `4.9 (106)` link + `Verified Customer Reviews`, unified the price line onto one row (`₹5,699  M.R.P ₹8,999  37% off  Incl. of all Taxes`), and placed `"See more"` inline at the end of the 2-line preview text with a hover/focus/click popover card (`#v3-full-description-box`).
- **Purchase Action Alignment & Primary CTA Gradient**:
  - **What was observed:** Separate stacked Quantity + full-width CTAs elongated the right column relative to the `1:1` gallery.
  - **What changed:** Placed the `Quantity` stepper (`[ -  qty  + ]`, `10px` radius) beside a carbon-black `Add to Cart` button (`#141414`, `10px` radius), positioned directly above the full-width primary `Buy Now` button (`10px` radius) styled with Cüraa's crimson gradient (`linear-gradient(135deg, #ff032a 0%, #d40024 100%)`), followed by `Book a Live Demo`, `UPI 0% interest EMI`, direct PIN ETA input, and 3 concise accordions (`Product Description`, `Additional Information` with verbatim official `Net Quantity`, `Your order contains`, `Size`, `Weight`, and `Note` copy, and `Delivery and Warranty`). Updated Hero offers into a compact single-coupon card (`EXTRASAVING · Extra 5% Off · Get at ₹5,599`) with a `"See all coupons (2)"` expandable toggle revealing `SAVEMORE` (`Save Up to ₹100`). Added smooth 3.8s auto-scroll to `V3ProductGallery` with horizontal thumbnail tracking, hover/fullscreen pause, an accessible Play/Pause toggle button, and `prefers-reduced-motion` support. Applied the primary gradient across sticky/final CTAs.
  - **Responsive overflow fix:** Wrapped `V3Page` in `overflow-x-clip` (`0px` horizontal overflow on desktop `1440px` and mobile `390px`) and eagerly loaded video carousel thumbnails.
  - **Colour Swatches & Authentic Variant Switch (`herobanner01.webp` / `herobanner11.webp`)**: Hero colour selector uses square `68px` (`rounded-[10px]`) finish tiles showing the real product set (`herobanner01.webp` for Crimson Red and `herobanner11.webp` for Slate Grey) with an active `2px` `#141414` border and inline colour circle beside the selected label; the Sticky Bar variant selector includes matching colour circles and synced thumbnails across Hero, Sticky Bar, Cart Drawer, and Final Purchase banner.
- **Warm Alabaster Hero + Assurance (`#FAF7F4`) & Crisp White Below-Hero Flow**: Kept `#FAF7F4` seamlessly across both `V3ProductHero` and the `V3PurchaseAssurance` strip directly beneath it (removing the divider between them so Hero and its 6 verified trust assurances form one unified purchase zone), while switching all lower editorial sections (`V3VersionOneStorySection`, `V3VideoSection`, `V3ChefStory`, `V3ReviewsSection`, `V3FaqSection`) to `#FFFFFF`. Applied a soft green highlight container (`#F2FBF6` / `#16834B`) on the Hero coupon card.
- **Complete Version 01 Official Product Imagery in V3 (`V3VersionOneStorySection.tsx` + `ChefCollaborationBanner`)**: Replaced intermediate AI-edited PNG cutouts below Purchase Assurance with all 15 authentic Version 01 story banners (`imageTop.webp`, `slider1-1..3`, `slider2-1..3`, `sliderThird.webp`, `slider3-1..2`, `slider4-1..2`, `slider5-1..2`, `lastSlider.webp`) inside `#FAF7F4` full-width `70px`-gutter carousels with frosted-glass arrows and lightbox support, followed by `ChefCollaborationBanner` (`cheimage.png`), while retaining verified Videos, Specs Table, Reviews, FAQs, Final Purchase, and Footer.
- **Chef Story from V2, Removed Standalone Specs Section & Main-Website `See it in action`**: Replaced the red `ChefCollaborationBanner` with Version 2's architectural `ChefStory` spread (`"from a chef's kitchen, To yours."`), removed the redundant standalone `V3SpecsSection` (keeping core specs in the Hero `Additional Information` tab and story banners), and styled `V3VideoSection` (`See it in action`) on `#FAF7F4` directly after the main website's clean horizontal 9:16 Shorts cards.
- **Section Sequence Finalisation (`See it in action -> ChefStory` & Pre-Footer Simplification)**: Positioned Version 2's `ChefStory` (`"from a chef's kitchen, To yours."`) directly below `See it in action` (`V3VideoSection`), and removed the standalone `V3FinalPurchaseSection` above `V3Footer` since the synchronized persistent sticky purchase bar already serves conversion access across the lower page without extra card bloat.
- **Footer Parity with Official `curaahome.com` Site (`V3Footer.tsx`) & Smart Sticky Auto-Hide**: Replaced muted small footer typography and icon-heavy layout with structural parity from `curaahome.com/products/blendlabpro2`: primary Crimson Red scrolling ticker strip (`#FF003C`, `18–21px` SemiBold white typography for `"Upgrade Your Everyday Cooking ✦ Tools You'll Love Using ✦ Real Cooking. Real Tools."`), `#212121` main body + crisp `#3B3B3B` bottom bar, red Cüraa logo (`/assets/brand/logo.webp`), circular social icons, left-column clean `Get in touch` contact lines + `Sanjyot Keer` / `Founder, Your Food Lab` summary, and full `16px` crisp white links across `Quick Links`, `Policies` (including `Delete Your Account`), and `Other`. Configured `V3StickyPurchaseBar` to hide automatically once shoppers scroll into `#faq` or `V3Footer` so FAQ questions and footer links stay unobstructed.
- **Customer Review Section Fidelity (`V3ReviewsSection.tsx`) & Slider 2 Cleanup**: Recreated the live `https://curaahome.com/products/blendlabpro2` review architecture (`TRUSTED BY LAKHS`, `5,000+ Reviews from Cüraa Owners`, `4.9 out of 5` + 104/2 distribution + `Write a Review` modal + star filter pills `All Reviews (106)`..`1 ★ (0)`, verified buyer 3-column masonry cards with real names/photos/pagination, and bottom 4-column trust card) using **Anek Latin** headings and **Inter** (`14.5px–15.5px`) WCAG AA readable text, smoothly linked from the Hero rating anchor (`#reviews`). Also removed redundant `slider2-2.webp` from Story Slider 2 (`V3VersionOneStorySection.tsx`) following the dedicated `V3ChefStory` section, and added an accessible floating `V3BackToTop` control that clears the sticky bar.
- **Editorial Centered FAQ (`V3FaqSection.tsx`)**: Simplified the FAQ section to a clean centered single-column layout (`max-w-[780px]`) with centered `Frequently Asked Questions` heading and minimal `+ / -` hairline accordion rows on `#FAF7F4`.
  - **Validation status:** Expert layout and visual hierarchy refinement; qualitative usability testing and analytics validation remain pending.

---

## Decision 21 — Chef Sanjyot Keer Brand Story Section (`V3ChefStory.tsx`)
- **Observation:** The founder's information was placed near the footer of the original website (`curaahome.com/products/blendlabpro2`) and received limited visual attention.
- **Design decision:** Introduced a dedicated editorial founder section (`V3ChefStory.tsx`) aligned to the page container (`px-[70px]`), featuring the original Chef Sanjyot Keer photograph (`/Images/sanjayimage.png`) on the left, concise verified founder details (`FOUNDER_INFO.bio`, 46 words) and the verified `3 Lakh+` households reference on the right, **Anek Latin** (`58px` SemiBold desktop / `36px` mobile) for headings (`"From a chef's kitchen, to yours."`) and **Inter** (`16px` / `1.6` line-height) for body text. Removed unverified quotes, `"100% Chef-first engineering"`, heavy photo shadows, decorative background watermarks, and extra vertical spacing to reduce overall section height cleanly by over 25%.
- **Expected benefit:** Helps customers understand the people behind the product and may build greater confidence in the brand.
- **Validation status:** Pending actual customer interviews and usability validation; no claim of measured trust improvement is asserted.



