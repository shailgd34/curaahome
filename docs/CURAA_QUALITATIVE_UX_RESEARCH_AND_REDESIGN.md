# Cüraa BlendLabPro 2.0 — Qualitative UX Research & Product Detail Page Redesign Case Study

> **Prepared by:** Senior Product Designer, UX Researcher & E-Commerce UX Specialist  
> **Project:** Cüraa BlendLabPro 2.0 Product Detail Page (PDP) — Qualitative Research & Next-Iteration Redesign Specification  
> **Original Website:** https://curaahome.com/products/blendlabpro2  
> **Current Redesign:** https://curaahome.vercel.app/  
> **Target FigJam Board:** https://www.figma.com/board/JL5hepi8wDZH0ec45hnLaA/C%C3%BCraa-%E2%80%94-Blend-Beyond-Ordinary-%7C-BlendLabPro?node-id=0-1&t=0SKO9sn5yPglTU8l-1  
> **Date:** December 13, 2026

---

## FigJam MCP Sync Status & Board Blueprint

### Blocker Notice (Verified Tool Output)
When attempting to inspect and populate the target FigJam board (`fileKey: JL5hepi8wDZH0ec45hnLaA`), the connected Figma MCP server returned:
- **`get_figjam` error:** *"Figma could not access the requested file. Recovery Instructions: Check that the file key comes from the intended Figma file's URL and that the Figma account used for this request has access to that file."*
- **Authenticated MCP Account (`whoami`):** `shailash singh` (`shailashs79@gmail.com`, Starter plan `shailash singh's team`, `user_id: 1041940900126019045`).
- **Resolution Required:** Grant edit access on `JL5hepi8wDZH0ec45hnLaA` to `shailashs79@gmail.com` (or reconnect Figma MCP with the owning account) and verify plan MCP call quota. Once granted, this complete structured document and the captured screenshots in [`docs/research-screenshots/`](file:///e:/curaahome/docs/research-screenshots) can be mapped 1:1 onto the single FigJam canvas using the colour legend and section structure below.

### FigJam Visual System & Colour Legend

| Token / Role | HEX | Usage on FigJam Canvas |
| :--- | :--- | :--- |
| **Canvas Background** | `#F8F8F5` | Primary warm-neutral research board background |
| **Primary Text** | `#1C1C1C` | Section headings, card titles, primary analysis copy |
| **Secondary Text** | `#666666` | Captions, metadata, timestamps, evidence IDs |
| **Research Evidence** | `#E3EDFF` | Verified observations, Baymard/NNg citations, customer feedback cards |
| **Identified Problems** | `#FFE5E5` | Usability issues, heuristic violations, conversion blockers |
| **Customer Concerns** | `#FFF1CC` | Purchase hesitations, pain points, unanswered buyer questions |
| **Proposed Solutions** | `#E3F2E5` | Section redesign specs, IA improvements, wireframes |
| **Design Rationale** | `#EDE5FA` | UX laws, rationale, trade-offs, validation methods |
| **Neutral Information** | `#F0F0F0` | Legends, disclaimers, technical tables, metadata blocks |

- **Documentation Typography:** Inter (Regular 400, Medium 500, SemiBold 600, Bold 700).
- **Product UI Concept Typography:** Cüraa brand typography and colour system (see Phase 08 for live-code vs design-system audit).

---

# PHASE 01 — PROJECT DISCOVERY

## Section 01: Project Overview

| Field | Verified Project Context |
| :--- | :--- |
| **Project Name** | Cüraa BlendLabPro 2.0 — Qualitative UX Research & PDP Next-Iteration Redesign |
| **Product Introduction** | **Cüraa BlendLabPro 2.0** is a 1200W high-torque personal blender and wet-grinding appliance positioned as a compact, countertop-friendly alternative/companion to traditional Indian mixer grinders. Key verified hardware specifications: 1200W pure copper motor, 22,000 RPM no-load speed, 6-leaf SUS304 stainless steel blade assemblies, digital LED countdown timer with Smart Blend (45s), Power Blend (60s), Pulse Blend, and ON/OFF controls, two Eastman Tritan™ BPA-free jars (1000ml Tall Jar + 700ml Short Jar), Sipper Lid, Storage Lid, Spatula, and 2-Year Warranty (available in Crimson Red and Slate Grey at ₹5,699 vs MRP ₹8,999). |
| **Brand Introduction** | **Cüraa** ([curaahome.com](https://curaahome.com), operated by Mojojojo Creators Private Limited, Andheri West, Mumbai; previously branded alongside *YFL Home*) is an Indian D2C kitchenware brand co-founded with celebrity chef **Sanjyot Keer** (*Your Food Lab*). Cüraa states it brings chef-led, thoughtful kitchen essentials to 3–4 lakh+ Indian households across categories including Blend & Mix, Chop & Dice, Heat/Cook/Grill, Weigh & Measure, and Kitchen Essentials. |
| **Project Background** | The original Shopify product detail page (`https://curaahome.com/products/blendlabpro2`) relies heavily on stacked raster promotional banners with embedded text, crowded purchase controls, and legacy "YFL Home" branding. A first redesign (`https://curaahome.vercel.app/`) introduced an editorial layout, scroll-driven storytelling, interactive hotspots, and cleaner visual hierarchy. |
| **Current Redesign Status** | Live prototype deployed on Vercel (`https://curaahome.vercel.app/`). The client appreciates the premium editorial visual direction, but requires rigorous qualitative UX research, usability fixes, content consistency checks, missing functional sections, and evidence-backed justification for every design decision before final implementation. |
| **Project Scope** | End-to-end qualitative UX research, comparative audit of Original vs Current Redesign, competitor benchmarking (Indian & global blender/mixer-grinder PDPs), secondary customer research, problem framing, IA & purchase flow refinement, 22 section-wise design decisions with wireframes, visual/mobile/accessibility audits, and a future qualitative usability testing plan. Checkout flow redesign is out of scope unless triggered by cart/pincode interaction states. |
| **Role & Responsibilities** | **Senior Product Designer, UX Researcher & E-Commerce UX Specialist:** Conduct unbiased heuristic & accessibility audits, synthesise secondary qualitative evidence, establish information architecture, specify wireframes and high-fidelity UI concepts grounded in Cüraa's brand identity, and define measurable validation plans without fabricating metrics. |
| **Research Approach** | Qualitative, evidence-classified secondary research combining live DOM/visual inspection of both Cüraa sites, Baymard Institute PDP UX guidelines, Nielsen Norman Group heuristics, competitor PDP analysis, and public buyer feedback across Indian e-commerce & community channels. |
| **Expected Deliverables** | Structured UX research repository, annotated screenshots of original & redesigned PDPs, competitor matrix, affinity map, proto-personas, JTBD, customer journey map, HMW & prioritisation matrix, IA & user flow, 22 detailed section design decisions (A–L), visual/mobile/accessibility audits, testing plan, and traceability matrix. |
| **Project Constraints** | (1) No direct access to Cüraa customers, GA4/Shopify analytics, heatmaps, or internal support logs. (2) Preserve Cüraa's existing brand identity (`#FF003C` Crimson, `#141414` Carbon, `#F8F6F2` Ivory) and authentic hardware specs without inventing features or reviews. (3) Address dry-grinding hardware limits honestly per manufacturer notes. (4) Account for India mobile-first bandwidth and mid-range smartphone performance. |

### Why This Project Requires More Than Visual Improvements
A purely aesthetic redesign makes the page look premium, yet real DOM inspection of `https://curaahome.vercel.app/` reveals that visual polish alone did not resolve—and in places introduced—critical e-commerce friction:
1. **Factual Product Contradictions:** The redesign's Food Gallery and FAQ #12 actively promote dry spice grinding (turmeric, cumin, black pepper), whereas the Hero *Details* drawer and the original Cüraa FAQ explicitly warn customers to **avoid dry grinding** because friction heat fogs Tritan jars. Visual beauty cannot prevent returns caused by conflicting usage guidance.
2. **Broken & Bloated Content Architecture:** On the live Vercel redesign, desktop page height expanded from `11,075px` (original) to `18,756px` (+69%), 5 food gallery images failed to render due to unencoded spaces/lazy loading issues, and 57 mobile interactive targets remain under `44×44px`.
3. **Missing Decision-Support Modules:** Key Indian buyer questions—*Which Cüraa model suits me (BlendLabPro 2.0 vs BlendLab 400W vs ChopLab Pro)? Which jar/blade handles wet vs tough ingredients? How do I clean under the gasket without damaging the seal? What exactly comes in the box visually?*—still lack dedicated, scannable sections.

---

## Section 02: Business Objectives

| # | Business Objective | Connected Customer Objective | Current Gap / Hypothesis (Unvalidated) |
| :--- | :--- | :--- | :--- |
| **BO-01** | **Improve product understanding** | Quickly grasp what BlendLabPro 2.0 is, how it differs from a regular Indian mixie, and what tasks it handles in 10 seconds. | Original hides clarity behind dense widgets; redesign hero still lacks a visual scale/what's-in-the-box cue and repeats benefits across 4 separate story modules. |
| **BO-02** | **Communicate product differentiation** | Understand why a 1200W compact extractor costs ₹5,699 instead of a ₹2,999 Wonderchef 500W Nutri-Blend or ₹3,500 Philips 750W mixie. | Needs side-by-side capability clarity (22,000 RPM, SUS304 6-leaf blade, LED countdown presets, Tritan jars, all-metal/durable drive) without exaggerating dry-grinding claims. |
| **BO-03** | **Strengthen perceived value** | Feel confident that the price reflects durable materials, included accessories (2 jars, 2 blade bases, sip/storage lids, spatula), and chef-tested quality. | Box contents are buried inside a collapsed text accordion in both Original and Redesign. |
| **BO-04** | **Improve brand credibility** | Verify that Cüraa is a legitimate Indian brand with real service support, transparent policies, and authentic Chef Sanjyot Keer involvement. | Legacy "YFL Home" naming appears on product stickers and FAQs alongside "Cüraa", creating mild brand confusion. |
| **BO-05** | **Reduce purchase hesitation** | Resolve fears around leakage, noise, plastic jar durability/fogging, cleaning effort, and warranty claim hassle before paying. | Cleaning instructions, cycle-time limits (60s max), and dry-grinding cautions are hidden or contradicted. |
| **BO-06** | **Simplify purchase decisions** | Select the right variant (Red vs Grey), warranty option, and Cüraa model without cognitive overload. | Redesign has no comparison between BlendLabPro 2.0 (1200W, ₹5,699) and BlendLab (400W, 3 jars incl. steel, ₹3,399). |
| **BO-07** | **Improve mobile shopping experience** | Browse gallery images, tap variants, check delivery PIN, and add to cart comfortably using one thumb on a 390px screen. | 57 interactive elements on the redesign mobile viewport measure under 44×44px; coupon buttons are 26px tall. |
| **BO-08** | **Reduce avoidable customer support queries** | Find delivery timelines, pincode serviceability, care instructions, and warranty policy terms directly on the PDP. | Original says `10-12 Days`, Redesign says `7-10 Days` in pincode checker; "Read policy" links in Hero jump to `#specs` where no full policy exists. |
| **BO-09** | **Support potential conversion improvements** | Complete add-to-cart or checkout smoothly without hunting back up an 18,000px page. | Mobile sticky bar lacks variant indicator; desktop sticky bar hides `Buy Now` and skips `Pincode` / `Reviews` quick-trust cues. *(Note: No conversion uplift is claimed prior to live testing.)* |

---

## Section 03: Research Objectives

Core qualitative questions guiding this investigation:
1. **First-Screen Comprehension:** Can a first-time Indian visitor immediately understand what BlendLabPro 2.0 does, who it is for, and why it is priced at ₹5,699 within the first viewport?
2. **Performance Evaluation:** Can shoppers realistically evaluate wet blending, batter/chutney grinding, and ice crushing performance from static renders, or do they need real kitchen demonstrations with ingredients, textures, and realistic sound context?
3. **Jar & Blade Clarity:** Do customers understand the functional difference between the 1000ml Tall Jar and 700ml Short Jar, why two blade bases are included, and what the Sipper vs Storage lids do?
4. **Ingredient & Task Boundaries:** Can shoppers tell clearly what ingredients the appliance handles well (smoothies, shakes, chutneys, wet pastes, soaked idli/dosa batter, dates) versus where caution is needed (dry spice grinding heat/fogging, >60s continuous cycles)?
5. **Pricing, Offers & Purchase Clarity:** Are the selling price (₹5,699), MRP (₹8,999), coupon codes (`CURAABF10`, `EXTRASAVING`), EMI (`Pay ₹1,425 now`), and optional extended warranty (`+₹549` / `+₹899`) transparent without feeling cluttered or conflicting?
6. **Delivery, Warranty & Returns:** Can buyers easily verify delivery timelines, PIN serviceability, 2-year warranty vs extended warranty coverage, and 7-day return eligibility before clicking Buy Now?
7. **Objections & Ownership Friction:** What post-purchase worries (noise levels in apartments, gasket leakage, turmeric staining/fogging on Tritan, cleaning under blades, spare parts availability) could stop a buyer from converting?
8. **Mobile Usability:** Does the 390px mobile flow allow effortless image swiping, smooth vertical scrolling without scroll-jacking/pinning traps, and error-free tapping?

---

## Section 04: Research Methodology

### Visual Research Process

```
[1. Secondary UX Research] ──► [2. Competitor Analysis] ──► [3. Dual Website Audit]
         (Baymard, NN/g)            (Wonderchef, Kuvings,         (Original vs Current
                                     NutriBullet, Ninja,           Redesign DOM + Visuals)
                                     Philips, Atomberg)
                                                                          │
┌─────────────────────────────────────────────────────────────────────────┘
▼
[4. Secondary Customer Feedback] ──► [5. Affinity Mapping & Synthesis] ──► [6. Problem Definition & HMW]
   (Public reviews: Amazon/Flipkart/     (5 Need Clusters, Proto-Personas,    (Root Causes, Severity,
    Reddit/YouTube/Cüraa site)           JTBD, Journey Map)                   Impact/Effort Matrix)
                                                                          │
┌─────────────────────────────────────────────────────────────────────────┘
▼
[7. IA & Purchase Flow] ──► [8. 22 Section Design Decisions] ──► [9. Qualitative Validation Plan]
   (17-Zone PDP + Edge        (Screenshots, Wireframes,           (Unmoderated/Moderated
    States)                    Hi-Fi Concepts, Rationale)          Think-Aloud Protocol)
```

### Method Rationale

| Method | Why Used in This Project |
| :--- | :--- |
| **Live Dual-Site Inspection (Playwright + Code Audit)** | Captures authentic rendered desktop (`1440px`) and mobile (`390px`) screenshots, measures real scroll height, detects broken images, verifies tap targets, and reveals code-level discrepancies (e.g., typography config drift, contradictory copy). |
| **Nielsen's 10 Usability Heuristics** | Provides a disciplined, standardised expert framework to diagnose interaction, consistency, error-prevention, and documentation flaws across both Original and Redesign. |
| **Baymard Institute PDP Research** | Supplies empirically grounded e-commerce benchmarks on product galleries, shipping transparency, specification tables, review filtering, and sticky purchase bars where direct Cüraa analytics are absent. |
| **Competitor PDP Benchmarking** | Identifies category norms and differentiation white space across Indian and global bullet/personal blenders and traditional mixer grinders. |
| **Secondary Customer Review Mining** | Surfaces real-world kitchen pain points (gasket leaks, noise, jar fogging/staining, blade cleaning, spare parts) from public Indian buyer discussions without inventing interviews. |
| **Affinity Mapping, Proto-Personas, JTBD & Journey Mapping** | Translates raw qualitative evidence into structured user mental models, decision blockers, and section-level page requirements. |
| **Traceability Matrix & Usability Test Plan** | Links every proposed UI change back to evidence/hypothesis and defines an objective protocol to validate assumptions with real participants later. |

### Evidence Classification System

Every claim across this board is tagged with one of six strict classifications:
1. **`[VERIFIED WEBSITE OBSERVATION]`** — Directly observed in live DOM/screenshots of `curaahome.com` or `curaahome.vercel.app` or verified source code.
2. **`[PUBLISHED UX RESEARCH]`** — Grounded in Baymard Institute or Nielsen Norman Group published guidelines.
3. **`[PUBLIC CUSTOMER FEEDBACK]`** — Observed in public reviews/discussions (Amazon/Flipkart summaries, Reddit, YouTube, EverythingBetter, or verified Cüraa owner reviews on `curaahome.com`).
4. **`[COMPETITOR OBSERVATION]`** — Directly observed on competitor PDPs or verified public specs.
5. **`[DESIGN HYPOTHESIS]`** — Expert UX inference or proposed causal link not yet tested with Cüraa buyers.
6. **`[PENDING VALIDATION]`** — Item requiring future usability testing, stakeholder confirmation, or live analytics.

---

# PHASE 02 — WEBSITE AUDIT

## Section 05: Original Website Analysis (`https://curaahome.com/products/blendlabpro2`)

### Technical Snapshot (Measured via Headless Chrome, Dec 13, 2026)
- **Page Title:** `BlendLabPro 2.0 1200W Mixer Grinder | CÜRAA`
- **Desktop (`1440×900`):** Total scroll height `11,075px` | `56` images (`1` broken CloudFront asset, `12` missing `alt` attributes) | `H1` font `__anekLatin` (`44px`), body font system UI stack (`-apple-system, BlinkMacSystemFont, Segoe UI, Roboto...`, `16px`).
- **Mobile (`390×844`):** Total scroll height `9,092px` | `0` horizontal overflow | `65` interactive elements smaller than `44×44px` (including `32×32px` header icons, `24×24px` gallery arrows, `26px`-tall coupon Copy button, `40px`-tall mobile sticky Buy Now / Add to Cart buttons).
- **Screenshots Captured:**
  - Desktop Hero: [`original-desktop-hero.png`](file:///e:/curaahome/docs/research-screenshots/original-desktop-hero.png)
  - Mobile Hero: [`original-mobile-hero.png`](file:///e:/curaahome/docs/research-screenshots/original-mobile-hero.png)
  - Full Desktop & Scroll Bands: [`original-desktop-full.png`](file:///e:/curaahome/docs/research-screenshots/original-desktop-full.png), [`scroll-1`](file:///e:/curaahome/docs/research-screenshots/original-desktop-scroll-1.png) to [`scroll-8`](file:///e:/curaahome/docs/research-screenshots/original-desktop-scroll-8.png)

### What the Original Website Does Well (Retain)
- **Immediate Hero Trust & Offer Richness:** Surfaces `5.0 ★ | 106 Verified Reviews`, exact savings (`Save ₹3,300 | 37% OFF`), EMI breakdown (`Pay ₹1,425 now at 0% interest EMI on UPI`), PIN code delivery checker, and 6-pillar service guarantees directly in the buy box.
- **Sticky Mobile Dual CTA:** Keeps both `Buy Now` and `Add to Cart` pinned to the bottom on `390px` mobile.
- **Interactive Review Filtering & Photo Proof:** Review summary box has clickable `5★ (104)`, `4★ (2)`, `3★ (0)`, `2★ (0)`, `1★ (0)` filter bars and customer unboxing photos.
- **Product-Specific FAQs:** Addresses real Indian buyer questions (dry spices, idli/dosa batter, continuous run time, jar material, dishwasher safety, dates, hard vegetables).
- **Consistent Brand Header Identity:** Iconic Cüraa Crimson (`#FF003C`) header with crisp white wordmark and clear category triggers (`Products`, `Warranty`, `Spare Parts`).

### Section-by-Section Audit (Header to Footer)

#### 1. Announcement Bar & Primary Header (`original-desktop-hero.png`, `original-mobile-hero.png`)
- **Purpose:** Communicate sitewide offers, brand identity, navigation, search, account, and cart.
- **Observed Usability Issue:** Desktop header icons (`Search`, `Sign in`, `Cart`) are `32×32px`; mobile header hamburger, search, account, and cart are `32×32px`. `SALE` is visually undifferentiated from `Gift Cards`, and `Suggestions` is an ambiguous nav label.
- **Why It Is a Problem:** Sub-44px tap targets increase mis-taps on mobile; vague labels (`Suggestions`) force users to hover/click to understand what lies inside.
- **Potential Customer Impact:** Frustration tapping cart/search on phones; missed spare parts or recipe guidance.
- **Potential Business Impact:** Lower discovery of high-intent navigation paths (`Spare Parts`, `Warranty`).
- **Relevant UX Principle:** Fitts's Law; NN/g Heuristic #2 (*Match between system and real world*).
- **Improvement Opportunity:** Retain high-recognition header, enlarge mobile touch targets to `≥44×44px`, rename/clarify `Suggestions`, and preserve prominent `Spare Parts` & `Warranty` access.
- **Supporting Evidence:** `[VERIFIED WEBSITE OBSERVATION]` (`site-audit.json`: mobile header buttons `32×32px`).
- **Priority:** Medium (P1).

#### 2. Hero Left Column: Product Image Gallery & Coupon Block (`original-desktop-hero.png`)
- **Purpose:** Visually showcase the product, accessories, Chef Sanjyot Keer association, and available checkout coupons.
- **Observed Usability Issue:** (a) Main photo carries a large circular red `"2 Year Warranty"` sticker directly over the kitchen background; (b) `EXTRASAVING` and `SAVEMORE` coupon cards sit awkwardly *below the product photo* in the left column rather than beside pricing/CTA in the right buy column; (c) grey variant is selected by default while brand hero collateral focuses on Crimson Red; (d) 12 images across the page lack `alt` attributes.
- **Why It Is a Problem:** Coupons below the image split purchase decision information across two columns; baked-in badges clutter photography; thumbnail scroll arrows are `28×28px` (desktop) / `24×24px` (mobile).
- **Potential Customer Impact:** Buyers scanning the right buy column may miss `EXTRASAVING` / `SAVEMORE` or fail to inspect all 8+ thumbnails.
- **Potential Business Impact:** Unnecessary hesitation over final net price; accessibility non-compliance.
- **Relevant UX Principle:** Baymard Product Image Gallery Guidelines; Proximity Principle (Gestalt).
- **Improvement Opportunity:** Move coupon offers cleanly into the right-column pricing zone; remove oversized sticker overlays from clean studio shots; ensure all thumbnails and arrows have clear signposting and `alt` text.
- **Supporting Evidence:** `[VERIFIED WEBSITE OBSERVATION]` + `[PUBLISHED UX RESEARCH]` (Baymard: 56% of users inspect images first).
- **Priority:** High (P0).

#### 3. Hero Right Column: Buy Box, Quantity, Warranty, CTAs & EMI (`original-desktop-hero.png`, `original-desktop-scroll-1.png`)
- **Purpose:** Enable variant selection, quantity choice, warranty upsell, purchase initiation, EMI discovery, delivery PIN check, and trust assurance.
- **Observed Usability Issue:** (a) Quantity control displays a single `+ Add` pill button instead of a standard `- 1 +` stepper; (b) 3 full-width stacked buttons (`Buy Now`, `Add to Cart`, `Book a Live Demo Now`) plus `Pay ₹1,425 now` card plus floating orange video & green WhatsApp FABs create severe visual competition; (c) `"2 Years Warranty - Read policy"` and `"7 days returnable - Read policy"` are static/non-specific; (d) `Delivery Timeline 10-12 Days` is long for metro D2C expectations without explaining dispatch vs transit; (e) `Details` accordion is collapsed by default, hiding box contents and the crucial dry-grinding warning.
- **Why It Is a Problem:** Competing visual weights blur primary vs secondary actions; floating orange/green buttons overlap variant swatches on `390px` mobile (`original-mobile-hero.png`).
- **Potential Customer Impact:** Choice overload; accidental taps on WhatsApp/Live Demo on mobile; missed box contents or usage restrictions.
- **Potential Business Impact:** Decision paralysis in the buy box; avoidable pre-sale or post-delivery queries.
- **Relevant UX Principle:** Hick's Law; Visual Hierarchy; NN/g Heuristic #8 (*Aesthetic and minimalist design*).
- **Improvement Opportunity:** Standardise `- 1 +` stepper, establish clear primary (`Add to Cart`) vs secondary (`Buy Now` / `Live Demo`) visual hierarchy, remove overlapping FABs over swatches on mobile, and surface key box contents & delivery clarity upfront.
- **Supporting Evidence:** `[VERIFIED WEBSITE OBSERVATION]` (`original-mobile-hero.png` shows orange/green FABs right beside variants; `site-audit.json`: `Copy` button `78×26px`).
- **Priority:** Critical (P0).

#### 4. Storytelling & Feature Graphics (`original-desktop-scroll-1.png` to `scroll-5.png`)
- **Purpose:** Communicate motor power, digital controls, internal durability, stability features, specifications, and culinary applications.
- **Observed Usability Issue:** Almost the entire product story consists of **flat raster images/carousels with baked-in text** (`Blending. Reinvented.`, `Engineered for durability`, `Suction Feet Keep it Steady`, `Mounting Rubber Pads`, `Spillage Hole`, `Hands-free Operation`, `What Will You Blend Today?`), plus a broken CloudFront image (`7-1-f13215554d42fb53.webp`).
- **Why It Is a Problem:** Rasterised text cannot reflow on `390px` screens, fails screen readers, cannot be translated/indexed, and forces users to click blind carousel arrows (`40×40px` desktop / `24×24px` mobile) to uncover hidden engineering details.
- **Potential Customer Impact:** Mobile users squint at tiny embedded text; key features (like safety lock or cooling vents) are skipped inside auto/manual carousels.
- **Potential Business Impact:** Weakened technical differentiation at ₹5,699; broken image harms trust.
- **Relevant UX Principle:** Baymard (*Feature Highlights vs Walls of Text / Carousels*); WCAG 2.2 AA (1.4.5 Images of Text).
- **Improvement Opportunity:** Convert baked-in text banners into live responsive HTML/CSS typography paired with clean photography, keeping original renders intact without text overlays.
- **Supporting Evidence:** `[VERIFIED WEBSITE OBSERVATION]` (`site-audit.json` recorded only `2` HTML headings `H1` and `H2` across the entire `11,075px` page!).
- **Priority:** High (P1).

#### 5. Video Demonstrations (`"See it in action"`, `original-desktop-scroll-6.png`)
- **Purpose:** Show BlendLabPro 2.0 working in real kitchens.
- **Observed Usability Issue:** Video cards render as **5 solid black vertical rectangles** before user interaction/playback in `original-desktop-scroll-6.png`, with no visible poster thumbnails, titles, or duration labels.
- **Why It Is a Problem:** Users cannot tell what each video shows (smoothie vs chutney vs cleaning) and may assume the section failed to load.
- **Potential Customer Impact:** Low video engagement; unanswered performance questions.
- **Potential Business Impact:** Wasted video assets that fail to build performance confidence.
- **Relevant UX Principle:** NN/g Heuristic #1 (*Visibility of system status*); Baymard Video Discovery Guidelines.
- **Improvement Opportunity:** Display crisp poster thumbnails, descriptive culinary titles, duration/muted indicators, and clear play affordances.
- **Supporting Evidence:** `[VERIFIED WEBSITE OBSERVATION]` (`original-desktop-scroll-6.png`).
- **Priority:** High (P1).

#### 6. Customer Reviews (`original-desktop-scroll-6.png`, `original-desktop-scroll-7.png`)
- **Purpose:** Provide verified social proof with ratings distribution, buyer photos, and paginated cards.
- **Observed Usability Issue:** (a) Section heading claims `"5,000+ Reviews from Cüraa Owners"` directly above a widget showing **`106` total reviews (`104` five-star, `2` four-star)** and a `"Trusted by Lakhs"` pill (while Chef bio says `three lakh`, Trust Banner says `400K+ Homes`); (b) Initial load in DOM text showed `All Reviews (0)` briefly before hydrating; (c) Paginated 3-column grid (`1 / 12`) lacks keyword search or recipe-tag filtering; (d) Review `Mamta Bhupatkar` has title `"Still haven't started using it"` featured on page 1.
- **Why It Is a Problem:** Conflicting numbers (`5,000+` vs `106`, `3 Lakh` vs `400K+`) undermine authenticity; unsearchable pagination hides relevant feedback (e.g., noise or batter performance).
- **Potential Customer Impact:** Skepticism about review authenticity; difficulty finding specific use-case proof.
- **Potential Business Impact:** Reduced trust at checkout.
- **Relevant UX Principle:** Baymard Ratings & Reviews UX; NN/g Heuristic #4 (*Consistency*).
- **Improvement Opportunity:** Align exact verified review counts (`106`), consolidate customer photo gallery traversal, allow keyword/topic filtering, and fix inconsistent household claims.
- **Supporting Evidence:** `[VERIFIED WEBSITE OBSERVATION]` + `[PUBLISHED UX RESEARCH]` (Baymard: 65% of sites mishandle review distribution/photo traversal).
- **Priority:** High (P1).

#### 7. Trust Banner & FAQs (`original-desktop-scroll-7.png`, `original-desktop-scroll-8.png`)
- **Purpose:** Reassure authenticity/returns and answer pre-purchase technical questions.
- **Observed Usability Issue:** (a) FAQ #1 says *"We recommend avoiding the use of BlendLab Pro 2.0 for grinding dry spices..."* — buried near the bottom in a collapsed accordion; (b) Two FAQs still read **"YFL BlendLab Pro 2.0"** instead of Cüraa; (c) Last FAQ item is vaguely labelled **"More details"**; (d) Zero FAQs on cleaning under the gasket, spare parts availability, or noise decibel expectations with concrete context.
- **Why It Is a Problem:** Hiding dry-grinding limits in a collapsed bottom FAQ while marketing "Masala Grinder / Spice Mixes" visuals leads buyers to misuse the Tritan jar.
- **Potential Customer Impact:** Post-purchase surprise over dry spice limitations or jar fogging; confusion between YFL Home and Cüraa.
- **Potential Business Impact:** Higher return/complaint volume.
- **Relevant UX Principle:** NN/g Heuristic #5 (*Error prevention*) & #10 (*Help and documentation*).
- **Improvement Opportunity:** Move ingredient suitability & jar/blade rules into a visual guide above FAQs; unify brand naming to Cüraa; replace "More details" with explicit warranty/support FAQs.
- **Supporting Evidence:** `[VERIFIED WEBSITE OBSERVATION]`.
- **Priority:** Critical (P0).

#### 8. Footer (`original-full-text.txt`, `site-audit.json`)
- **Purpose:** Provide brand story, support contacts, user manuals, warranty registration, and legal policies.
- **Observed Usability Issue:** Comprehensive policy links (`Return Policy`, `Shipping Policy`, `Warranty Policy`, `Extended Warranty Policy`, `User Manuals`) exist, which is good, though the dark grey `#3B3B3B` footer (`831px` height) repeats Chef Sanjyot Keer's bio and lacks clear visual grouping between support actions and legal boilerplate.
- **Priority:** Low (P2).

---

## Section 06: Current Redesign Analysis (`https://curaahome.vercel.app/`)

### Technical Snapshot (Measured via Headless Chrome + Source Inspection, Dec 13, 2026)
- **Page Title:** `Cüraa — Blend Beyond Ordinary | BlendLabPro 2.0`
- **Desktop (`1440×900`):** Total scroll height **`18,756px`** (+69% taller than the `11,075px` original) | `51` images (**`5` broken images** in `FoodGalleryStory`: `Strawberry Smoothie Pour-4.png`, `Vibrant Turmeric and Spice Still Life-6.png`, `lifestyle-nuts.webp`, `Vibrant Coriander Chutney Still Life-5.png`, `lifestyle-everyday.webp`) | `0` missing `alt` attributes | `35` HTML headings.
- **Typography Audit (Code vs Docs Discrepancy):** Live CSS computes **`"Instrument Sans", sans-serif`** for all headings and body (and `"Instrument Serif"` for italic accents) because [`tailwind.config.js`](file:///e:/curaahome/tailwind.config.js#L45-L56) overrides `font-heading`, `font-display`, `font-clash`, and `font-body` to `"Instrument Sans"` — even though `AGENTS.md`, `DESIGN_SYSTEM.md`, and `fonts.css` specify **Clash Display** and **General Sans**.
- **Mobile (`390×844`):** Total scroll height **`13,712px`** | `0` horizontal overflow | **`57` interactive elements under `44×44px`** (e.g., announcement chevrons `14×14px`, header action buttons `40×40px`, gallery arrows `36×36px`, coupon buttons `26px` height, warranty checkbox `14×16px`, quantity `-`/`+` `40×40px`).

### What the Current Redesign Already Improved
1. **Clean White Header & Breathing Room:** Removed heavy red saturation from the sticky top header on V2 (`redesign-desktop-hero.png`), improving icon legibility and placing coupons (`CURAABF10`, `EXTRASAVING`) inside the right buy column where purchase decisions happen.
2. **Standard `- 1 +` Stepper & Clearer Offer Structure:** Replaced the single `+ Add` pill with a familiar quantity stepper (`- 1 +`) and added expandable 1-Year (`+₹549`) / 2-Year (`+₹899`) warranty selector buttons.
3. **100% Image `alt` Text Coverage:** Reduced missing `alt` count from `12` (Original) to `0` (Redesign).
4. **Sticky Section Navigation (`V2StickyNav`):** Added a smart sticky bar (`Features`, `Specifications`, `Reviews`, `FAQ`, `Add to Cart`) on desktop and a compact bottom `Add to Cart` bar on mobile.
5. **Working Video Thumbnails (`V2VideoGallery`):** Replaced the 5 blank black boxes of the original site with crisp YouTube Shorts thumbnails, titles, play buttons, and muted hover previews.
6. **Dedicated Chef Collaboration Spread (`ChefStory`):** Elevated Chef Sanjyot Keer's story into a refined editorial section (`"from a chef's kitchen, To yours."`) instead of burying it in the footer.

### Remaining Usability Issues, Missing Content & Friction in Current Redesign
1. **`[CRITICAL]` Factual Contradiction on Dry Spice Grinding:** `V2ProductHero.tsx` (*Details* accordion) warns *"Avoid using BLP 2.0 for dry grinding, as it generates heat that may cause a foggy appearance..."*, whereas `FoodGalleryStory.tsx` (Panel 02: *Spice Mixes*) and `V2FaqSection.tsx` (FAQ #12) actively promise fine powder grinding of whole black pepper, cinnamon, and turmeric root.
2. **`[CRITICAL]` 5 Broken Images on Live Vercel (`curaahome.vercel.app`):** All 5 `FoodGalleryStory` images failed to load (`naturalWidth === 0`) on the deployed site due to unencoded spaces in filenames and lazy-load/deployment sync gaps (partially remediated locally in this workspace on Nov 29, awaiting redeployment).
3. **`[MAJOR]` Excessive Scroll Bloat & Redundant Storytelling (`18,756px`):** `CinematicProductStoryV2` stacks 6 separate heavy chapters (`ProductIntroduction`, `ProductFeatureStory`, `CinematicProductFilm`, `ProductPerformanceStory`, `ProductExplodedView`, `FoodGalleryStory`) spanning `11,149px` alone—repeating "22,000 RPM / 1200W / 6 blades / hands-free" four times while still using baked-in raster text images inside `ProductFeatureStory` cards (`redesign-desktop-scroll-1.png`)!
4. **`[MAJOR]` Pinned ScrollTrigger Collision with `V2StickyNav`:** `ProductFeatureStory`, `CinematicProductFilm`, and `ProductPerformanceStory` pin at `start: 'top top'`, sitting directly beneath the `64px` fixed `V2StickyNav` bar (`redesign-desktop-scroll-3.png` shows the top of the dark scene clipped behind the sticky header).
5. **`[MAJOR]` Unusable `V2ReviewsSection` Scroller:** Replacing the original's clickable 5★–1★ distribution filter and photo gallery with a scrub-animated double marquee (`gsap.fromTo(row, {x: 0}, {x: -280})`) crops left/right cards off-screen (`redesign-desktop-scroll-5.png`), removes star filtering, hides photo browsing, and blocks deliberate reading. Also `REAL_REVIEWS` in `V2ReviewsSection.tsx` still displays `5.0` in Hero while `V2ReviewsSection` shows `4.9 / 5.0` (with two 4-star reviews added locally vs original's `4.9` summary).
6. **`[MAJOR]` Missing Essential E-Commerce Modules:**
   - No **Product Comparison** (BlendLabPro 2.0 vs BlendLab 400W vs ChopLab Pro).
   - No visual **Jar & Blade Guide** (1000ml vs 700ml vs usable max-fill line vs blade types).
   - No dedicated **How to Use** or **Cleaning & Maintenance** guide (self-cleaning pulse vs gasket care vs 60s max cycle).
   - **What's in the Box** is hidden inside a collapsed Hero *Details* toggle (`redesign-desktop-hero.png`), and `V2SpecsSection.tsx` is not even rendered in `V2Page.tsx`—only a 6-row table in `ProductExplodedView` appears!
   - **Delivery timeline discrepancy:** Original states `10-12 Days`; Redesign pincode checker hardcodes `7-10 Days` regardless of PIN entered (any 6 digits returns the same static string!).
   - **Dead / placeholder links:** Footer `"Privacy Policy"`, `"Terms of Service"`, `"Shipping Policy"` all link to `#v2`; `"Book a Live Demo Now"` triggers a browser `alert()`; `"Warranty Registration"` & `"User Manuals"` jump to `#specs` (which doesn't exist as an ID—the section ID is `#anatomy`!).
7. **`[MINOR/MAJOR]` Accessibility & Mobile Tap Targets:** `57` controls `<44×44px` on mobile; `ProductIntroduction` renders duplicate `H1`/`H2` layers (`Blending.` + outline `Blending.`) and multiple `H1` tags (`BlendLabPro 2.0` + `Blending.`); light grey `#71717A` / `#A1A1AA` text on `#E4E0D1` or `#F8F6F2` needs contrast verification; `V2StickyNav` overlaps footer bottom content on mobile if padding is insufficient (`pb-24` only on desktop bar).

### Side-by-Side Evolution Comparison

| Dimension | Original Website (`curaahome.com`) | Current Redesign (`curaahome.vercel.app`) | Proposed Next Iteration |
| :--- | :--- | :--- | :--- |
| **Desktop Height / Structure** | `11,075px`; dense buy box + stacked raster banners | `18,756px`; 6 stacked story chapters with repetition | ~`8,500–10,500px` targeted modular flow; zero duplicate chapters |
| **Hero & Buy Box** | Coupons split under photo; `+ Add` pill; overlapping WhatsApp/Video FABs | Unified right buy column; `- 1 +` stepper; clean header; no FAB clutter | Add visual scale cue, honest delivery estimate, cleaner CTA hierarchy, accessible coupon/warranty controls |
| **Dry Spice / Usage Accuracy** | FAQ warns against dry spices, yet banners imply masala grinding | Contradicts itself (Details says avoid dry grinding; FAQ & gallery promote it) | Single consistent truth: highlight supported wet/smoothie/chutney/batter/paste tasks + explicit dry-grinding & 60s cycle guidance |
| **Visual Storytelling** | Baked-in text in flat images (`2` HTML headings total) | Mix of live text + baked-in raster feature cards + clipped pinned sections | 100% live HTML typography, remove duplicate card copy, unpin/fix `top-16` offset under sticky nav |
| **Specs & What's in the Box** | Hidden in collapsed Hero accordion + image specs | 6-row table in Exploded View; full specs & box list missing from main flow | Dedicated visual "What's in the Box" + categorised Technical Specs + Jar & Blade guide |
| **Reviews UX** | Interactive 5★–1★ filter bars + photo thumbs, but `5,000+` vs `106` inconsistency | Scroll-scrubbed marquee cards; no filters; clipped edges | Restore clickable rating filter bars, keyword/photo filter, unified photo lightbox, and honest `106` count |
| **Comparison & Care** | None | None | Add Cüraa model comparison table + visual How-to-Use & Cleaning/Gasket care strip |
| **Mobile Tap Targets** | `65` controls `<44×44px` | `57` controls `<44×44px` | `0` primary interactive controls `<44×44px` + dual-info sticky mobile bar |

*Why the next iteration is necessary:* The current redesign proved Cüraa can look world-class, yet its `18,756px` scroll length, broken gallery images, contradictory dry-spice guidance, unfilterable review marquee, and missing comparison/cleaning/box-contents modules leave key buyer objections unanswered.

---

## Section 07: Heuristic Evaluation (Nielsen's 10 Usability Heuristics)

> **Note:** All severity ratings (`Critical`, `Major`, `Minor`, `No issue`) reflect an **expert usability assessment**, not measured customer drop-off rates.

| # | Heuristic & Meaning | Observed Issue (Original vs Redesign) | Annotated Location | Customer Impact | Proposed Improvement | Expert Severity | Validation Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Visibility of System Status** — Keep users informed via timely, accurate feedback. | **Orig:** Video cards load as solid black rectangles; review widget flashes `(0)`. **Redesign:** Pincode checker accepts *any* 6 digits (e.g. `000000`) and returns static `"7-10 Days"`; `FoodGallery` shows 5 broken alt-text boxes on Vercel; `"Book Live Demo"` & `"Checkout"` use raw `alert()`. | `original-desktop-scroll-6.png`; `V2ProductHero.tsx` L91–97; `V2Page.tsx` L177 | Buyers don't know if videos loaded, if their real PIN is serviceable, or if demo booking worked. | Show crisp video posters + loading skeletons; validate real PIN serviceability format/ranges + honest fallback; replace `alert()` with inline modal/drawer state; fix broken images. | **Critical** | `[VERIFIED WEBSITE OBSERVATION]` / Pending UX test |
| **2** | **Match Between System & Real World** — Speak buyer's kitchen language, not jargon. | **Orig:** Nav label `"Suggestions"` is vague; specs use raw `"PC/Tritan"` without explaining stain/heat resistance. **Redesign:** Terms like `"SUS304 vortex blades"` and `"nutrient extractor"` appear in hero subtitle without plain Indian culinary framing (`chutneys`, `shakes`, `batters`), while `"SYS.ARCH // MUMBAI DESIGN LABS"` in footer sounds like software dev jargon. | `V2Header.tsx` L169; `V2ProductHero.tsx` L194; `V2MarqueeFooter.tsx` L90 | Everyday home cooks may struggle to translate `"SUS304"` or `"nutrient extractor"` into daily cooking suitability. | Pair engineering terms with plain outcomes (*"Food-grade stainless steel 6-leaf blade for smooth smoothies & wet chutneys"*); rename `"Suggestions"` to `"Recipes & Guides"` or `"Support"`; remove software-like `"SYS.ARCH"` footer tag. | **Major** | `[VERIFIED WEBSITE OBSERVATION]` |
| **3** | **User Control and Freedom** — Provide clear exits, filters, and self-paced exploration. | **Orig:** Auto-sliding carousels and unpauseable motion. **Redesign:** Scrub-pinned sections (`CinematicProductFilm`, `ProductPerformanceStory`, `V2ReviewsSection` marquee) hijack scroll pacing and slide review cards away while reading; no filter/reset on reviews. | `CinematicProductFilm.tsx`; `V2ReviewsSection.tsx` L190–221 | Users cannot comfortably read reviews at their own pace or jump straight to 4★/photo reviews. | Remove scroll-scrubbed movement on `V2ReviewsSection`; add manual filter pills + keyboard-accessible lightbox; allow clean click-navigation on product scenes without trapping scroll. | **Major** | `[VERIFIED WEBSITE OBSERVATION]` |
| **4** | **Consistency and Standards** — Keep copy, facts, icons, and links consistent across the page. | **Orig:** Mixes `"YFL BlendLab Pro 2.0"` in FAQs with `"Cüraa"`; claims `5,000+` reviews above `106` count; says `10-12 Days` delivery. **Redesign:** Hero *Details* says *"Avoid dry grinding"* while FAQ #12 & FoodGallery promote dry spice grinding; Hero says `5.0` stars while Reviews says `4.9`; Footer links `#specs` and `#usage` point to nonexistent IDs (`#anatomy` is actual ID). | `V2ProductHero.tsx` L181, L575; `V2FaqSection.tsx` L80; `V2MarqueeFooter.tsx` L213 | Broken anchor links trap users; contradicting dry-grinding claims and star ratings erode trust. | Single source of truth (`product.ts`) feeding Hero, Specs, FAQs, and Reviews; fix all `#specs`/`#usage`/`#v2` links; align household count (`3 Lakh+` vs `400K+`) and rating (`4.9` vs `5.0`). | **Critical** | `[VERIFIED WEBSITE OBSERVATION]` |
| **5** | **Error Prevention** — Prevent misuse and accidental clicks before errors occur. | **Orig:** Floating WhatsApp/Demo FABs sit right over mobile variant swatches; no max-fill/dry-grind warning before purchase. **Redesign:** Hero warranty checkbox (`+₹899`) shows `Add Extended Warranty` price, then when checked defaults to `2 Year (+₹899)` without clearly distinguishing it from the free `2 Years Warranty` listed in the trust grid below! Also dry-grind warning is hidden inside collapsed `Details`. | `original-mobile-hero.png`; `V2ProductHero.tsx` L293–337, L473 | Users think they are paying ₹899 for the *standard* 2-year warranty (confusion between free warranty vs extended protection!), or misuse jar for dry spices. | Clarify *"Standard 2-Year Warranty Included FREE — Optional Extended Protection (+1 Yr / +2 Yr)"*; surface Jar & Ingredient Guide before checkout; disable/hide unimplemented placeholders cleanly. | **Critical** | `[VERIFIED WEBSITE OBSERVATION]` |
| **6** | **Recognition Rather Than Recall** — Keep options, contents, and state visible. | **Orig:** Box contents and care rules hidden in `Details` accordion; variant photos look identical at small sizes. **Redesign:** Sticky desktop bar doesn't show selected variant (`Red` vs `Grey`); mobile sticky bar only says `BlendLab Pro 2.0` + `₹5,699` without variant or warranty total; `What's in the box` hidden in collapsed accordion. | `V2StickyNav.tsx` L54–127; `V2ProductHero.tsx` L523 | Scroll-down buyers forget whether they selected Red or Grey, or what jars/lids are included in the box. | Show selected variant badge & live total in sticky bar; dedicate a visible visual `"What's in the box"` section on the page. | **Major** | `[VERIFIED WEBSITE OBSERVATION]` |
| **7** | **Flexibility and Efficiency of Use** — Support both quick scanners and deep researchers. | **Orig:** No sticky section nav on desktop; users scroll `11,075px` blindly. **Redesign:** `V2StickyNav` adds 4 jump links (`Features`, `Specifications`, `Reviews`, `FAQ`)—a big improvement—but `Specifications` link (`#specs`) doesn't scroll to the actual spec table (`#anatomy`), and `#product-introduction` + 3 story sections force long scrolling before reaching specs. | `V2StickyNav.tsx` L38–43; `ProductExplodedView.tsx` L30 | Experienced buyers who want specs/comparison fast get stuck scrolling through 4 story bands or clicking broken `#specs`. | Fix `#specs` anchor, add `Compare` & `In the Box` quick anchors, and tighten storytelling height by ~40%. | **Major** | `[VERIFIED WEBSITE OBSERVATION]` |
| **8** | **Aesthetic and Minimalist Design** — Remove clutter and redundant decorative elements. | **Orig:** `2 Year Warranty` red badge stamped over hero photo; double coupon cards; overlapping FABs. **Redesign:** `ProductFeatureStory` repeats identical title & subtitle inside the image AND below the image (`redesign-desktop-scroll-1.png`); `ChefStory` adds giant faint `"MADE WITH PURPOSE."` watermark; `V2MarqueeFooter` adds spinning SVG badge + ping dot + glowing blobs. | `ProductFeatureStory.tsx`; `ChefStory.tsx` L90; `V2MarqueeFooter.tsx` L39–140 | Redundant text and decorative motion distract from product engineering details. | Use clean text-free photography in `ProductFeatureStory`; trim repetitive story slides; simplify footer ambient motion. | **Minor** | `[VERIFIED WEBSITE OBSERVATION]` |
| **9** | **Help Users Recognise, Diagnose & Recover from Errors** — Plain-language recovery guidance. | **Orig & Redesign:** Pincode form disables button until 6 digits are typed (good prevention), yet if user submits invalid/unserviceable pattern or cart fails, no actionable recovery (e.g., *"COD unavailable — try prepaid or contact WhatsApp"*) exists. | `V2ProductHero.tsx` L91–97, L442 | Users outside serviceable zones or entering wrong PIN get generic or no recovery guidance. | Add clear inline validation (`"Enter a valid 6-digit Indian PIN (e.g., 400053)"`), real serviceability feedback, and fallback support link. | **Minor** | `[VERIFIED WEBSITE OBSERVATION]` |
| **10** | **Help and Documentation** — Provide clear usage, cleaning, and policy documentation. | **Orig:** Policy links exist in footer, user manuals link in footer; care notes hidden in `Details`. **Redesign:** Footer `"User Manuals"` & `"Warranty Registration"` only jump to `#specs`; no visible How-to-Use steps, gasket cleaning instructions, or downloadable PDF manual link on PDP. | `V2MarqueeFooter.tsx` L213–215; `V2ProductHero.tsx` L572 | Buyers fear buying an appliance if cleaning, assembly, and warranty claim steps are unclear. | Add visual **How to Use (3 Steps)**, **Cleaning & Gasket Care**, and real linked **User Manual & Warranty Policy** modal/links. | **Major** | `[VERIFIED WEBSITE OBSERVATION]` |

---

# PHASE 03 — COMPETITOR RESEARCH

## Section 08: Direct Competitor Analysis

### Selection Criteria
Competitors were selected across three relevant Indian buyer mental models when evaluating Cüraa BlendLabPro 2.0 (₹5,699, 1200W compact bullet/extractor + wet-grinding hybrid):
1. **Direct Compact Nutri-Blenders (Category & Form Factor Match):** Wonderchef Nutri-Blend (500W), Kuvings Nutri Blender Pro 2.0 (1000W), NutriBullet Pro (900W).
2. **Global High-Performance Blender Benchmark:** Ninja Kitchen Blenders / Ninja Blast India (preset programs, multi-vessel systems).
3. **Traditional Indian Mixer Grinders (Primary Substitution Threat in India):** Philips Daily Collection HL7756 (750W) & Avance HL7777 (750W), Atomberg Zenova (550W BLDC), Preethi Zodiac (750W).

---

### Competitor Card 01: Wonderchef Nutri-Blend 500W (with 4 Jars)
- **Brand & Product:** Wonderchef — Nutri-blend 500W Mixer Grinder, 22,000 RPM (Black, 4 Unbreakable Jars)
- **Website Link:** https://www.wonderchef.com/products/wonderchef-nutri-blend-black-with-jar
- **Product Page Screenshot:** [`comp-wonderchef.png`](file:///e:/curaahome/docs/research-screenshots/comp-wonderchef.png) *(Captured Dec 13, 2026)*
- **Product Positioning:** Budget-friendly, compact personal mixer-grinder & smoothie maker co-promoted by Chef Sanjeev Kapoor (`"Recipe Book by Chef Sanjeev Kapoor"`).
- **Information Hierarchy:** Above-the-fold keyword-packed H1 title → Rating (`4.8 (168)`) & SKU → MRP `₹7,400` vs `₹2,999 (SAVE 59%)` → Horizontal scrollable coupon cards (`5% / 10% / 15% OFF`) → Prepaid & EMI deals → Colour swatches with thumbnail previews → `ADD TO CART` + `BUY IT NOW` → Pincode express delivery check → Tabbed Product Details / Description / Specification / FAQs / Reviews.
- **Hero Section Approach:** Functional Shopify e-commerce layout; packs all key specs directly into the H1 title (`500W`, `22000 RPM`, `4 Jars`, `2 Yr Warranty`) so shoppers grasp the offer without scrolling.
- **Product Gallery Experience:** Left vertical thumbnail rail showing product, celebrity chef banner, jar contents, and in-use photos; also displays a floating muted corner video overlay (`"OR CONSTRUCTION DRILLING?"` noise-comparison hook — visually intrusive alongside a browser notification prompt).
- **Feature Communication:** Uses short tabs (`Product Details`, `Description`, `Specification`, `FAQs`) plus visual infographics in the lower body.
- **Product Demonstrations:** Floating video popup + embedded video thumbnails showcasing noise/blending comparisons.
- **Jar & Blade Information:** Clearly distinguishes 2-jar, 3-jar, and 4-jar packages (long blending jar ~500ml, short grinding jars ~300ml, interchangeable cross blending & flat dry-grinding blades, seasoning cap & sipper lid).
- **Pricing Presentation:** Aggressive anchoring (`MRP ₹7,400 → ₹2,999, SAVE 59%`) + stacked Wonderpoints & tier discounts.
- **Purchase Actions:** Side-by-side `ADD TO CART` (outlined) and `BUY IT NOW` (solid crimson), plus pincode input directly below CTAs.
- **Customer Reviews:** `4.8 (168)` rating right under title; dedicated Reviews tab/section below.
- **Warranty & Support:** `2 Yr Warranty` stated in H1, plus `Warranty Registration` & `Track Order` pinned in top utility bar, plus WhatsApp/call/email icons in top bar.
- **Mobile Shopping Experience:** Compact Shopify responsive stack; floating video & chat widgets risk overlapping narrow viewports.
- **Strengths:** Explicit jar count & chef recipe book value upfront; `Next Day Delivery` location banner; `Warranty Registration` in top utility header.
- **Weaknesses:** Extremely cluttered above-the-fold (`countdown timer` + `push notification prompt` + `floating video` + `3 horizontal deal carousels` + `WP` chatbot widget); 500W motor cannot match heavy-duty wet batter loads.
- **Relevant Learning for Cüraa:** Cüraa wins on editorial calm and 1200W power—avoid Wonderchef's aggressive popups and coupon overload, but **adopt** clear jar/blade counts upfront and prominent header `Warranty Registration` / `Delivery Check` clarity.

---

### Competitor Card 02: Kuvings Nutri Blender Pro 2.0
- **Brand & Product:** Kuvings India — Nutri Blender Pro 2.0 (1000W)
- **Website Link:** https://www.kuvingsindia.in/ *(Note: Direct URL `https://www.kuvingsindia.in/products/kuvings-nutri-blender-pro-2-0` returned HTTP 200 redirecting to `404.php` on Dec 13, 2026 — see [`comp-kuvings.png`](file:///e:/curaahome/docs/research-screenshots/comp-kuvings.png); product specs verified via Kuvings India catalog/retail listings such as Croma & Flipkart).*
- **Access Limitation:** Official Kuvings India PDP path returned Page Not Found during live Playwright crawl; retail & official product specifications verified via secondary web sources.
- **Product Positioning:** Ultra-premium metallic-finish 1000W nutrient extractor & Indian spice/batter grinder (`"Engineered by NUC Electronics"`).
- **Product Information Hierarchy (Observed via Catalog & Retail):** Leads with 1000W copper motor + 22,000 RPM + metallic body aesthetics + **7-Year Motor Warranty** + **Free Home Service**.
- **Hero & Gallery Approach (Retail / Brand Catalog):** Clean metallic colour swatches (Ferrari Red, Gunmetal Grey, Champagne Gold, Phantom Black) and explicit 2-jar + 2-blade visual breakdowns.
- **Feature Communication & Demonstrations:** Strong focus on separating **Wet Blending Blade** (smoothies, purees, idli/dosa batter) vs **Dry Grinding Blade** (coffee, dry coconut, hard Indian masalas).
- **Jar & Blade Information:** 1× Tall Jar (~700ml Tritan with On-The-Go lid) + 1× Short Jar (~300ml) + 2 dedicated blade assemblies.
- **Pricing Presentation:** High MRP anchor (`₹20,000–₹21,999`) discounted heavily on retail channels (`₹4,899–₹5,499`), placing it in direct price competition with BlendLabPro 2.0 (`₹5,699`).
- **Warranty & Support:** Industry-leading **7-Year Motor Warranty + 1-Year Parts Warranty** with **Free Home/Doorstep Service** and toll-free `1800 102 2239` in footer.
- **Strengths:** Explicit Wet vs Dry blade separation; 7-year motor warranty reassurance; premium metallic finish positioning.
- **Weaknesses:** Broken official D2C product URL (`404.php`) creates major trust/discovery loss; direct website forces `"Want a Better Price? Just call us or Visit our Store"` instead of seamless self-serve D2C checkout.
- **Relevant Learning for Cüraa:** Highlight Cüraa's **higher wattage (1200W vs 1000W)**, **larger jars (1000ml + 700ml vs 700ml + 300ml)**, and **digital LED timer presets** clearly—and match Kuvings' clarity on **what each jar & blade is built for**.

---

### Competitor Card 03: NutriBullet Pro 900W (and Combo 1200W)
- **Brand & Product:** NutriBullet India — NutriBullet Pro 900W
- **Website Link:** https://www.nutribulletindia.com/ *(Note: Tested URL `https://www.nutribulletindia.com/products/nutribullet-pro` returned `404 Not Found` on Dec 13, 2026 — see [`comp-nutribullet.png`](file:///e:/curaahome/docs/research-screenshots/comp-nutribullet.png); official Nutribullet India accessories, pricing `₹8,499`, 12-piece contents, and warranty policy verified via official site pages).*
- **Access Limitation:** `/products/nutribullet-pro` returned 404 during automated crawl; `nutribulletindia.com` navigation (`Pro 900W`, `Pro 1000W`, `Pro 1200W`, `Accessories`) and official warranty/accessories pages were verified via web search and live 404 fallback product grid.
- **Product Positioning:** Global benchmark "nutrition extractor" built for daily smoothies, greens, seeds, and quick Indian dry milling.
- **Product Hierarchy & Hero Approach:** Minimalist D2C structure grouped cleanly into `Personal blenders` (`Pro 900W`, `Pro 1000W`, `Pro 1200W`), `Full-sized blenders`, `Accessories`, and `Warranty Registration`.
- **Jar & Blade Information:** 12-piece box breakdown explicitly lists every item (`700ml Tall Cup`, `500ml Short Cup with Handle`, `500ml Short Cup`, `2 Solid Lids`, `Lip Ring`, `Extractor Blade`, `Milling Blade`, `900W Base`). Notably, Nutribullet **displays dimensional measurements directly on accessory photos** (e.g., `12.57cm` visible on the 404/accessories thumbnail in `comp-nutribullet.png`!) and sells replacement cups (`₹699–₹1,699`) openly on the site.
- **Pricing Presentation:** `₹8,499` sale price vs `₹20,900` MRP—making Cüraa BlendLabPro 2.0 (`₹5,699` for `1200W`) noticeably more affordable with larger jars (`1000ml + 700ml`) and digital presets.
- **Warranty & Support:** Transparent **2-Year Motor Warranty**—explicitly states **Accessories (cups, sealing rings, lids, blades) are NOT covered under warranty**.
- **Strengths:** Crystal-clear 12-piece box list, transparent spare parts storefront with dimensional overlays, and honest warranty exclusions (no post-purchase disputes).
- **Weaknesses:** Higher price (`₹8,499`) with no physical preset/pulse buttons on the 900W Pro (twist-and-push only) and lower wattage than Cüraa 1200W.
- **Relevant Learning for Cüraa:** Adopt Nutribullet's **transparent spare-part visibility**, **dimensional photography on jars**, and **unambiguous warranty coverage vs exclusion clarity**.

---

### Competitor Card 04: Ninja Kitchen (SharkNinja India — Ninja Blast & Professional/Detect Systems)
- **Brand & Product:** Ninja Kitchen — Ninja Blast Portable (`sharkninja.in`) & Ninja Detect Power Blender Pro / Auto-iQ Kitchen Systems (Global/Import)
- **Website Link:** https://www.sharkninja.in/
- **Product Page Screenshot:** Unable to capture single desktop PDP directly (`Unable to verify` full Ninja India Detect PDP layout on `sharkninja.in`, as `sharkninja.in` currently focuses on the portable `Ninja Blast BC151IN` at `₹3,999`, while full 1200W Ninja Detect/Auto-iQ systems are sold globally/via cross-border listings).
- **Product Positioning:** Engineering-led smart blending ("BlendSense" / "Auto-iQ" intelligent programs) combining timed pulsing/pausing patterns with stacked or extractor blade geometry.
- **Feature Communication & Demonstrations:** Explains *what each preset program actually does* (pulse → pause → extract) instead of leaving users guessing what "Smart Blend" vs "Power Blend" means.
- **Jar & Blade Information:** Clear visual callouts for removable blade assemblies, max-fill markings (`530ml` cup / `470ml` max fill), and top-rack dishwasher care.
- **Warranty & Support:** Explicit India warranty rules (`1-Year` on Blast, `2-Year` on standard appliances, valid only via authorised Indian sellers).
- **Strengths:** Outcome-oriented preset explanations (`Auto-iQ` / `BlendSense` visual timelines); explicit max-fill vs total jar capacity distinction; honest cleaning/sharp-blade warnings.
- **Weaknesses:** Global full-size Ninja units are noisy, bulky, and lack official local Indian spice-grinding/wet-chutney optimisation or local warranty on imports.
- **Relevant Learning for Cüraa:** Explain **how Cüraa's 45s Smart Blend and 60s Power Blend work internally** (like Ninja explains Auto-iQ), and clearly state **total capacity vs usable max-fill capacity**.

---

### Competitor Card 05: Philips Domestic Appliances India (Daily HL7756 & Avance HL7777)
- **Brand & Product:** Philips Daily Collection Mixer Grinder `HL7756/00` (750W) & Philips Avance Collection `HL7777/00` (750W Soft Sound + Smart Modes)
- **Website Link:** https://www.philips.co.in/c-p/HL7756_00/daily-collection-mixer-grinder
- **Product Page Screenshot:** [`comp-philips.png`](file:///e:/curaahome/docs/research-screenshots/comp-philips.png) *(Captured Dec 13, 2026)*
- **Product Positioning:** Trusted Indian household standard for heavy daily dry/wet grinding (`HL7756`: ₹3,000–₹4,500) and quiet smart digital blending (`HL7777`: ₹13,000–₹17,000).
- **Information Hierarchy:** Breadcrumb → Model ID (`HL7756/00`) & Bazaarvoice verified rating (`4.1 | 142 Reviews`) → Plain benefit summary (*"25 minutes continuous grinding even with tough ingredients like black gram (dal)"*) → `Where to Buy` → Key visual feature blocks (Turbo motor, Air ventilation, Durable coupler) → Technical Specifications → Support/Manuals → Verified Reviews.
- **Feature Communication:** Uses **feature → tangible Indian cooking proof** (e.g., *"750W Turbo motor — continuous grinding even with black whole gram (dal) for Vadas and Dosas"*), plus calls out **Motor Cooling** and **Coupler durability** clearly.
- **Jar & Blade Information:** 3 or 4 dedicated jars with explicit litre capacities (`1.5L Wet`, `1.0L Dry/Multipurpose`, `0.3L/0.5L Chutney`).
- **Warranty & Support:** Clearly states `2 Years product + 5 Years motor warranty` and provides direct downloadable **User Manuals & Safety PDFs** right on the PDP (`"Get support for this product: Find FAQs, user manuals, safety information and tips"`).
- **Strengths:** Unmatched clarity on **continuous runtime expectations**, **Indian dal/batter naming**, **Bazaarvoice anti-fraud verified reviews**, and **on-page User Manual download**.
- **Weaknesses:** Cookie consent modal blocks the initial desktop hero (`comp-philips.png`); `HL7756` uses fixed blades (harder to clean) and traditional bulky aesthetics; `HL7777` is priced 2.5–3× higher than Cüraa BlendLabPro 2.0.
- **Relevant Learning for Cüraa:** Cüraa matches Philips Avance's digital smart-mode appeal at nearly a third of the price (`₹5,699` vs `₹13,000+`), while offering **detachable easy-clean blades**. Adopt Philips' **concrete ingredient examples**, **explicit runtime limit clarity (60s cycle)**, and **on-page User Manual link**.

---

### Competitor Card 06: Atomberg Zenova & Preethi Zodiac (Category Benchmarks)
- **Brand & Product:** Atomberg Zenova Mixer Grinder (550W BLDC, `₹6,999–₹11,999`) & Preethi Zodiac MG-218 (750W, 5 Jars, `₹11,000–₹13,699`)
- **Website Links:** https://atomberg.com/ | https://www.preethi.in/
- **Access Limitation:** Examined via verified public web sources & product listings (`[COMPETITOR OBSERVATION]`).
- **Key Takeaways for Cüraa:**
  - **Atomberg Zenova** succeeds by naming a specific Indian texture problem (**Coarse Mode** for *silbatta*-style chutney) and highlighting **ventless easy-clean body** + **2+1 Year extended warranty upon registration**.
  - **Preethi Zodiac** sets expectations transparently on **continuous grinding capacity** (`30 mins urad dal`) and safety (`overload indicator light`).
  - **Differentiation Opportunity for Cüraa:** Traditional Indian mixies (Philips, Preethi, Atomberg) are multi-jar countertop workhorses (`₹7k–₹14k`) with fixed blades that are tedious to scrub under. Bullet blenders (Wonderchef `500W`) are compact and easy to clean, yet underpowered (`400–500W`) and lack digital timers. **Cüraa BlendLabPro 2.0 bridges this gap** at `₹5,699`: `1200W` power + `3` digital LED timer modes + `2` shatterproof Tritan jars + detachable easy-clean `6-leaf` blades — *provided Cüraa communicates wet-vs-dry usage boundaries honestly*.

---

## Section 09: Competitor Comparison Matrix

> **Labels Used:** `Clearly presented` | `Partially presented` | `Not found` | `Unable to verify`

| UX / Content Dimension | Cüraa Original (`curaahome.com`) | Cüraa Redesign (`curaahome.vercel.app`) | Wonderchef Nutri-Blend | Kuvings Nutri Blender Pro | NutriBullet Pro 900W | Ninja Kitchen (Blast / Systems) | Philips HL7756 / HL7777 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Product Value Proposition** | Partially presented | Partially presented | Clearly presented | Clearly presented | Clearly presented | Clearly presented | Clearly presented |
| **Product Imagery** | Clearly presented | Partially presented *(5 broken in FoodGallery)* | Clearly presented | Clearly presented | Clearly presented | Clearly presented | Clearly presented |
| **Video Demonstration** | Partially presented *(5 black boxes initially)* | Clearly presented | Partially presented *(intrusive floating popup)* | Partially presented *(via YouTube/retail)* | Partially presented | Clearly presented | Partially presented |
| **Pricing Clarity** | Clearly presented | Clearly presented | Partially presented *(stacked deal clutter)* | Partially presented *(call for price on site)* | Clearly presented | Clearly presented | Partially presented *(links out to retailers)* |
| **CTA Visibility** | Clearly presented | Clearly presented | Clearly presented | Not found *(store/call CTA on D2C)* | Clearly presented | Clearly presented | Clearly presented (`Where to Buy`) |
| **Delivery Information** | Clearly presented (`10-12 Days` + PIN) | Partially presented *(static mock PIN `7-10 Days`)* | Clearly presented *(Next Day Mumbai + PIN)* | Unable to verify *(PDP 404)* | Partially presented | Partially presented | Not found *(retailer-dependent)* |
| **Trust Indicators** | Clearly presented | Clearly presented | Partially presented | Clearly presented (`7-yr motor`) | Clearly presented | Clearly presented | Clearly presented (`Bazaarvoice`) |
| **Product Benefits** | Partially presented *(in raster images)* | Partially presented *(repetitive chapters)* | Clearly presented | Clearly presented | Clearly presented | Clearly presented | Clearly presented |
| **Real-Life Cooking Applications** | Partially presented *(flat graphic + contradicts FAQ)* | Partially presented *(contradicts Details note)* | Clearly presented | Clearly presented | Clearly presented | Clearly presented | Clearly presented |
| **Jar & Blade Explanation** | Partially presented *(buried in Details/FAQs)* | Partially presented *(scattered across scenes)* | Clearly presented | Clearly presented (`Wet vs Dry blades`) | Clearly presented | Clearly presented | Clearly presented |
| **Product Comparison** | Not found | Not found | Not found | Not found | Partially presented *(category nav)* | Clearly presented *(system tier charts)* | Partially presented |
| **Cleaning Information** | Partially presented *(FAQ #8 only)* | Partially presented *(FAQ #8 only)* | Partially presented | Partially presented | Clearly presented | Clearly presented | Partially presented |
| **Technical Specifications** | Partially presented *(baked in image)* | Partially presented *(6 rows only in Anatomy; `V2SpecsSection` unused)* | Clearly presented *(Spec tab)* | Clearly presented *(via retail)* | Clearly presented | Clearly presented | Clearly presented |
| **Reviews** | Clearly presented *(with `5,000+` vs `106` mismatch)* | Partially presented *(unfilterable marquee)* | Clearly presented | Partially presented *(via marketplaces)* | Partially presented | Clearly presented | Clearly presented |
| **FAQs** | Clearly presented *(with legacy YFL copy)* | Partially presented *(contradicts dry-grinding rule)* | Clearly presented | Unable to verify *(PDP 404)* | Clearly presented | Clearly presented | Clearly presented |
| **Warranty Information** | Clearly presented | Partially presented *(extended vs free confusion)* | Clearly presented | Clearly presented (`7-yr motor`) | Clearly presented *(exclusions clear)* | Clearly presented | Clearly presented |
| **Mobile Usability** | Partially presented *(65 small targets + FAB overlap)* | Partially presented *(57 small targets + 13,712px height)* | Partially presented *(popup clutter)* | Unable to verify | Unable to verify *(PDP 404)* | Partially presented | Partially presented |

---

## Section 10: Competitor Design Opportunities

### What Competitors Communicate Well
1. **Immediate Task Clarity Above the Fold:** Wonderchef and Philips immediately answer *what you can make* (`Smoothies`, `Chutneys`, `Dal batter`, `Masala`) and *how many jars/blades are included* right in or below the H1.
2. **Jar & Blade Purpose Mapping:** Kuvings and NutriBullet visually pair each jar capacity (`700ml` vs `300ml/500ml`) with its specific blade and lid.
3. **Explicit Warranty Boundaries & Replacement Parts:** NutriBullet clearly states that jars/gaskets are wear items excluded from motor warranty and lets customers buy spare jars with exact centimetre measurements.
4. **Preset Program Transparency:** Ninja explains what `Auto-iQ` actually does inside a cycle, reducing mystery around digital buttons.
5. **On-Page Manuals & Support:** Philips places downloadable User Manuals and Safety PDFs directly on the PDP.

### What Competitors Communicate Poorly
1. **Visual Overwhelm & Dark-Pattern Clutter (Wonderchef):** Countdown timers, browser push prompts, floating noise videos, and stacked cashback pills erode premium trust.
2. **Broken D2C Flows (Kuvings India / NutriBullet India):** Dead product URLs (`404`) and `"call us for better price"` barriers frustrate digital-first buyers.
3. **Hidden Maintenance Realities:** Almost no Indian brand honestly explains **how to clean under the rubber gasket** or **why Tritan/polycarbonate jars fog with dry spices**—creating surprise complaints after purchase.

### Where Cüraa Can Differentiate & Win
- **Premium Editorial Calm + High Utility:** Combine Dyson/Beast Health visual restraint with Indian kitchen specificity (`1000ml` smoothie/batter jar, `700ml` chutney/wet-spice jar, `1200W` copper torque, detachable easy-clean blades).
- **Honest Expectation Setting:** Turn the dry-grinding limitation into credibility: clearly guide buyers on *wet grinding, smoothies, chutneys, batters, purees, dates, and cold spreads*, explain how to handle soaked/wet masalas, and show why **BlendLab (400W with steel jar)** exists for heavy dry-spice users!
- **Unified Chef-Led Education:** Use Chef Sanjyot Keer not just as a portrait, but as a practical culinary guide explaining *presets (45s vs 60s)* and *jar pairings*.

### Patterns to Adopt vs Avoid
- **Adopt:** Visual "What's in the box" grid; Jar-to-Recipe pairing guide; Dimensional scale image; Clickable review star/photo filters; On-page Cleaning & Gasket care; Accessible User Manual link; Real Cüraa model comparison (`BlendLabPro 2.0` vs `BlendLab 400W` vs `ChopLab Pro`).
- **Avoid:** Fake countdown timers, pop-up notification prompts, auto-playing floating videos over gallery photos, hidden spec tabs, and pushing unsupported dry-spice claims.

---

# PHASE 04 — CUSTOMER QUALITATIVE RESEARCH

## Section 11: Secondary Customer Research

> **Strict Provenance Rule:** Category-level customer feedback from Wonderchef, NutriBullet, Kuvings, Ninja, Philips, Reddit, YouTube, and EverythingBetter reflects **category experiences** and is **never attributed to Cüraa hardware**. Verified Cüraa owner quotes come strictly from public reviews displayed on `https://curaahome.com/products/blendlabpro2`.

### A. Category-Level Customer Feedback (Public Sources)

| Evidence ID | Source & Date | Product Discussed | Genuine Short Quote / Accurate Paraphrase | Customer Concern | Research Insight | Design Opportunity | Source URL & Limitation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **EV-01** | EverythingBetter Review (Accessed Dec 2026) | Wonderchef Nutri-Blend (500W) | Paraphrase: Food particles and sticky pastes (like peanut butter) get trapped under the rubber gasket/beading of the blade assembly, requiring careful cleaning with a toothpick or skewer; motor heats if run continuously >1–2 min. | Cleaning difficulty under blade seals & thermal cut-off on long runs. | Buyers compare bullet blenders against fixed-blade mixies for easy cleaning, yet trapped residue under detachable O-rings creates hygiene anxiety. | Show a 3-step self-clean + gasket removal/rinse guide and clearly state the 60-second cycle limit. | https://www.everythingbetter.in/wonderchef-nutriblender-review/ *(Category competitor review; not Cüraa)* |
| **EV-02** | Amazon / Flipkart Customer Review Synthesis (via Wonderchef & MouthShut) | Wonderchef Nutri-Blend & Bullet Blenders | Paraphrase: Liquid seepage occurs at the jar base if jars are filled past the MAX line, if hot liquids create steam pressure, or when the detachable rubber gasket hardens or is seated unevenly after washing. | Jar leakage and gasket wear over months of daily use. | Leakage is rarely an out-of-box defect; it usually stems from overfilling beyond MAX line, hot liquids, or gasket mis-seating. | Highlight MAX fill line rules, gasket care, and visible Spare Parts availability (gaskets/blades) directly on the PDP. | https://www.wonderchef.com/pages/faqs *(Category brand guidance & public complaint themes)* |
| **EV-03** | Reddit (`r/india`, `r/IndianFood`, `r/ApplianceReviewsIndia`) | High-RPM Bullet Blenders & Indian Mixies | Paraphrase: High-RPM motors (18,000–22,000 RPM) are loud ("like a jet engine"), making early-morning prep a concern in apartments, though buyers accept it when tasks finish in 20–30 seconds. | Noise disturbance in compact Indian apartments. | Buyers do not expect silent blending at 22,000 RPM—they want **honest sound expectations** and proof of **short runtimes + stability (no walking)**. | Communicate realistic acoustic framing (*"20–45s fast cycles + suction feet prevent counter rattle"*) and keep video audio authentic. | https://www.reddit.com/r/IndianFood/ *(Community discussion synthesis; self-selected sample)* |
| **EV-04** | Amazon / Flipkart & NutriBullet India Warranty Policy | NutriBullet Pro 900W | Official Policy & Feedback Paraphrase: Motor carries 2-year warranty, but BPA-free jars, sealing rings, flip-top lids, and blades are excluded as wear items; users note replacement cups cost ₹1,399–₹1,699. | High replacement cost & surprise warranty exclusions on jars/blades. | Post-purchase friction spikes when buyers assume "2-Year Warranty" covers cracked jars or worn gaskets. | Separate Motor/Base warranty vs Accessory/Wear-item coverage transparently and show spare parts pricing/access. | https://nutribulletindia.com/ *(Official policy & marketplace sentiment)* |
| **EV-05** | Amazon / Flipkart / EverythingBetter Review Synthesis | Transparent Polycarbonate / Tritan Bullet Jars | Paraphrase: Buyers love transparent jars for monitoring texture without opening the lid, but note dry-grinding hard spices (turmeric, roasted dal) causes micro-scratches, cloudiness/fogging, and lingering smells. | Plastic jar cloudiness/fogging and spice staining. | Indian cooks test blenders on turmeric & dry masalas; unexpected jar fogging looks like damage unless explained beforehand. | Explicitly clarify wet vs dry capability, explain cosmetic fogging honestly, and surface BlendLab 400W (with steel jar) in comparison. | https://www.everythingbetter.in/ *(Category-level observation)* |
| **EV-06** | YouTube & Amazon India Reviews | Kuvings Nutri Blender Pro 2.0 (1000W) | Paraphrase: Heavy base weight keeps the machine stable at 22,000 RPM without walking; separate wet vs dry blade sets and doorstep service justify premium price over ₹3k blenders. | Stability at high RPM & service convenience for heavy appliances. | Countertop stability (suction feet + weighted base) and doorstep service are major value anchors for ₹5,000+ buyers. | Emphasise BlendLabPro 2.0's 3.85 kg / weighted suction base + Doorstep Warranty clearly in Hero & Anatomy. | https://www.kuvingsindia.in/ *(Category competitor observation)* |
| **EV-07** | EverythingBetter & RTINGS Review Synthesis | Philips HL7756 & Ninja Blenders | Paraphrase: Philips fixed-blade stainless steel jars are rugged for dal/spices but hard to scrub underneath blades; Ninja removable multi-blade towers clean faster and crush ice well, but blades are very sharp and noisy. | Trade-off between fixed-blade durability and detachable-blade cleanability. | Detachable blade bases are a major convenience win over traditional Indian mixies if safe handling & rinsing are shown. | Contrast Cüraa's detachable 6-leaf blade base ease-of-cleaning against traditional fixed-blade jars. | https://www.rtings.com/blender *(Category testing & review synthesis)* |
| **EV-08** | YouTube Reviews (`YFL Home BlendLab Pro 2.0` & `Cüraa BlendLab`) | YFL Home / Cüraa Blenders | Paraphrase: Reviewers highlight the 1200W motor power, LED countdown timer presets (45s/60s hands-free), detachable easy-clean blades, and modern countertop aesthetics; steel jar options on standard Cüraa BlendLab are also praised. | Choosing between BlendLab Pro 2.0 (Tritan, 1200W) vs BlendLab (steel jar, 400W) & noise at 1200W. | Even YouTube reviewers emphasize digital presets and easy cleaning, while shoppers still compare steel-jar vs Tritan-jar models. | Add a direct Cüraa Model Selector comparing BlendLabPro 2.0 vs BlendLab 400W. | https://www.youtube.com/ *(Creator/user reviews; potential affiliate/fan bias)* |

### B. Verified Cüraa Owner Feedback (Observed Directly on `curaahome.com/products/blendlabpro2`)

| Evidence ID | Source | Verified Customer Name | Genuine Short Quote / Observation | Insight & Limitation |
| :--- | :--- | :--- | :--- | :--- |
| **EV-09** | `curaahome.com` Verified Reviews (`original-desktop-scroll-6.png`, `scroll-7.png`) | Pravin Jogale, Poonam Kolhal, Rukmini Rai, Shaji Joseph, Geeta Sapra, Darshana Sojitra | *"The red colour looks stylish and premium. The 1200W motor grinds anything into a silky smooth texture in seconds."* / *"Sadly my other mixer is not in use anymore as I find this more convenient, compact and much easier to clean after daily cooking."* / *"Still haven't started using it"* (Mamta Bhupatkar, 5★ for packaging/finish). | Buyers specifically value aesthetics, ease of cleaning vs traditional mixers, smooth texture, and packaging. **Limitation:** Self-reported 106-review sample (104 five-star, 2 four-star) on brand store may suffer from positivity selection bias; zero 1★–3★ reviews visible. |
| **EV-10** | `curaahome.com` Official FAQ & Hero Details (`original-full-text.txt`, `V2ProductHero.tsx`) | Cüraa Official Documentation | *"We recommend avoiding the use of BlendLab Pro 2.0 for grinding dry spices. The friction generated during dry grinding can produce heat, which may cause a foggy appearance on the Tritan/PC jar... Blending Time: Use a maximum of 60 seconds per cycle."* | Official product limit directly contradicts redesign's FAQ #12 & FoodGallery *"Spice Mixes"*. Must be reconciled immediately. |

### C. Published UX Research Evidence (Baymard Institute & NN/g)

| Evidence ID | Source | Verified UX Finding | Relevance to Cüraa PDP |
| :--- | :--- | :--- | :--- |
| **EV-11** | Baymard Institute (`baymard.com/research/product-page`) | **56%** of users inspect product images as their very first action; **42%** try to gauge product size/scale from photos (28% of sites omit scale); **52%** fail to include descriptive graphic callouts on product photos. | Cüraa needs clear in-scale kitchen dimensions (`38cm H × 15.5cm W` next to familiar items) and clean multi-angle/video thumbnails in the main gallery. |
| **EV-12** | Baymard Institute (`baymard.com`) | **64%** of users consider shipping costs and delivery timelines while still on the PDP; **27%** exhibit banner blindness toward top-bar free-shipping announcements; **43%** of sites lack shipping calculation on the PDP, and vague `"3-day shipping"` confuses users vs explicit arrival dates. | Free shipping & accurate PIN delivery window (`7–10 days` vs `10–12 days` reconciled) must sit right beside the CTA, not only in the announcement bar. |
| **EV-13** | Baymard Institute (`baymard.com`) | **64%** of e-commerce spec sheet UX is poor or mediocre; hidden tabs hurt discoverability; **65%** of sites mishandle review rating distributions (often non-clickable) and trap reviewer photos inside single cards. | Technical specs should be cleanly structured on-page (not buried in Hero accordions), and Reviews must restore clickable 5★–1★ distribution filters + unified photo gallery traversal. |

---

## Section 12: Affinity Mapping

### Cluster 01: Product Performance (`EV-03`, `EV-06`, `EV-07`, `EV-08`, `EV-09`)
- **Grouped Findings:** Grinding results (chutneys, wet batters, smoothies), silky texture without lumps, high-RPM apartment noise concern, countertop stability/vibration at 22,000 RPM, and short 20–45s cycle speeds.
- **Derived Customer Need:** *Customers need visual proof of finished textures across Indian recipes, honest acoustic context, and reassurance that the base won't vibrate across kitchen counters.*

### Cluster 02: Product Understanding (`EV-01`, `EV-05`, `EV-06`, `EV-08`, `EV-10`, `EV-11`)
- **Grouped Findings:** Translating 1200W/22,000 RPM/SUS304 into everyday benefits; understanding 1000ml vs 700ml jar capacities & MAX fill lines; knowing what each blade & lid does; understanding dry-grinding limits vs wet/smoothie/batter strengths; gauging real countertop height (`38.5cm`).
- **Derived Customer Need:** *Customers need crystal-clear mapping between jars, blades, supported Indian dishes, and physical kitchen size—without conflicting claims.*

### Cluster 03: Everyday Convenience (`EV-01`, `EV-07`, `EV-08`, `EV-09`, `EV-10`)
- **Grouped Findings:** Detachable blades are far easier to clean than fixed-blade mixies; food trapping under rubber gaskets causes odour if unwashed; 45s/60s hands-free LED countdown; compact storage footprint; 60-second cycle limit.
- **Derived Customer Need:** *Customers need confidence that daily assembly, 15-second self-cleaning, gasket rinsing, and storage fit effortlessly into busy mornings.*

### Cluster 04: Purchase Confidence (`EV-04`, `EV-09`, `EV-12`, `EV-13`)
- **Grouped Findings:** Price justification at ₹5,699 vs ₹3,000 budget blenders; transparent coupon/EMI mechanics; reliable PIN delivery dates (not fake static strings); authentic filterable customer reviews with photos; clear return & warranty coverage (standard 2-yr vs paid extended).
- **Derived Customer Need:** *Customers need transparent total cost, honest delivery dates, authentic filterable social proof, and zero hidden surprises around warranty or returns.*

### Cluster 05: Long-Term Ownership (`EV-02`, `EV-04`, `EV-05`, `EV-06`, `EV-10`)
- **Grouped Findings:** Fear of motor burnout; jar clouding/fogging or turmeric staining; gasket wear causing leaks; doorstep repair availability vs dragging appliances to service centres; availability of replacement jars, gaskets, and blades.
- **Derived Customer Need:** *Customers need assurance of durable engineering (pure copper motor, metal coupler, cooling vents), accessible spare parts, and hassle-free doorstep support.*

---

## Section 13: Proto-Personas (Hypothesis-Based — Unvalidated)

> **Disclaimer:** These three proto-personas represent **unvalidated customer hypotheses** derived from secondary category research and product positioning. They contain zero invented names, ages, incomes, interviews, or stock portraits.

### Proto-Persona 01: Everyday Home Cook (Indian Household Kitchen)
- **Hypothesis Profile:** Primary household meal preparer looking for a compact daily companion alongside—or replacing—a noisy, hard-to-clean traditional mixer grinder.
- **Potential Goals:** Prepare morning chutneys, ginger-garlic pastes, tomato purees, soaked idli/dosa batter, and quick blended meals with minimal cleanup.
- **Potential Frustrations:** Scrubbing under fixed blades in steel mixie jars; clumsy lid locking; noisy early-morning grinding; jars staining or clouding from spices.
- **Purchase Motivations:** Detachable easy-clean blades, hands-free 45s/60s presets, chef credibility (Chef Sanjyot Keer), and compact countertop footprint.
- **Information Requirements:** Exact list of supported Indian dishes vs dry-spice limitations; jar capacities in practical terms; cleaning & gasket care instructions; comparison with Cüraa BlendLab (steel jar model).
- **Purchase Objections:** *"Can this really handle soaked dal/coconut chutney without burning out?"* / *"Will the plastic jar fog or leak after 6 months?"*
- **Design Opportunities:** Visual Jar & Blade Guide, honest wet-vs-dry usage matrix, Cüraa Model Comparison table, and 3-step Cleaning Guide.

### Proto-Persona 02: Health-Conscious Customer (Daily Routine & Fitness)
- **Hypothesis Profile:** Busy urban individual or couple preparing daily protein shakes, green smoothies, nut milks, date pastes, and cold blends before/after work.
- **Potential Goals:** Achieve lump-free smoothies (even with frozen fruit, spinach, ice, or soaked almonds), blend-and-go convenience, and rinse the cup in 20 seconds.
- **Potential Frustrations:** Leafy bits or crushed ice chunks left in cheap 400–500W blenders; transferring smoothies from a large jug to a travel bottle (extra dishes); loud morning noise.
- **Purchase Motivations:** 1200W 22,000 RPM power, 6-leaf vortex blades, 1000ml Tall Jar + Sipper Lid, sleek Crimson Red / Slate Grey countertop aesthetic.
- **Information Requirements:** Ice/frozen fruit performance proof (video), exact tall jar + sipper lid workflow, BPA-free Tritan heat/safety info, and quick rinse instructions.
- **Purchase Objections:** *"Why pay ₹5,699 when a ₹2,999 Wonderchef 500W looks similar?"*
- **Design Opportunities:** Side-by-side texture demos (videos), Sipper Lid lifestyle callouts, and clear 1200W vs entry-blender capability differentiation.

### Proto-Persona 03: Premium Appliance Buyer (Quality & Long-Term Value Seeker)
- **Hypothesis Profile:** Research-oriented online shopper comparing Kuvings, NutriBullet, Philips Avance, and Atomberg before spending ₹5,000–₹10,000 online.
- **Potential Goals:** Buy a mechanically reliable, long-lasting appliance backed by verifiable specs, genuine reviews, and trustworthy Indian service infrastructure.
- **Potential Frustrations:** Marketing hype without hard specs; contradicting website claims; fake-looking 5.0-only review sections; unclear warranty exclusions; dead manual/policy links.
- **Purchase Motivations:** Pure copper motor, metal-to-metal coupler, dual cooling vents, thermal overload safety, verified unboxing photos, and transparent warranty/return terms.
- **Information Requirements:** Complete categorised Technical Specifications, What's in the Box inventory, clickable 5★–1★ reviews with photos, real PIN delivery window, spare parts availability, and downloadable user manual.
- **Purchase Objections:** *"Is Cüraa a reliable long-term brand with accessible spare parts and honest warranty service, or just influencer merchandise?"*
- **Design Opportunities:** Engineering transparency (`Inside the BlendLab`), full categorised specs, honest Warranty Coverage vs Exclusions table, Spare Parts link, and authentic filterable review widget.

---

## Section 14: Jobs to Be Done (JTBD)

| # | Type | Job Statement | Linked Evidence | Target PDP Section |
| :--- | :--- | :--- | :--- | :--- |
| **JTBD-01** | **Functional** | *When I am evaluating a blender online, I want to immediately see what dishes it prepares well and what limits exist (like dry spices), so that I know if it fits my daily Indian cooking routine before buying.* | `EV-05`, `EV-10`, `EV-11` | Hero Subtitle, Everyday Cooking Applications, Jar & Blade Guide |
| **JTBD-02** | **Functional** | *When I compare ₹5,000+ blenders with ₹3,000 compact options, I want to understand how the 1200W motor, 6-leaf blades, and metal coupler change real results, so that I don't overpay or under-buy.* | `EV-06`, `EV-08`, `EV-11` | Product Benefits, Performance Demo, Model Comparison |
| **JTBD-03** | **Functional** | *When I inspect the product options, I want to clearly see what jars, blades, lids, and tools are included in the box and their real sizes, so that I don't receive an incomplete or unexpectedly small/large unit.* | `EV-04`, `EV-11` | Product Gallery (In-Scale), What's in the Box, Jar & Blade Guide |
| **JTBD-04** | **Functional** | *When I consider daily usage, I want to know how to assemble, run presets, and clean under the blades/gasket safely, so that daily maintenance doesn't become a chore.* | `EV-01`, `EV-07`, `EV-09` | How to Use, Cleaning & Maintenance, FAQs |
| **JTBD-05** | **Emotional** | *When I order an appliance from a newer D2C brand online, I want transparent delivery dates, clear warranty coverage, accessible spare parts, and authentic buyer photos, so that I feel safe spending ₹5,699 without regret.* | `EV-02`, `EV-04`, `EV-09`, `EV-12`, `EV-13` | Hero Trust & Pincode, Customer Reviews, Warranty & Support |
| **JTBD-06** | **Emotional** | *When I place an appliance on my visible kitchen counter, I want it to feel well-engineered and thoughtfully designed—like a chef's tool—so that I enjoy using it every day.* | `EV-08`, `EV-09` | Product Hero, Visual Design System, Chef Collaboration |

---

## Section 15: Customer Journey Mapping

> **Important Note:** Touchpoints and information gaps are grounded in site audits; the **Potential Emotion** row is explicitly **hypothetical (`[DESIGN HYPOTHESIS]`)** until validated via live customer interviews/testing.

| Attribute | 1. Awareness | 2. Discovery | 3. Product Exploration | 4. Evaluation | 5. Comparison | 6. Trust Building | 7. Purchase Decision | 8. Ownership |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Customer Goal** | Notice a better way to blend/grind daily. | Check if BlendLabPro 2.0 fits budget & need. | Understand features, jars, presets, & aesthetics. | Verify real kitchen performance & ease of care. | Compare vs Wonderchef, Kuvings, Philips, & Cüraa 400W. | Confirm authenticity, delivery speed & warranty. | Choose colour, offers, & complete order smoothly. | Unbox, set up safely, clean easily, & get support. |
| **Customer Action** | Watches YFL/Chef Sanjyot reel or ad; searches blender. | Lands on PDP hero (`1440px` or `390px` mobile). | Swipes gallery, scans benefits, scrolls story bands. | Watches demo shorts, checks specs & cleaning rules. | Opens specs/comparison or switches browser tabs. | Reads reviews/photos, checks PIN code & warranty terms. | Picks Red/Grey, applies coupon/warranty, taps Buy/ATC. | Uses 45s/60s modes, cleans gasket, checks manual/warranty. |
| **Customer Question** | *"What is BlendLabPro 2.0?"* | *"Is ₹5,699 worth it? What's included?"* | *"What do the 4 buttons, 2 jars & 2 blades do?"* | *"Can it crush ice, make dosa batter & dry spices?"* | *"How is this different from Nutri-Blend or BlendLab 400W?"* | *"Will it leak? When will it arrive? Is warranty doorstep?"* | *"Am I paying extra for standard warranty? What's final price?"* | *"Why did the jar fog / how do I claim service?"* |
| **Touchpoint** | YouTube Shorts / Instagram / Search | PDP Header + Product Hero | Image Gallery, Story Sections, Interactive Anatomy | Demo Videos, Cooking Apps, Jar/Blade Guide, Cleaning | Specs Table, Comparison Matrix (currently missing!) | Reviews, Trust Grid, PIN Checker, FAQs | Variant Swatches, Warranty Toggle, Sticky Bar, Cart Drawer | Box Manual, Warranty Registration, WhatsApp/Email Support |
| **Potential Emotion *(Hypothesis)*** | Curious, inspired | Interested, slightly cautious | Engaged initially → fatigued if 18,756px bloat | Hopeful → confused by conflicting spice claims | Analytical → frustrated if forced off-site | Reassured by photos → skeptical if 5.0/106 mismatches | Confident if clear; hesitant if warranty/PIN unclear | Delighted by power; annoyed if surprised by dry-grind fog |
| **Potential Frustration** | Unclear if it's a blender or full Indian mixie | Scale unclear; coupons/warranty feel complex | Scrolling 11k px of repetitive story cards; broken FoodGallery images | Hero Details says avoid dry spices, FAQ #12 says yes | Zero comparison against Cüraa 400W or category peers | Unfilterable marquee reviews; fake static PIN message | Confused if `+₹899` is required for 2-yr warranty; small mobile buttons | Mis-using for dry spices; broken Footer manual/warranty links |
| **Information Requirement** | Category & core promise in 5 seconds | Price, savings, variant photos, scale, box count | Clear jar/blade roles & button functions | Real sound/texture video + cleaning & 60s limit | Honest comparison of wattage, jars, material, price | Clickable 1–5★ distribution, real delivery date, clear warranty scope | Clear net total, coupon apply feedback, accessible CTAs | Quick-start card, gasket care, working registration/manual link |
| **Design Opportunity** | Align ad/video promise with real PDP copy | Two-column Hero with scale cue & box preview | Trim redundant story chapters; fix broken images | Honest culinary matrix + real kitchen reels + cleaning guide | Add Cüraa Model & Category Comparison table | Restore interactive review filter + real PIN ETA + warranty table | Clarify free 2-yr vs optional extended warranty + 44px+ targets | Surface How-to-Use & working User Manual PDF link |

---

# PHASE 05 — PROBLEM DEFINITION

## Section 16: Key Customer Problems

### Problem 01: Contradictory & Confusing Ingredient Capability (Dry Grinding Conflict)
- **Evidence:** `EV-05`, `EV-10` — Original `curaahome.com` FAQ & Redesign `V2ProductHero.tsx` (line 575) warn against dry grinding spices (heat fogs Tritan jars), while Redesign `FoodGalleryStory.tsx` (`Spice Mixes`) and `V2FaqSection.tsx` (FAQ #12) promote grinding whole dry turmeric, pepper, and cinnamon.
- **Customer Concern:** *"Can I grind Indian dry masalas in this, or will it damage the jar?"*
- **Problem Statement:** Everyday home cooks considering BlendLabPro 2.0 receive conflicting instructions on dry spice grinding across the same PDP, creating expectation mismatch and risk of jar damage/returns.
- **Design Opportunity:** Replace conflicting claims with a single transparent **Ingredient & Jar Suitability Guide** across Hero, Applications, and FAQs—and cross-link Cüraa's steel-jar BlendLab option for heavy dry grinding.
- **Expected Outcome:** Fewer expectation mismatches, higher pre-purchase clarity, and reduced post-purchase fogging complaints.

### Problem 02: Broken & Repetitive Visual Storytelling (`18,756px` Scroll Fatigue)
- **Evidence:** `site-audit.json` (`18,756px` height, `5` broken FoodGallery images on Vercel, `ProductFeatureStory` duplicating baked-in raster titles below cards, pinned ScrollTriggers colliding with `V2StickyNav`).
- **Customer Concern:** *"I have to scroll forever and read the same specs four times, and some recipe photos are broken."*
- **Problem Statement:** Redundant scroll-hijacked story chapters inflate page height by 69% over the original while obscuring key engineering details behind overlapping sticky bars and broken filenames.
- **Design Opportunity:** Consolidate repetitive story bands into focused, non-colliding sections with URL-safe images and 100% live HTML typography.
- **Expected Outcome:** Faster scan-to-specs time and smoother reading flow on both desktop and mobile.

### Problem 03: Missing Practical Ownership & Accessory Context (Jars, Blades, Box & Cleaning)
- **Evidence:** `EV-01`, `EV-02`, `EV-04`, `EV-07`, `EV-11`, `EV-13` — Box contents are hidden inside a collapsed Hero accordion; jar capacities (`1000ml` vs `700ml` max fill), blade functions, scale dimensions, and gasket cleaning steps lack dedicated visual modules.
- **Customer Concern:** *"What exactly comes in the box, how big is it on my counter, and is cleaning under the blades annoying?"*
- **Problem Statement:** First-time online appliance buyers cannot quickly verify physical dimensions, jar/blade pairings, box contents, or gasket maintenance without hunting through collapsed drawers and FAQs.
- **Design Opportunity:** Add an In-Scale hero image, a dedicated **What's in the Box** visual inventory, a **Jar & Blade Guide**, and a **3-Step How to Use & Cleaning** strip.
- **Expected Outcome:** Reduced uncertainty about physical size, accessory usefulness, and daily cleaning effort.

### Problem 04: Unclear Model Differentiation & Price Justification
- **Evidence:** `EV-06`, `EV-08` — No comparison exists between BlendLabPro 2.0 (1200W, ₹5,699), BlendLab (400W, 3 jars incl. steel, ₹3,399), and ChopLab Pro, nor clear plain-language explanation of why 1200W + copper + metal coupler matters.
- **Customer Concern:** *"Why is this ₹5,699 instead of ₹3,000, and should I buy BlendLab or BlendLabPro 2.0?"*
- **Problem Statement:** Buyers lack a structured comparison or plain-language translation of engineering specs into everyday Indian cooking value.
- **Design Opportunity:** Convert technical specs into a `Feature → Benefit → Everyday Application` block and add a factual Cüraa product comparison table.
- **Expected Outcome:** Stronger perceived value for BlendLabPro 2.0 and fewer mismatched model purchases.

### Problem 05: Purchase Friction, Warranty Confusion & Non-Functional Controls
- **Evidence:** `EV-04`, `EV-12`, `V2ProductHero.tsx` — Warranty checkbox (`+₹899`) risks looking like a paid add-on for the 2-year warranty shown in the trust grid; PIN checker returns static `7-10 Days` for any 6 digits; `Book a Live Demo` triggers a browser `alert()`; Footer policy/manual links point to `#v2`/`#specs`.
- **Customer Concern:** *"Is the 2-year warranty included free? Will it really deliver to my PIN code? Where is the actual manual?"*
- **Problem Statement:** Ambiguous warranty wording, mocked PIN/demo interactions, and broken anchor links undermine buyer trust right at the moment of conversion.
- **Design Opportunity:** Clarify *"2-Year Standard Warranty Included FREE"* vs optional extended coverage, implement real PIN feedback states, replace `alert()` with proper drawers/modals, and connect genuine policy/manual destinations.
- **Expected Outcome:** Lower hesitation in the buy box and fewer support queries before checkout.

### Problem 06: Unfilterable Social Proof & Rating Inconsistencies
- **Evidence:** `EV-09`, `EV-13`, `V2ReviewsSection.tsx` — Hero shows `5.0`, Reviews shows `4.9 / 5.0` (106 reviews), Original says `5,000+ Reviews`; Redesign marquee scrolls cards automatically with page scroll (`x: -280`), cuts off edges, removes clickable star distribution bars, and blocks unified photo browsing.
- **Customer Concern:** *"Let me filter reviews by 4★/photos and actually read them without cards sliding away!"*
- **Problem Statement:** Replacing filterable, static review cards with a scroll-scrubbed marquee prevents shoppers from inspecting critical feedback and unboxing photos.
- **Design Opportunity:** Restore a clean static editorial review layout with clickable star distribution filters, photo-only toggle, keyword search/tags, and unified lightbox photo traversal.
- **Expected Outcome:** Higher perceived authenticity and faster answer-finding for hesitant buyers.

### Problem 07: Mobile Touch Ergonomics & Viewport Friction
- **Evidence:** `site-audit.json` — `57` interactive controls on Redesign mobile (`390px`) are under `44×44px` (`14×14px` announcement arrows, `26px` coupon copy buttons, `40×40px` stepper/header buttons, `14×16px` checkbox); `13,712px` mobile scroll height; mobile sticky bar omits selected variant & warranty status.
- **Customer Concern:** *"Buttons are cramped on my phone, and the page feels endless to scroll."*
- **Problem Statement:** Sub-44px tap targets and an overly tall vertical stack increase thumb effort and mobile drop-off risk.
- **Design Opportunity:** Enforce `≥44×44px` interactive hit areas across mobile, compact the page flow, and upgrade the mobile sticky bar to show variant + price + primary CTA cleanly.
- **Expected Outcome:** Smoother one-handed mobile browsing and lower accidental-tap frustration.

---

## Section 17: How Might We (HMW) Questions

1. **HMW-01:** How might we communicate BlendLabPro 2.0's core purpose, variant options, included accessories, and ₹5,699 value within the first screen without cluttering the buy box?
2. **HMW-02:** How might we set honest, consistent expectations about supported Indian wet/smoothie/batter tasks versus dry-spice limitations so buyers never feel misled?
3. **HMW-03:** How might we demonstrate real blending performance, texture outcomes, and realistic operating noise so shoppers trust its 1200W capability?
4. **HMW-04:** How might we simplify jar (`1000ml` vs `700ml`), blade (`6-leaf`), and digital preset (`45s Smart` / `60s Power` / `Pulse`) selection at a glance?
5. **HMW-05:** How might we address daily ownership fears—gasket cleaning, leakage prevention, jar durability, and spare parts—in under 30 seconds of scanning?
6. **HMW-06:** How might we help shoppers choose confidently between BlendLabPro 2.0 and other Cüraa appliances without overwhelming them?
7. **HMW-07:** How might we restore credible, filterable social proof and transparent delivery/warranty reassurance close to purchase actions?
8. **HMW-08:** How might we streamline the `18,756px` redesign into a crisp, `44×44px+` touch-accessible mobile experience?

---

## Section 18: Opportunity Prioritisation

> **Assessment Note:** Priority tiers and Impact/Effort placements represent a **provisional expert UX assessment** pending stakeholder review and live analytics validation.

### Impact vs Effort Matrix

| Quadrant | Initiatives |
| :--- | :--- |
| **High Impact, Low Effort *(Quick Wins — Do First)*** | • Fix all 5 broken FoodGallery image URLs (kebab-case sync & deploy)<br>• Reconcile dry-grinding contradiction across Hero Details, FoodGallery & FAQs<br>• Fix broken `#specs`/`#usage`/`#v2` links & align `5.0`/`4.9` rating + delivery `7-10`/`10-12` days copy<br>• Clarify *"2-Yr Standard Warranty Free"* vs paid Extended Warranty label<br>• Enforce `44×44px+` tap targets on mobile buttons, coupons & header icons<br>• Fix Tailwind font config (`Clash Display` + `General Sans` vs `Instrument Sans`) |
| **High Impact, High Effort *(Strategic Core — Plan & Build)*** | • Replace `V2ReviewsSection` scroll-marquee with clickable star-bar & photo-filter review UI<br>• Redesign Hero Gallery with In-Scale photo, video badge & unified right-column offers<br>• Consolidate `CinematicProductStoryV2` (trim ~40% vertical bloat, fix sticky nav overlap, remove duplicate raster text)<br>• Build **Jar & Blade Guide**, **What's in the Box** visual spread, **How to Use & Gasket Cleaning**, and **Cüraa Model Comparison** |
| **Low Impact, Low Effort *(Polish)*** | • Replace `alert()` popups on Live Demo & Checkout with clean inline modal/toast states<br>• Rename vague `"Suggestions"` header label & clean up `"SYS.ARCH"` footer tag<br>• Add `loading="eager"` / `fetchpriority="high"` on hero primary image |
| **Low Impact, High Effort *(Defer / Later Phase)*** | • Live backend Shopify/Shiprocket PIN-code API integration (if not yet provisioned, provide city/zone selector + honest courier timeline range)<br>• Interactive acoustic decibel comparison widget (requires studio sound recording) |

### Priority Classification (P0 / P1 / P2)

- **P0 — Essential Purchase Experience (Fix Immediately):** Broken FoodGallery images; Dry-grinding contradiction; Warranty free-vs-paid clarity; Mobile `44×44px+` tap targets; Authentic PIN/demo states (no `alert()`); Review filterability & honest rating alignment; Broken footer/sticky links; Hero offer & scale clarity.
- **P1 — Product Education & Customer Confidence:** Visual What's in the Box; Jar & Blade combination guide; How to Use & Gasket Cleaning guide; Cüraa Model Comparison (`BlendLabPro 2.0` vs `BlendLab 400W` vs `ChopLab Pro`); Consolidating redundant story chapters & fixing sticky header collision; Reconciling `Clash Display` + `General Sans` typography.
- **P2 — Additional Experience Enhancements:** Real-time courier ETA API; Interactive spare-parts quick-add strip; Full downloadable multilingual User Manual PDF viewer; Micro-interaction refinements & telemetry instrumentation.

---

# PHASE 06 — INFORMATION ARCHITECTURE & USER FLOW

## Section 19: Proposed Information Architecture

### Adjusted 17-Section Product Detail Page Sequence
*(Adjusted from the baseline IA after auditing both `curaahome.com` and `curaahome.vercel.app` to eliminate redundant storytelling while adding missing decision modules.)*

| Order | Section Name | Strategic Purpose & Placement Rationale |
| :---: | :--- | :--- |
| **01** | **Announcement Bar & Header** | Placed first for immediate brand orientation, live promo access, mega menu discovery (`Blend & Mix`, `Chop & Dice`, etc.), `Warranty`, `Spare Parts`, search, account, and cart count. |
| **02** | **Product Hero & Buy Module** | Top conversion anchor combining multi-angle/in-scale gallery + video thumbnail on left, and rating, value proposition, price, offers, variants, quantity, warranty, CTAs, EMI, and PIN check on right. |
| **03** | **Quick Product Benefits Strip** | Directly below hero to validate the ₹5,699 price in 5 seconds (`Feature → Benefit → Everyday Application` for 1200W Copper Motor, 6-Leaf Blade, Metal Coupler, Dual Cooling). |
| **04** | **Sticky Section Navigation** | Appears once scrolled past Hero (`Overview`, `Applications`, `Jar & Blade`, `Specs`, `Compare`, `Reviews`, `FAQ`) + live variant badge + `Add to Cart` (and compact Mobile Sticky Purchase Bar). |
| **05** | **Everyday Cooking Applications** | Shows verified culinary uses (Smoothies & Shakes, Wet Chutneys & Pastes, Soaked Idli/Dosa Batter, Soups & Nut Spreads) early so buyers connect hardware to daily Indian cooking. |
| **06** | **Product Performance Demonstration** | Real kitchen video shorts (`See It in Action`) with crisp posters, recipe labels, and authentic audio context right after applications—proving real texture results before deep specs. |
| **07** | **Motor, Controls & Engineering** | Consolidates `ProductIntroduction`, `CinematicProductFilm` (Digital Interface 45s/60s/Pulse), and key durability details (`Suction Feet`, `Cooling Vents`, `Spillage Hole`, `Metal Coupler`) into one tight, non-repetitive engineering showcase. |
| **08** | **Jar & Blade Guide** | Answers the #1 accessory question: visual comparison of 1000ml Tall Jar vs 700ml Short Jar, MAX fill line, 6-leaf blade assembly, Sipper vs Storage lids, and explicit wet vs dry guidance. |
| **09** | **How to Use** | 3-step visual setup & operation guide (Fill to MAX → Twist & Lock Safety Interlock → Select 45s/60s/Pulse, max 60s cycle) to prevent user error and heat fogging. |
| **10** | **Cleaning & Maintenance** | Directly addresses top category objection (`EV-01`, `EV-02`): 15-second warm-water self-clean pulse, safe gasket removal/drying, and dishwasher vs hand-wash rules. |
| **11** | **Chef Sanjyot Keer Expertise** | Editorial collaboration spotlight connecting Chef Keer's culinary engineering philosophy and Indian recipe testing to trust. |
| **12** | **Cüraa Product Comparison** | Side-by-side verified comparison (`BlendLabPro 2.0` vs `BlendLab 400W` vs `ChopLab Pro`) helping shoppers pick the right wattage, jar material (Tritan vs Steel), and price. |
| **13** | **What's in the Box** | Labelled visual grid of all 8 verified included items (`1200W Base`, `1000ml Jar`, `700ml Jar`, `2× Blade Lids`, `Sipper Lid`, `Storage Lid`, `Spatula`, `Manual & Warranty Card`). |
| **14** | **Technical Specifications & Exploded View** | Paired exploded hardware video/render with clean categorised specifications (`Performance`, `Capacity & Materials`, `Safety & Dimensions`) + User Manual PDF link. |
| **15** | **Genuine Customer Reviews** | Authentic `106` verified reviews with clickable `5★–1★` distribution bars, `With Photos` & topic filters, and unified photo lightbox traversal. |
| **16** | **Warranty, Support & FAQs** | 4-pillar Trust Guarantees + clear Standard 2-Yr vs Extended Warranty coverage table + reconciled FAQs (consistent with Hero & Specs) + WhatsApp/Email support strip. |
| **17** | **Brand Marquee & Footer** | Compact brand closing marquee + working policy links (`Privacy`, `Terms`, `Shipping`, `Returns`, `Warranty Registration`, `Spare Parts`, Mumbai corporate address). |

---

## Section 20: Purchase User Flow (with Alternative & Error States)

```mermaid
flowchart TD
    A["Land on BlendLabPro 2.0 PDP"] --> B["Explore Gallery, Video & Benefits"]
    B --> C{"Select Colour Variant"}
    C -->|"Red or Grey (In Stock)"| D["Gallery Updates to Selected Variant"]
    C -->|"Out-of-Stock Variant"| D_OOS["Disabled CTA + 'Out of Stock' Badge + Notify Me / Switch Variant"]

    D --> E["Optional: Select Quantity & Extended Warranty"]
    E --> F["Check Delivery PIN Code (6 Digits)"]
    F -->|"Valid & Serviceable PIN"| G["Show Real Delivery Window & Prepaid/COD Status"]
    F -->|"Invalid Format (<6 digits / non-numeric)"| F_ERR["Inline Helper: 'Enter valid 6-digit Indian PIN'"]
    F -->|"Unserviceable PIN"| F_UN["Inline Notice: 'Delivery unavailable for PIN — Try alternate PIN or Contact Support'"]

    G --> H{"Click Primary CTA"}
    B -->|"Scrolled Past Hero on Mobile"| M_BAR["Mobile Sticky Bottom Bar (Variant + Price + Add to Cart)"]
    M_BAR --> H

    H -->|"Add to Cart / Buy Now"| I["Button Loading State (Spinner + Disabled Double-Tap)"]
    I -->|"API / Cart Error"| I_ERR["Inline Alert Banner: 'Could not add item. Retry' (Preserves Variant/Warranty)"]
    I -->|"Success"| J["Slide-Over Cart Drawer Opens with Variant, Warranty Line, & Total"]
    J -->|"User Changes Variant or Qty"| K["Live Subtotal Recalculation in Drawer"]
    J -->|"Proceed to Checkout"| L["Redirect to Store Checkout (Out of Scope)"]
```

### Required State Specifications
- **Variant Change:** Immediately switches main gallery array, sticky bar thumbnail/label, and cart item variant without resetting scroll position or warranty selection.
- **Loading State:** Primary `Add to Cart` / `Buy Now` button displays an inline spinner and `aria-busy="true"` for `300–600ms` (or async cart mutation duration) to prevent duplicate cart additions.
- **Add-to-Cart Error:** Displays a recoverable inline banner above the CTA without losing selected variant, quantity, or warranty plan.
- **Invalid / Unserviceable Pincode:** Clearly distinguishes format errors (`"Enter 6 digits"`) from unserviceable PIN codes (`"Currently not deliverable to [PIN]"`), offering a WhatsApp/Support fallback.
- **Out-of-Stock Variant:** Keeps the swatch clickable to inspect photos, replaces `Add to Cart` with `"Notify Me When Available"`, and suggests the in-stock alternate colourway.
- **Mobile Sticky CTA:** Appears only when Hero CTAs scroll out of the viewport; hides or docks cleanly above footer links without overlapping interactive elements.

---

# PHASE 07 — DETAILED SECTION-WISE DESIGN IMPROVEMENTS

## Design Decision 01: Header and Navigation

- **A. Existing Design:** Full-width `#FF003C` Crimson header (`64px`) with white Cüraa logo, 6 text links (`Products v`, `SALE`, `Gift Cards`, `Warranty v`, `Spare Parts v`, `Suggestions v`), and `32×32px` Search, Sign-in, and Cart icon buttons ([`original-desktop-hero.png`](file:///e:/curaahome/docs/research-screenshots/original-desktop-hero.png), [`original-mobile-hero.png`](file:///e:/curaahome/docs/research-screenshots/original-mobile-hero.png)).
- **B. Current Redesign:** `32px` `#111111` promo announcement bar + `64px` `#FFFFFF` clean header with red Cüraa logo, 6 links (`Products v`, `Black Friday Bash`, `Gift Cards`, `Warranty v`, `Spare Parts v`, `Suggestions v`), `40×40px` Search/Account/Cart buttons, and interactive 2-column Mega Menu (`V2Header.tsx`).
- **C. Identified Issue:**
  - *Observed:* Announcement bar chevrons measure `14×14px` on mobile; Search, Account, Cart, and Mobile Menu toggle are `40×40px` (below `44×44px` minimum); Search button has no modal/action wired in `V2Header.tsx`; `"Suggestions"` is an ambiguous category name; `Black Friday Bash` links to `#black-friday` and `Gift Cards` to `#gift-cards` (neither anchor exists on `V2Page`).
  - *Hypothesis:* Unwired Search and dead `#black-friday`/`#gift-cards` links cause quick bounce or confusion for shoppers looking for other Cüraa products.
- **D. Research Evidence:** `site-audit.json` (`V2Header` mobile tap targets `14×14px` and `40×40px`); NN/g Heuristic #2 (*Match between system and real world*) & #4 (*Consistency*); WCAG 2.5.8 / Apple HIG `44×44px` minimum target size.
- **E. Proposed Changes:**
  - **Keep:** Clean `#FFFFFF` header, 2-column category Mega Menu, prominent `Warranty` and `Spare Parts` links, and dismissible/pausable dark announcement strip.
  - **Improve:** Increase announcement arrows and mobile header buttons to `44×44px`; rename `"Suggestions"` to `"Recipes & Care"` (or `"Support & Guides"`); wire live Search overlay; ensure `Black Friday Bash` / `Gift Cards` link to valid destinations or open offer drawer; add hover-to-pause + prefers-reduced-motion pause on announcement bar.
- **F. Proposed Wireframe:**
```
+---------------------------------------------------------------------------------+
| [<]   Free Express Delivery Across India · Extra 10% Off: CURAABF10 [Copy]  [>] | (40px, paused on hover)
+---------------------------------------------------------------------------------+
| [Cüraa Logo]   Products v   Offers   Warranty v   Spare Parts v   Recipes & Care | [Q 44px] [User 44px] [Bag(1) 44px] |
+---------------------------------------------------------------------------------+
Mobile (390px):
| [Menu 44px] [Cüraa Logo]                              [Q 44px] [User 44px] [Bag 44px] |
```
- **G. Proposed High-Fidelity Concept:** `#FFFFFF` sticky header (`border-b border-[#E5E5E5]`), `15px` General Sans Medium nav links (`#141414`, hover `#FF003C`), `44×44px` icon hit boxes, and `40px` `#141414` announcement bar with `#FFFFFF` text and visible `2px solid #FF003C` focus rings.
- **H. Design Rationale:** Preserves the clean editorial white header approved in V2 while eliminating sub-44px mobile mis-taps and dead anchor links.
- **I. UX Principles:** Fitts's Law (`44×44px` targets), Recognition over Recall (explicit labels over `"Suggestions"`), Accessibility (motion control).
- **J. Customer Benefit:** Effortless thumb navigation on mobile, working search, and instant access to spare parts/warranty.
- **K. Business Benefit:** Higher product/category discovery and fewer dead-click exits.
- **L. Validation Method:** Task-based mobile usability check (*"Find replacement jar or warranty registration from top nav"*) + click-through audit.

---

## Design Decision 02: Product Hero (Desktop Two-Column & Mobile Layout)

- **A. Existing Design:** Asymmetric 2-column hero on warm `#FAF7F4`; left vertical thumbnail rail + square image with stamped `"2 Year Warranty"` sticker + coupons trapped underneath photo; right column with rating pill, H1 `BlendLabPro 2.0`, price, `+ Add` quantity, warranty toggle, 3 stacked pills (`Buy Now`, `Add to Cart`, `Book a Live Demo Now`), UPI EMI card, PIN checker, 6-item trust grid, collapsed `Details`, and overlapping floating WhatsApp/Video buttons ([`original-desktop-hero.png`](file:///e:/curaahome/docs/research-screenshots/original-desktop-hero.png)).
- **B. Current Redesign:** 7:5 split (`lg:col-span-7` sticky gallery + `lg:col-span-5` buy column) on `#FFFFFF`; moves coupons (`CURAABF10`, `EXTRASAVING`) into right column, switches to `- 1 +` stepper, expands warranty to `1 Year (+₹549)` / `2 Year (+₹899)`, and removes floating FAB clutter ([`redesign-desktop-hero.png`](file:///e:/curaahome/docs/research-screenshots/redesign-desktop-hero.png), [`redesign-mobile-hero.png`](file:///e:/curaahome/docs/research-screenshots/redesign-mobile-hero.png)).
- **C. Identified Issue:**
  - *Observed:* (1) Hero subtitle uses jargon (*"nutrient extractor with 6-leaf SUS304 vortex blades"*) without plain Indian cooking context; (2) Primary gallery image still contains baked-in `"2 Year Warranty"` red circle badge; (3) Warranty checkbox confuses free `2 Years Warranty` (shown in trust grid below) with paid `+₹899` Extended Warranty; (4) Mobile `390px` pushes `Variant`, `Add to Cart`, and `Buy Now` far below the fold; (5) No quick 3-bullet value summary or box item count above CTAs.
  - *Hypothesis:* First-time visitors scanning only the hero may miss what comes in the box or worry they have to pay ₹899 extra to get any warranty.
- **D. Research Evidence:** `EV-11` (Baymard: 56% inspect images first; 42% look for scale), `EV-12` (64% check delivery on PDP), `V2ProductHero.tsx` audit (`L293–337`, `L473`).
- **E. Proposed Changes:**
  - **Add:** 3 concise benefit bullets right under subtitle (`1200W Pure Copper Motor · 1000ml + 700ml Tritan Jars · Smoothies, Chutneys & Wet Batters`); inline *"Includes: Power Base, 2 Jars, 2 Blade Lids, Sip & Storage Lids, Spatula"* summary line; clear `"2-Yr Standard Warranty Free"` badge beside `"Optional +1/+2 Yr Extended Protection"`.
  - **Reposition/Refine:** Remove `"2 Year Warranty"` sticker from clean studio photo; keep `Add to Cart` / `Buy Now` clear with distinct primary (`#FF003C` `Add to Cart` or `Buy Now`) vs secondary (`#141414` outline) hierarchy; move `Book a Live Demo` into a discreet text link below EMI to reduce button stack clutter.
- **F. Proposed Wireframe (Desktop & Mobile):**
```
DESKTOP (1440px, 12-Col Grid, max-w 1320px):
+------------------------------------+  +----------------------------------------+
| [Main 1:1 Studio Product Photo]    |  | ***** 4.9 (106 Verified Reviews) [v]   |
| (No sticker overlay; crisp white/  |  | BlendLabPro 2.0                        |
|  ivory stage + [> Play Demo] pill) |  | Commercial 1200W Blender & Wet Grinder |
|                                    |  | * Smoothies, Chutneys & Idli Batter    |
|                                    |  | * 1000ml + 700ml Tritan Jars + 2 Blades|
+------------------------------------+  | ₹5,699  MRP ₹8,999  Save ₹3,300 (37%)  |
| [1][2][3][4 Scale][5 Box][6 Video] |  | Inclusive of all taxes                 |
+------------------------------------+  | [OFFER] Extra 10% Off: CURAABF10 [Copy]  |
                                        | Variant: Crimson Red  [Red] [Grey]     |
                                        | [ ] Add Extended Protection (Free 2Yr  |
                                        |     Standard Included)  [+1Yr] [+2Yr]  |
                                        | [- 1 +]  [   Add to Cart (Primary)   ] |
                                        | [        Buy Now — ₹5,699            ] |
                                        | [Pay ₹1,425 EMI on UPI | Plans ->]     |
                                        | PIN: [______] [Check] -> Est. Delivery |
                                        | Free Prepaid | 2Yr Warranty | 7d Return|
                                        +----------------------------------------+

MOBILE (390px):
+----------------------------------+
| [1:1 Swipeable Product Gallery]  |
| [Thumbnails / Dots + Video Chip] |
+----------------------------------+
| ***** 4.9 (106 Reviews)          |
| BlendLabPro 2.0                  |
| ₹5,699  MRP ₹8,999  37% OFF      |
| Variant: [Red 48px] [Grey 48px]  |
| [OFFER] CURAABF10 [Copy 44px]    |
| [- 1 +] [ Add to Cart (48px) ]   |
| [      Buy Now — ₹5,699       ]  |
| PIN Check + 2x2 Trust Icons      |
+----------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#FFFFFF` hero stage (`border-b border-[#E5E5E5]`), H1 `44px` (`32px` mobile) Clash Display Bold (`#141414`), body `16px` General Sans (`#52525B`), `#FF003C` primary CTA (`min-h-[48px]`, `rounded-[8px]`), `#141414` secondary outline button, `48×48px` variant swatches with `2px solid #FF003C` active border.
- **H. Design Rationale:** The two-column layout pairs visual product inspection (left) directly adjacent to price, variant, and purchase triggers (right), letting users verify hardware details without losing their place in the buy flow, while avoiding overwhelming full spec tables in the hero.
- **I. UX Principles:** Hick's Law (fewer competing primary stacks), Visual Hierarchy, Gestalt Proximity, Baymard Above-the-Fold Clarity.
- **J. Customer Benefit:** Instant comprehension of capabilities, included items, true net price, and warranty within 10 seconds.
- **K. Business Benefit:** Reduces purchase hesitation and improves mobile/desktop buy-box clarity.
- **L. Validation Method:** 5-second first-impression test + moderated think-aloud hero comprehension task.

---

## Design Decision 03: Product Image Gallery

- **A. Existing Design:** Vertical 7-thumbnail column on left + 1:1 main image (`herobanner01`–`herobanner10`) with `"2 Year Warranty"` sticker on photo #1 and text-heavy infographics in later slides (`original-desktop-hero.png`).
- **B. Current Redesign:** Bottom horizontal thumbnail rail (7 images for Red, 6 for Grey) under sticky 1:1 photo stage (`V2ProductHero.tsx` L117–167). Arrows appear only on hover (`opacity-0 group-hover:opacity-100`).
- **C. Identified Issue:**
  - *Observed:* (1) No hover zoom / click-to-enlarge lightbox on hero gallery; (2) Mobile gallery arrows (`36×36px`) are invisible until hover (broken on touch) and below `44×44px`; (3) No dedicated **In-Scale reference image** showing physical countertop height (`38.5cm`) next to standard kitchen items; (4) No **video demonstration thumbnail** inside the hero thumbnail rail (`EV-11` Baymard); (5) Grey variant defaults to only 6 images (reusing 2 Red banner slides `herobanner03`, `herobanner04`).
- **D. Research Evidence:** `EV-11` (Baymard: 42% of users gauge size/scale from images; video thumbnails belong in the main gallery rail with a clear play icon; hidden hover controls fail touch users).
- **E. Proposed Changes:**
  - Order the 6–8 gallery slots intentionally: (1) Clean Studio Hero (no sticker), (2) Full Component/Accessories Layflat, (3) **In-Scale Kitchen Counter Photo** (`38.5cm H × 15.5cm W`), (4) Close-up of 6-Leaf Blade & Metal Coupler, (5) Digital Control Panel Close-up, (6) Lifestyle Smoothie/Chutney Pour, (7) **30s Product Demo Video Thumbnail** (with play icon badge).
  - Add click-to-zoom / lightbox modal on desktop and pinch/swipe + visible pagination dots (`44×44px` tap arrows) on mobile.
- **F. Proposed Wireframe:**
```
+--------------------------------------------+
|                              [Zoom Icon]   |
|        Clean Studio / In-Scale /           |
|        Close-Up / Video Stage              |
|  [< 44px]                       [> 44px]   |
+--------------------------------------------+
| [1 Hero] [2 Box] [3 Scale] [4 Blade] [▶Vid]|
+--------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#F8F6F2` soft studio backdrop on gallery stage (`rounded-[8px]`, `1px solid #E5E5E5`), `72×72px` thumbnails (`rounded-[6px]`, `2px solid #FF003C` active), and a `#141414/80` Play badge on the video thumbnail.
- **H. Design Rationale:** Online shoppers cannot pick up the blender; combining scale, close-up hardware texture, box layout, and video directly in the primary gallery bridges the physical inspection gap.
- **I. UX Principles:** Baymard Image Gallery Standards, Mental Model Matching, Touch Accessibility.
- **J. Customer Benefit:** Accurately judges countertop fit (`38.5cm` under cabinets), material finish, and included parts before buying.
- **K. Business Benefit:** Reduces size-mismatch returns and strengthens perceived hardware quality.
- **L. Validation Method:** Usability test task: *"Show how you would check the size of the blender and see the blades up close."*

---

## Design Decision 04: Pricing and CTA

- **A. Existing Design:** `₹5,699` `MRP ₹8,999` `Save ₹3,300` `37% OFF`, split coupons below hero photo, `+ Add` quantity pill, and 3 equal-width full-pill buttons (`Buy Now`, `Add to Cart`, `Book a Live Demo Now`).
- **B. Current Redesign:** Clean price block with `Inclusive of all taxes`, stacked coupon rows (`CURAABF10`, `EXTRASAVING`), `- 1 +` stepper beside `Add to Cart`, full-width `Buy Now — ₹5,699`, and `Book a Live Demo Now` (`V2ProductHero.tsx` L199–395).
- **C. Identified Issue:**
  - *Observed:* (1) Clicking `CURAABF10` or `EXTRASAVING` copies text to clipboard (`26px`-tall button), yet there is no confirmation if it auto-applies in the cart drawer; (2) `Add to Cart` is an outlined white button (`#FFFFFF`) while `Buy Now` is solid `#FF003C`, splitting visual priority; (3) `Book a Live Demo Now` sits at equal button height (`48px`) directly under `Buy Now`, competing for primary attention and opening a browser `alert()`; (4) No loading/success state on `Add to Cart`—clicking instantly snaps open the drawer with no micro-feedback or error handling.
- **D. Research Evidence:** `EV-12` (Baymard: total order cost transparency near CTA); `site-audit.json` (`26px` coupon button height on mobile); NN/g Heuristic #1 (*Visibility of system status*).
- **E. Proposed Changes:**
  - Keep authentic verified pricing (`₹5,699` vs `₹8,999 MRP`, `Save ₹3,300 / 37% OFF`, zero fake timers).
  - Enlarge coupon `Copy / Apply` buttons to `44px` tap target height and reflect applied coupon estimate cleanly inside the Cart Drawer.
  - Make **Add to Cart** the clear primary `#FF003C` action (alongside quantity stepper) or pair `Add to Cart` + `Buy Now` cleanly without a third competing `48px` Demo button (`Book a Live Demo` moves to a compact text action link with a real inline booking modal).
  - Add brief loading + `"Added ✓"` state on `Add to Cart` before opening the drawer.
- **F. Proposed Wireframe:**
```
₹5,699   MRP ₹8,999   Save ₹3,300 (37% OFF)
Inclusive of all taxes · Free Express Delivery

+----------------------------------------------------+
| [OFFER] Extra 10% Off (up to ₹500)  [CURAABF10 44p]|
| [SALE]  Extra 5% Off at checkout    [EXTRASAVING ] |
+----------------------------------------------------+
[ -  1  + ]  [        Add to Cart (Primary)        ]
[             Buy Now — ₹5,699 (Dark)              ]
         Need a live walkthrough? Book Live Demo ->
```
- **G. Proposed High-Fidelity Concept:** `#141414` bold `32px` price, `#71717A` strikethrough MRP, `#16834B` savings pill, `#FF003C` `48px` primary CTA (`hover: #E60036`), `#141414` secondary `48px` Buy Now button, crisp `1px solid #E5E5E5` coupon box.
- **H. Design Rationale:** Clear primary vs secondary vs tertiary hierarchy prevents decision paralysis while ensuring coupon savings carry into the cart state.
- **I. UX Principles:** Von Restorff Effect, Fitts's Law, NN/g Heuristic #1 (*System Status*).
- **J. Customer Benefit:** Zero guesswork on total price, active discounts, or whether item was added to cart.
- **K. Business Benefit:** Cleaner path to cart without accidental bounces to external demo popups.
- **L. Validation Method:** Interactive prototype test tracking hesitation/mis-clicks around coupons, quantity, and cart confirmation.

---

## Design Decision 05: Delivery and Trust

- **A. Existing Design:** `Check Estimated Time of Arrival` PIN input + 6-icon trust grid (`Free Prepaid Delivery`, `2 Years Warranty - Read policy`, `Delivery Timeline 10-12 Days`, `Pan India After Sales Support`, `7 days returnable - Read policy`, `Secure Transaction`).
- **B. Current Redesign:** Same 6-icon grid + PIN form, but PIN form returns hardcoded `7-10 Days` for *any* 6 digits (e.g., `000000`), and `"Read policy"` links jump to `#specs` (`V2ProductHero.tsx` L93–94, L458–518).
- **C. Identified Issue:**
  - *Observed:* (1) `10-12 Days` (Original) vs `7-10 Days` (Redesign) conflict; (2) Static mock PIN checker breaks trust if savvy shoppers test `000000` or `999999`; (3) `"Read policy"` links jump nowhere meaningful (`#specs`); (4) Standard 2-year warranty vs paid extended warranty relationship is unclear.
- **D. Research Evidence:** `EV-04` (warranty exclusion transparency), `EV-12` (Baymard: 64% evaluate shipping on PDP; exact date ranges beat vague numbers; 27% ignore top banners).
- **E. Proposed Changes:**
  - Reconcile one verified delivery timeline with stakeholder (`e.g., Dispatch in 24–48 hrs · Est. delivery [Range] based on PIN region`) and validate Indian PIN prefix rules (`^[1-8][0-9]{5}$`) with clear invalid/unserviceable states.
  - Link `"Read policy"` directly to clean summary modals/drawers for **2-Year Warranty Coverage** and **7-Day Return Policy**.
  - Surface `"Free Express Prepaid Delivery"` directly beside the price/CTA, not only in the top banner.
- **F. Proposed Wireframe:**
```
+---------------------------------------------------+
| Delivery & Serviceability                         |
| [ Enter 6-digit PIN ]  [ Check (44px) ]           |
| ✓ Delivering to 400053 · Est. Delivery: 3–5 Days  |
+---------------------------------------------------+
| [Truck] Free Prepaid Delivery  [Shield] 2-Yr Free |
| [Clock] Dispatch in 24–48 hrs  [Rotate] 7-Day Ret |
| [Headset] Pan-India Support    [Lock] UPI/Cards   |
+---------------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#FFFFFF` / `#F8F6F2` flat `1px solid #E5E5E5` container, `#16834B` semantic green for verified serviceable status, `#DC2626` for invalid PIN, `#FF003C` `20px` outline icons, `14px` General Sans copy.
- **H. Design Rationale:** Honest PIN validation and real policy drawers resolve anxiety at the point of purchase without sending users away from the PDP.
- **I. UX Principles:** Baymard Shipping UX, NN/g Heuristic #9 (*Error diagnosis & recovery*), Trust Transparency.
- **J. Customer Benefit:** Knows real delivery eligibility and exact warranty/return rules before entering payment details.
- **K. Business Benefit:** Reduces pre-purchase cart abandonment and post-order "where is my order / how to return" tickets.
- **L. Validation Method:** Test PIN error/success scenarios and policy link comprehension in moderated user sessions.

---

## Design Decision 06: Product Benefits

- **A. Existing Design:** Embedded inside static graphic cards (`Suction Feet Keep it Steady`, `Smart Cooling Vents`, `Spillage Hole`, `1200W Beast Motor`, `6-Leaf Blades`) across long carousels (`original-desktop-scroll-2.png`, `scroll-4.png`).
- **B. Current Redesign:** Spread across 3 separate GSAP story sections (`ProductIntroduction`, `ProductFeatureStory` with 8 horizontal cards, `ProductPerformanceStory` with 3 slides), repeating `"1200W"`, `"22,000 RPM"`, `"6 blades"`, and `"hands-free"` multiple times (`redesign-desktop-scroll-1.png` to `scroll-4.png`).
- **C. Identified Issue:**
  - *Observed:* `ProductFeatureStory` still displays raster images *with text baked inside* directly above live HTML titles saying the exact same words (`"Hands-free Operation"`, `"Smart Cooling Vents"`, `"Spillage Hole"`). Engineering specs aren't consistently translated into everyday Indian outcomes immediately below the Hero.
- **D. Research Evidence:** `EV-06`, `EV-08`, `EV-11` (Baymard: structured visual feature highlights outperform dense paragraphs or repetitive carousels).
- **E. Proposed Changes:**
  - Introduce a crisp 4-pillar **Feature → Benefit → Application** strip directly below Hero/Sticky Nav using authentic specs from `product.ts`:
    1. `1200W Pure Copper Motor (22,000 RPM)` → Sustained torque without stalling → Thick soaked dal batters, frozen fruit & ice → `EV-06, EV-08`
    2. `6-Leaf SUS304 Vortex Blades (Detachable)` → Fast, lump-free liquefaction & effortless rinsing → Silky coconut chutneys & green smoothies in 20–45s → `EV-07, EV-09`
    3. `Reinforced Metal-to-Metal Drive Coupler` → Resists tooth stripping under heavy wet loads → Daily household mixing durability → `product.ts`
    4. `Dual Cooling Vents + Spillage Drainage + Suction Feet` → Prevents thermal cut-off, protects motor & stops counter rattle → Safe hands-free 45s/60s operation → `EV-03, EV-06`
- **F. Proposed Wireframe:**
```
+------------------+ +------------------+ +------------------+ +------------------+
| [Motor Icon]     | | [Blade Icon]     | | [Coupler Icon]   | | [Shield/Air Icon]|
| 1200W Copper     | | 6-Leaf Detachable| | Metal-to-Metal   | | Cool, Stable &   |
| High-Torque Motor| | SUS304 Blades    | | Drive Coupler    | | Spill-Protected  |
| Thick batters &  | | Silky texture &  | | Built for daily  | | Suction base +   |
| ice in seconds.  | | 15s easy rinse.  | | heavy resistance.| | drainage channel.|
+------------------+ +------------------+ +------------------+ +------------------+
```
- **G. Proposed High-Fidelity Concept:** Warm Ivory `#F8F6F2` band with flat `1px solid #E5E5E5` vertical dividers (no generic heavy drop shadows or glowing icons), `#FF003C` stroke icons, Clash Display headings, General Sans `14–15px` outcome copy.
- **H. Design Rationale:** Translates raw wattage and metallurgy into tangible kitchen tasks early in the scroll so value at ₹5,699 is clear before deep scrolling.
- **I. UX Principles:** Progressive Disclosure, Match Between System & Real World, Visual Scanning Efficiency.
- **J. Customer Benefit:** Understands *why* each engineering component matters in daily cooking within 5 seconds.
- **K. Business Benefit:** Justifies ₹5,699 pricing over ₹3,000 entry-level bullet blenders.
- **L. Validation Method:** Value-comprehension probing during usability sessions (*"In your own words, why does this cost ₹5,699?"*).

---

## Design Decision 07: Everyday Cooking Applications

- **A. Existing Design:** Static horizontal graphic `"What Will You Blend Today?"` listing 5 dotted items (`Smoothies & Shakes`, `Spice Mixes: Turmeric, masalas, coffee`, `Nut Butters`, `Chutneys & Sauces`, `Everyday Fixes`) ([`original-desktop-scroll-5.png`](file:///e:/curaahome/docs/research-screenshots/original-desktop-scroll-5.png)).
- **B. Current Redesign:** `FoodGalleryStory.tsx` — 5 interactive expanding vertical photo panels on Warm Stone `#F7F5F1` (`Smoothies & Shakes`, `Spice Mixes`, `Nut Butters`, `Chutneys & Sauces`, `Everyday Fixes`).
- **C. Identified Issue:**
  - *Observed Critical Bugs:* (1) All **5 images failed to render (`brokenImages`)** on `https://curaahome.vercel.app/` during live browser audit; (2) Panel 02 (`Spice Mixes` — *"Turmeric, masalas, freshly ground flavour"*) **contradicts** the Hero *Details* warning (*"Avoid using BLP 2.0 for dry grinding"*) and Original FAQ #1; (3) Panel labels on desktop use rotated vertical text (`writing-mode: vertical-rl; rotate-180`) which is slower to scan.
- **D. Research Evidence:** `EV-05`, `EV-10` (dry-grinding jar fogging risk), `site-audit.json` (5 broken images in `FoodGalleryStory`).
- **E. Proposed Changes:**
  - Deploy URL-safe kebab-case images (`strawberry-smoothie-pour.png`, `vibrant-coriander-chutney.png`, etc.) with `loading="eager"` or preloaded transitions so zero broken images occur.
  - **Fix Content Truth:** Replace `"Dry Spice Mixes"` with verified supported culinary applications: (1) Smoothies & Protein Shakes, (2) Fresh Chutneys & Wet Masalas *(ginger-garlic, coconut, tomato-onion base)*, (3) Soaked Idli & Dosa Batters, (4) Nut Butters & Date Pastes *(with splash of warm water/oil)*, (5) Soups, Dressings & Purees. Add an honest footnote: *"Built for wet blending, soaked batters & smoothies; avoid dry hard spice grinding to keep Tritan jars crystal clear."*
  - Add recommended preset & jar badge inside each active panel (e.g., `1000ml Jar · Smart Blend 45s`).
- **F. Proposed Wireframe:**
```
                  Good food. Your way.
   Verified everyday recipes made in 15–60 seconds.
+-----------------------+---------+---------+---------+---------+
| [Active Photo 40%]    | [02]    | [03]    | [04]    | [05]    |
| 01 SMOOTHIES & SHAKES | Chutneys| Batters | Nut     | Soups & |
| 1000ml Jar · 45s Mode | & Wet   | (Soaked | Butters | Purees  |
| Fresh fruits, ice &   | Masalas | Dal)    | & Dates |         |
| protein blends.       |         |         |         |         |
+-----------------------+---------+---------+---------+---------+
Note: Built for wet blending, smoothies & soaked batters. Avoid dry spice grinding.
```
- **G. Proposed High-Fidelity Concept:** Keep `FoodGalleryStory`'s clean `#F8F6F2` interactive expanding panel structure, remove rotated vertical unreadable labels on narrow viewports, use `1px solid #E5E5E5` sharp architectural borders, and show crisp `#FF003C` recipe tags (`1000ml · 45s`).
- **H. Design Rationale:** Showing real Indian dishes paired with the exact jar and preset reduces guesswork while fixing the factual dry-grinding contradiction.
- **I. UX Principles:** NN/g Heuristic #5 (*Error Prevention*) & #2 (*Real-world Match*).
- **J. Customer Benefit:** Immediate clarity on which daily Indian dishes work best and how long each takes.
- **K. Business Benefit:** Prevents misuse returns and builds recipe inspiration around Cüraa.
- **L. Validation Method:** Comprehension check: ask participants *"Which recipes can you make daily, and is there anything you should avoid grinding?"*

---

## Design Decision 08: Product Performance Demonstration

- **A. Existing Design:** `"See it in action"` section with 5 vertical cards rendering as solid black boxes before play (`original-desktop-scroll-6.png`).
- **B. Current Redesign:** `V2VideoGallery.tsx` (`"Less talk. More blending."`) showing 5 YouTube Shorts (`D2q1cXWZ120`, `UD1ciYSO-EI`, `hRmYfgd_LtU`, `9zFruWfVYJo`, `gOq9DGPLrVs`) with poster thumbnails, titles, muted hover preview, and click-to-open `9:16` player modal.
- **C. Identified Issue:**
  - *Observed:* (1) Video titles in `productVideos.ts` use engineering marketing phrasing (*"High-Torque Texture Extraction"*, *"6-Leaf SUS304 Blade Vortex Demo"*) rather than concrete recipe outcomes; (2) No visual tag showing duration, jar used, or ingredient quantities; (3) No guidance on operating sound expectations (`EV-03` Reddit noise concern); (4) Hover iframe autoplay (`youtube-nocookie.com`) can feel jittery on lower-bandwidth connections and fails on mobile touch; (5) Modal lacks keyboard Escape handler & previous/next video switching (which V1 `VideoPlayerModal` had!).
- **D. Research Evidence:** `EV-03` (apartment noise concern vs short cycle speed), `EV-07`, `EV-11` (Baymard video discoverability), `V2VideoGallery.tsx` code audit.
- **E. Proposed Changes:**
  - Use outcome-focused video titles (*"Coconut Chutney in 20s"*, *"Soaked Idli Batter in 45s"*, *"Frozen Berry & Ice Smoothie"*, *"15s Warm-Water Self-Clean"*, *"Chef Sanjyot Keer Kitchen Test"*).
  - Add duration/cycle chips (`20s · 700ml Jar`), remove jarring hover-iframe swap in favour of clean click-to-play modal with **keyboard Escape + Prev/Next navigation**, and add a subtle note: *"22,000 RPM motor — typical cycles finish in 15–45 seconds with vibration-damped suction feet."*
- **F. Proposed Wireframe:**
```
Less talk. More blending.                          [<] [>]
Real kitchen tests — 15 to 45 second blend cycles.
+-------------+ +-------------+ +-------------+ +-------------+
| [9:16 Thumb]| | [9:16 Thumb]| | [9:16 Thumb]| | [9:16 Thumb]|
| [20s]  [▶]  | | [45s]  [▶]  | | [15s]  [▶]  | | [30s]  [▶]  |
| Chutney     | | Idli Batter | | Frozen Ice  | | 15s Self-   |
| Texture Test| | (Soaked Dal)| | Smoothie    | | Clean Demo  |
+-------------+ +-------------+ +-------------+ +-------------+
```
- **G. Proposed High-Fidelity Concept:** `#FFFFFF` canvas, `9:16` `rounded-[12px]` cards with crisp local thumbnails, frosted `#141414/80` duration pill, centered `44×44px` play trigger, and accessible dark modal with caption/sound toggle & prev/next controls.
- **H. Design Rationale:** Buyers trust real texture transitions and honest cycle speed more than 3D renders; restoring V1's modal keyboard/next controls fixes accessibility regressions.
- **I. UX Principles:** Baymard Product Video Guidelines, WCAG 2.1.1 (Keyboard Modal Escape), Realism & Credibility.
- **J. Customer Benefit:** Evaluates real blending speed, finished texture, and expected sound before purchasing.
- **K. Business Benefit:** Resolves "will it actually blend/grind smoothly?" skepticism without exaggerated claims.
- **L. Validation Method:** Observe if test users open at least one demo video and report increased confidence in performance.

---

## Design Decision 09: Motor and Technology

- **A. Existing Design:** Separate full-width banners (`1200W Beast Motor`, `Digital Control Panel`, `Engineered for durability` exploded render, `Cooling Vents`, `Coupler`).
- **B. Current Redesign:** Spread across `CinematicProductFilm` (`Digital Interface` dark scene) + `ProductPerformanceStory` (3 pinned slides: `1200W Beast Motor`, `Built to Last`, `6 Blades Laser Precision`) + `ProductExplodedView` (`Inside the BlendLab.` video).
- **C. Identified Issue:**
  - *Observed:* (1) Excessive repetition—1200W, 22,000 RPM, pure copper, and 6-leaf blades are repeated across 3 stacked sections (`2,452px` + pinned runway); (2) Pinned sections (`top top`) collide under the `64px` `V2StickyNav` header (`redesign-desktop-scroll-3.png`); (3) Digital controls (`ON/OFF`, `PULSE BLEND`, `SMART BLEND 45s`, `POWER BLEND 60s`) sit on a black canvas with large empty dark margin above the image (`redesign-desktop-scroll-3.png`), and `What's Inside` scene is hidden unless user scrolls deep or clicks the small pill toggle; (4) Specs state `1200W Peak` without explaining thermal protection or why copper winding matters to a home cook.
- **D. Research Evidence:** `EV-06` (base stability & copper durability), `EV-08` (digital presets praised by YouTube reviewers), Ninja `Auto-iQ` clarity (`Section 08`), `redesign-desktop-scroll-3.png`.
- **E. Proposed Changes:**
  - Merge `CinematicProductFilm` + `ProductPerformanceStory` + `ProductExplodedView` clutter into **two tight, non-overlapping sections**:
    1. **Smart Digital Controls & Motor Architecture** (clean tab switch `Digital Modes` | `Internal Engineering` with `scroll-mt-20` and zero sticky-header overlap, explaining *what 45s Smart Blend vs 60s Power Blend vs Pulse actually do* in plain culinary language).
    2. **Exploded Engineering Video + Categorised Specs** (`ProductExplodedView` streamlined).
  - Translate numbers into customer meaning: *100% Pure Copper Winding → runs cooler under heavy loads than aluminium motors; Thermal Overload Cutoff → protects motor automatically.*
- **F. Proposed Wireframe:**
```
+-----------------------------------------------------------------------+
| Engineering That Works Quietly Harder     [Digital Modes] [Inside]    |
|-----------------------------------------------------------------------|
|  [Control Panel / Exploded Photo]    |  1. ON/OFF — Manual up to 60s  |
|  with clean non-overlapping callout  |  2. SMART BLEND (45s) — Auto   |
|  dots (no giant empty black space)   |     cycle for smoothies/dips   |
|                                      |  3. POWER BLEND (60s) — Heavy  |
|                                      |     torque for batters & ice   |
|                                      |  4. PULSE — Short bursts for   |
|                                      |     coarse chutney & ice crush |
+-----------------------------------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#141414` Carbon panel (`py-14`, zero awkward `900px` empty vertical space), `#FF003C` active tab & pointer lines, `#FFFFFF` Clash Display subheads, `#D4D4D8` General Sans `15px` descriptions.
- **H. Design Rationale:** Consolidating redundant pinned scroll chapters eliminates scroll fatigue, stops `V2StickyNav` occlusion, and makes all preset modes scannable in one viewport.
- **I. UX Principles:** NN/g Heuristic #8 (*Minimalist Design*), #7 (*Flexibility & Efficiency*), Ninja preset transparency pattern.
- **J. Customer Benefit:** Understands all 4 digital controls and motor durability benefits in seconds without scroll-jacking.
- **K. Business Benefit:** Reduces page bounce caused by scroll fatigue while strengthening engineering authority.
- **L. Validation Method:** Usability check: *"Explain the difference between Smart Blend and Power Blend using this page."*

---

## Design Decision 10: Jar and Blade Guide

- **A. Existing Design:** No dedicated guide; capacity (`1000ML`, `700ML`, `2 Blade Lids`, `Sipper Lid`, `Storage Lid`) appears only as a plain text list inside collapsed `Details` or scattered across `CinematicProductFilm` Scene 2 (`What's Inside`).
- **B. Current Redesign:** Only `CinematicProductFilm` Scene 2 (hidden behind scroll/tab toggle) and FAQ #2 mention jars briefly. Furthermore, `V1` `ProductTabsSection.tsx` says `500ml grinding jar` while `product.ts`, `V2ProductHero.tsx`, and `V2FaqSection.tsx` say `700ml` — a specs discrepancy in the codebase!
- **C. Identified Issue:**
  - *Observed:* Shoppers cannot easily tell (1) what goes in the `1000ml Tall Jar` vs `700ml Short Jar`, (2) what the usable **MAX fill capacity** is vs total rim volume, (3) whether the two included blade bases are identical `6-leaf` assemblies (one per jar) or wet vs dry blades (as Kuvings/Wonderchef use!), and (4) how `Sipper Lid` and `Storage Lid` fit.
- **D. Research Evidence:** `EV-02` (overfilling past MAX line causes leakage), `EV-05` (dry-grinding clarity), `EV-11` (scale clarity), Kuvings & NutriBullet competitor patterns (`Section 08`).
- **E. Proposed Changes:**
  - Reconcile exact verified jar specs from `product.ts` & `V2ProductHero.tsx` (`1000ml Tall Jar` + `700ml Short Jar` + `2× 6-Leaf Stainless Steel Blade Lids`) and remove legacy `500ml` typo from V1/docs.
  - Create a dedicated 2-card + lid-callout **Jar & Blade Guide** visual section showing:
    - **1000ml Tall Jar (Eastman Tritan™):** Best for smoothies, shakes, cold coffee, protein blends, soaked idli/dosa batter. Pairs with **6-Leaf Blade Lid + Flip-Top Sipper Lid**. Reminder: *Respect MAX line (~750–800ml liquid fill).*
    - **700ml Short Jar (Eastman Tritan™):** Best for fresh coconut/coriander chutneys, wet spice pastes, dips, hummus, date paste. Pairs with **6-Leaf Blade Lid + Airtight Storage Lid**. Caution: *Avoid dry spice grinding to prevent cosmetic heat fogging.*
- **F. Proposed Wireframe:**
```
                    Know Your Jars & Blades
+-----------------------------------+  +-----------------------------------+
| [1000ml Tall Jar + Sipper Photo]  |  | [700ml Short Jar + Storage Photo] |
| 1000ml Tall Blending Jar          |  | 700ml Precision Grinding Jar      |
| Ideal for: Smoothies, shakes,     |  | Ideal for: Chutneys, wet pastes,  |
| soaked idli/dosa batter.          |  | dips, hummus, soaked dates.       |
| Includes: 6-Leaf Blade + Sip Lid  |  | Includes: 6-Leaf Blade + Store Lid|
| Tip: Fill only up to MAX line.    |  | Tip: Add splash of liquid; avoid  |
|                                   |  |      dry-only spice grinding.     |
+-----------------------------------+  +-----------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#FFFFFF` container with two `#F8F6F2` flat `1px solid #E5E5E5` cards (`rounded-[12px]`), transparent studio jar photography with clean dimension badges (`1000ml` / `700ml`), and `#FF003C` bullet tags for supported foods.
- **H. Design Rationale:** Directly resolves Indian buyer confusion between bullet-blender jars and traditional mixie wet/dry jars while preventing overfill leaks and dry-grind fogging.
- **I. UX Principles:** Recognition Rather Than Recall, Error Prevention (MAX line & wet-vs-dry clarity).
- **J. Customer Benefit:** Confident daily jar selection and fewer post-purchase spills or jar clouding surprises.
- **K. Business Benefit:** Reduces "jars leaked / jars clouded" returns and support inquiries.
- **L. Validation Method:** Usability task: *"Which jar would you use for coconut chutney vs a morning smoothie, and why?"*

---

## Design Decision 11: How to Use

- **A. Existing Design:** Zero step-by-step usage guide; only a text paragraph in collapsed `Details` (*"Do not fill containers past the maximum fill lines... Blending Time: Use a maximum of 60 seconds per cycle"*).
- **B. Current Redesign:** Zero dedicated How-to-Use section; same collapsed paragraph in `V2ProductHero` `Details` plus scattered FAQ lines.
- **C. Identified Issue:**
  - *Observed:* First-time bullet-blender buyers transitioning from traditional handle-and-latch Indian mixies don't visually see the **invert → twist-lock safety interlock → press 45s/60s mode** sequence or the **60-second max cycle rule**.
- **D. Research Evidence:** `EV-02` (improper locking / hot liquids / overfilling cause leakage), `EV-10` (official 60-second max cycle & MAX line instructions).
- **E. Proposed Changes:**
  - Add a clean 3-step horizontal **How to Use** visual strip grounded strictly in verified BlendLabPro 2.0 mechanics:
    - **Step 01 — Fill & Seal:** Add ingredients up to the `MAX` line (add water/liquid for pastes), twist the 6-leaf blade lid tightly so the silicone gasket sits flat.
    - **Step 02 — Twist & Lock:** Invert onto the 1200W base and twist until the **Safety Lock** engages (`LED panel lights up`).
    - **Step 03 — Blend (Max 60s):** Choose `Smart Blend (45s)`, `Power Blend (60s)`, or `Pulse`. Let motor rest briefly between heavy batches.
- **F. Proposed Wireframe:**
```
                 Simple Setup in 3 Steps
+--------------------+  +--------------------+  +--------------------+
| 01  FILL & SEAL    |  | 02  TWIST & LOCK   |  | 03  SELECT & BLEND |
| Add ingredients up |  | Seat jar & twist   |  | Tap 45s Smart, 60s |
| to MAX line; seat  |  | to engage Safety   |  | Power, or Pulse.   |
| blade gasket flat. |  | Lock interlock.    |  | Max 60s per cycle. |
+--------------------+  +--------------------+  +--------------------+
```
- **G. Proposed High-Fidelity Concept:** `#F8F6F2` Warm Ivory section, 3 equal-width flat architectural columns with `1px solid #E5E5E5` vertical dividers, `01/02/03` numeric indices in `#FF003C`, and crisp icon/photo cues.
- **H. Design Rationale:** Visual 3-step instructions set safe operating habits pre-purchase and prevent leakage/overheating user errors.
- **I. UX Principles:** NN/g Heuristic #5 (*Error Prevention*) & #10 (*Help and Documentation*).
- **J. Customer Benefit:** Immediate confidence that operating digital presets and twist-lock jars is effortless.
- **K. Business Benefit:** Cuts avoidable user-error support tickets (e.g., *"Machine won't turn on"* because safety lock wasn't engaged, or gasket seepage).
- **L. Validation Method:** Task prompt: *"How do you know the jar is locked safely, and how long can one cycle run?"*

---

## Design Decision 12: Cleaning and Maintenance

- **A. Existing Design:** Cleaning appears only inside collapsed FAQ #8 (*dishwasher safe?*), with zero guidance on blade-seal/gasket care or motor base wiping.
- **B. Current Redesign:** Same single FAQ #8 (`V2FaqSection.tsx` L55–59), mentioning 15-second self-clean pulse and silicone gasket protection—easy to miss if a shopper doesn't expand Question 8.
- **C. Identified Issue:**
  - *Observed:* No visible cleaning section; buyers worried about sticky batter/chutney residue under seals must hunt inside FAQs.
  - *Hypothesis:* Because `EV-01` & `EV-07` show gasket cleaning and fixed-blade scrubbing are top daily concerns for Indian cooks, surfacing easy cleaning visibly turns a perceived hassle into a competitive advantage over Philips/Preethi fixed-blade jars.
- **D. Research Evidence:** `EV-01` (food trapping under Wonderchef rubber gaskets), `EV-07` (scrubbing under fixed mixie blades), `EV-09` (Cüraa owner Geeta Sapra praising *"much easier to clean after daily cooking"*).
- **E. Proposed Changes:**
  - Add a compact **Cleaning & Care** companion strip right beneath *How to Use*:
    1. **15-Second Self-Clean Pulse:** Half-fill jar with warm water + 1 drop dish soap, twist onto base, and pulse for 10–15 seconds.
    2. **Detachable Blade & Gasket Care:** Rinse under running tap; remove silicone gasket gently if blending thick pastes, dry completely before re-seating to prevent odour or leaks.
    3. **Dishwasher & Care Rules:** Tritan™ jars, sip lid, and storage lid are top-rack dishwasher safe; hand-wash blade bases to preserve the bearing & silicone seal; wipe the 1200W motor base with a damp cloth only (never submerge; spillage hole drains minor counter splashes).
- **F. Proposed Wireframe:**
```
+--------------------------------------------------------------------------+
| Easy Daily Cleaning — Zero Fixed-Blade Scrubbing                         |
| [1. 15s Warm-Water Pulse]  [2. Rinse & Dry Gasket]  [3. Top-Rack Safe]   |
|  Water + drop of soap       Detachable blade base;   Jars & lids top-rack|
|  on Pulse clears residue    dry silicone ring flat   safe; wipe base with|
|  in 15 seconds.             before re-assembling.    damp cloth only.    |
+--------------------------------------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#FFFFFF` band with 3 crisp flat bordered cards (`1px solid #E5E5E5`, `#F8F6F2` header chips), `#141414` Clash Display headings, `#52525B` `14px` General Sans copy.
- **H. Design Rationale:** Directly contrasts Cüraa's detachable blades against tedious fixed-blade mixie scrubbing while educating buyers on gasket hygiene so seals stay leak-free.
- **I. UX Principles:** NN/g Heuristic #5 (*Error Prevention*) & #10 (*Help & Documentation*).
- **J. Customer Benefit:** Understands exact daily maintenance time (`<30 seconds`) and how to prevent gasket wear or odour.
- **K. Business Benefit:** Strengthens differentiation vs traditional Indian mixer grinders and lowers gasket-leak/bearing-rust claims.
- **L. Validation Method:** Qualitative interview question: *"After reading this section, how confident do you feel about cleaning this blender after making chutney or batter?"*

---

## Design Decision 13: Chef Expertise

- **A. Existing Design:** Chef Sanjyot Keer appears in 2 hero thumbnails holding the blender, one story slide (`slider4-2`), and a small portrait + biography inside the dark grey **Footer** (`original-full-text.txt` L201–204).
- **B. Current Redesign:** Elevated into a full `1,095px` dedicated `ChefStory.tsx` section (`"from a chef's kitchen, To yours."`) with a `700px` transparent cutout, pull quote, biography, `"3 Lakh+"` & `"100%"` metrics, and giant `"MADE WITH PURPOSE."` background watermark ([`redesign-desktop-scroll-6.png`](file:///e:/curaahome/docs/research-screenshots/redesign-desktop-scroll-6.png)).
- **C. Identified Issue:**
  - *Observed:* (1) `ChefStory` is purely decorative endorsement (`3 Lakh+`, `100% Chef-first engineering`) without showing *what culinary problem* Chef Keer solved or linking to practical recipes/techniques; (2) Household claim conflicts across the same page (`3 Lakh+` in `ChefStory` vs `400K+ Homes` in `V2TrustBanner` vs `Trusted by Lakhs` in Original); (3) Hero image (`herobanner02`) already shows Chef Keer, creating redundancy; (4) `MADE WITH PURPOSE.` watermark violates minimalist restraint.
- **D. Research Evidence:** `EV-08` (YFL/Chef Sanjyot trust driver on YouTube), `EV-09` (Cüraa buyers referencing YFL recipes & Chef Keer), `ChefStory.tsx` vs `V2TrustBanner.tsx` audit.
- **E. Proposed Changes:**
  - **Keep:** Clean `#F8F6F2` editorial spread and verified Chef Sanjyot Keer cutout (`sanjayimage.png`) + verified quote from `product.ts` / `ChefStory.tsx`.
  - **Improve:** Remove giant faint `"MADE WITH PURPOSE."` watermark; reconcile household metric to one verified consistent figure; replace `"100% Chef-first engineering"` generic stat with a practical **Chef's Kitchen Note** (e.g., *"Why we added the 45s Smart Blend timer & 700ml wet-chutney jar"* + direct link to Chef Sanjyot Keer's BlendLabPro 2.0 video demo / recipe book included in the box).
- **F. Proposed Wireframe:**
```
+-----------------------------------------------------------------------+
| from a chef's kitchen, To yours.                                      |
| +--------------------+  "We set out to build a commercial-grade..."   |
| |                    |  Sanjyot Keer · Co-founder, Cüraa              |
| | [Chef Keer Photo]  |  [Brief verified culinary bio]                 |
| |                    |  Chef's Practical Notes:                       |
| |                    |  * Preset 45s timing tuned for smooth batters  |
| |                    |  * Detachable blade base for fast kitchen reset|
| +--------------------+  [Watch Chef Demo Reel]                        |
+-----------------------------------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#F8F6F2` canvas, Instrument Serif italic eyebrow (`#71717A`), Clash Display `To yours.` (`#141414`), `#FF003C` `2px` left quote border, zero decorative background watermarks.
- **H. Design Rationale:** Turns celebrity endorsement into actionable culinary authority while preserving the visual elegance already appreciated in V2.
- **I. UX Principles:** Authority Principle (grounded in genuine culinary expertise), Minimalist Restraint, Consistency.
- **J. Customer Benefit:** Sees practical chef reasoning behind preset timings and jar sizing rather than generic marketing praise.
- **K. Business Benefit:** Builds authentic differentiation over generic Amazon blenders without looking like paid fluff.
- **L. Validation Method:** Usability probe: *"Does Chef Sanjyot Keer's section help you trust the appliance's performance? Why or why not?"*

---

## Design Decision 14: Product Comparison (Verified Cüraa Models)

- **A. Existing Design:** No comparison table anywhere on the PDP (one hero thumbnail `herobanner05` has a generic dark checklist graphic comparing Cüraa vs unnamed competitors with green ticks and red crosses, unreadable at thumbnail size).
- **B. Current Redesign:** No comparison section at all; `herobanner05` remains buried inside the hero gallery rail.
- **C. Identified Issue:**
  - *Observed:* Shoppers browsing Cüraa don't know whether to pick **BlendLabPro 2.0 (₹5,699)**, **BlendLab (400W, ~₹3,399–₹4,499)**, or **ChopLab Pro (300W chopper, ₹2,399)** — especially since some YouTube reviews (`EV-08`) praise BlendLab's stainless steel jar for dry spices while BlendLabPro 2.0 focuses on 1200W Tritan extraction!
  - *Hypothesis:* Without an honest model comparison, buyers seeking dry-spice steel jars or budget models either hesitate or buy BlendLabPro 2.0 with the wrong expectations.
- **D. Research Evidence:** `EV-05`, `EV-08` (Cüraa BlendLab steel jar vs BlendLabPro 2.0 1200W Tritan), `src/data/navigation.ts`, Ninja tier comparison pattern (`Section 08`).
- **E. Proposed Changes:**
  - Add a factual **Compare Cüraa Prep Appliances** table using *strictly verified Cüraa catalog specs* (`product.ts`, `navigation.ts`, verified `curaahome.com` product data):
    - **BlendLabPro 2.0 (`₹5,699`)** — Best for high-power smoothies, ice, soaked batters & wet chutneys (`1200W Copper`, `22,000 RPM`, `1000ml + 700ml Tritan Jars`, `LED Digital Timer + 3 Modes`, `Avoid dry spice grinding`).
    - **BlendLab (`₹3,399–₹4,499`)** — Best for compact everyday blending & dry masala grinding (`400W Copper`, `Includes Stainless Steel dry jar + blending jars`, `Push-twist operation`). *(Note: Verify current exact live price on `curaahome.com/products/blendlab` before launch — `navigation.ts` lists ₹4,499 while `curaahome.com` search showed ₹3,399–₹3,499.)*
    - **ChopLab Pro (`₹2,399–₹2,699`)** — Best for fast vegetable chopping & mincing (`300W Copper`, `900ml bowl`, `Quad-plane chopping blade`).
- **F. Proposed Wireframe:**
```
                    Find Your Right Cüraa Tool
+--------------------+--------------------+--------------------+--------------------+
| Specification      | BlendLabPro 2.0    | BlendLab (Compact) | ChopLab Pro        |
|                    | [Current · ₹5,699] | [View ->]          | [View ->]          |
+--------------------+--------------------+--------------------+--------------------+
| Best For           | Heavy wet blends,  | Light smoothies &  | Vegetable chopping |
|                    | smoothies & batter | dry spice grinding | & mincing          |
| Motor Power        | 1200W Pure Copper  | 400W Copper        | 300W Copper        |
| Jars / Bowl        | 1000ml+700ml Tritan| 3 Jars (incl Steel)| 900ml Bowl         |
| Controls           | LED Timer + 3 Modes| Twist-to-Run       | Dual-Speed Pulse   |
| Dry Spice Grinding | Not recommended    | Supported (Steel)  | N/A (Chopper)      |
+--------------------+--------------------+--------------------+--------------------+
```
- **G. Proposed High-Fidelity Concept:** `#FFFFFF` section, `max-w-[1100px]`, active column (`BlendLabPro 2.0`) highlighted with `2px solid #FF003C` top rule and `#F8F6F2` soft column tint, clean horizontal scroll wrapper on `390px` mobile.
- **H. Design Rationale:** Helping shoppers pick the right Cüraa tool builds immense honesty and keeps buyers inside Cüraa's ecosystem rather than bouncing to Wonderchef or Philips.
- **I. UX Principles:** Hick's Law (structured attribute comparison), NN/g Comparison Table Best Practices, Honest Design.
- **J. Customer Benefit:** Confident self-selection between 1200W wet/extracting power and 400W dry-spice steel versatility.
- **K. Business Benefit:** Reduces returns due to wrong product selection and cross-sells `BlendLab` / `ChopLab Pro` cleanly.
- **L. Validation Method:** Usability test task: *"If your main goal is grinding whole dry turmeric daily, which Cüraa product should you pick?"*

---

## Design Decision 15: What's in the Box

- **A. Existing Design:** Text-only list (`"1 Number 1200 W Power Base, 1 Number Tall Jar 1000ML..."`) hidden inside the collapsed Hero `Details` accordion (`original-full-text.txt`), plus a small photo thumbnail (`herobanner07`) in the hero gallery.
- **B. Current Redesign:** Still hidden inside `V2ProductHero.tsx` `Details` accordion (`L39–48`, `L544–557`). `V2SpecsSection.tsx` (which had an unboxing checklist) is unused in `V2Page.tsx`.
- **C. Identified Issue:**
  - *Observed:* Online shoppers scrolling past the hero never see a clear visual inventory of the 8 included pieces, and `product.ts` lists `"2 Sip & Seal On-The-Go Lids + Storage Seal Ring Flat Lid + Chef Recipe Book"` while `V2ProductHero.tsx` lists `"2 Blade Lids, 1 Storage Lid, 1 Sipper Lid, 1 Spatula, 1 Manual cum warranty Card"` (a data inconsistency that must be reconciled to match the verified live product box!).
- **D. Research Evidence:** `EV-04` (clear accessory awareness), `EV-11`, NutriBullet 12-piece box breakdown (`Section 08`), `V2ProductHero.tsx` vs `product.ts` diff.
- **E. Proposed Changes:**
  - Reconcile exact box items against physical package (`V2ProductHero` matches live `curaahome.com` `Details` copy: `1× 1200W Power Base`, `1× 1000ml Tall Jar`, `1× 700ml Short Jar`, `2× 6-Leaf Blade Lids`, `1× Sipper Lid`, `1× Storage Lid`, `1× Spatula`, `1× Manual & Warranty Card`).
  - Place a dedicated **What's in the Box** visual section pairing the verified layflat component photo (`/Images/red-black-blender-components.png`) with an 8-item numbered grid showing quantities and a 1-line purpose for each piece.
- **F. Proposed Wireframe:**
```
                  What's Inside Every Box
+---------------------------+  +----------------------------------+
|                           |  | 01  1200W Power Base (x1)        |
|  [Clean Component Set     |  | 02  1000ml Tall Tritan Jar (x1)  |
|   Layflat Studio Photo]   |  | 03  700ml Short Tritan Jar (x1)  |
|                           |  | 04  6-Leaf Blade Lids (x2)       |
|                           |  | 05  Sipper Lid (x1)              |
|                           |  | 06  Storage Seal Lid (x1)        |
|                           |  | 07  Silicone Spatula (x1)        |
|                           |  | 08  Manual & Warranty Card (x1)  |
+---------------------------+  +----------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#F8F6F2` background, 12-column split (6-col clean photo on `#FFFFFF` frame + 6-col clean numbered list with `1px solid #E5E5E5` dividers and `#FF003C` numbers).
- **H. Design Rationale:** Surfacing the full 8-item kit visually reinforces ₹5,699 value and eliminates "do I need to buy lids separately?" anxiety.
- **I. UX Principles:** Recognition Rather Than Recall, Value Transparency.
- **J. Customer Benefit:** Immediate certainty about every jar, blade, lid, and accessory arriving in the parcel.
- **K. Business Benefit:** Boosts perceived completeness/value and cuts "missing/extra lid" pre-sale inquiries.
- **L. Validation Method:** Quick comprehension check: *"How many blade bases and jars come in the box?"*

---

## Design Decision 16: Technical Specifications

- **A. Existing Design:** Specs split between an infographic image (`2.8 kg`, `ABS Body`, `15.5 cm × 38.0 cm` in `original-desktop-scroll-3.png`) and the collapsed Hero `Details` drawer.
- **B. Current Redesign:** `ProductExplodedView.tsx` shows only **6 specs** (`Motor power`, `Motor speed`, `Motor winding`, `Blade assembly`, `Jar capacity`, `Smart controls`), omitting dimensions, weight, voltage, body material, safety interlocks, and warranty—while `V2SpecsSection.tsx` sits unused in the codebase and links point to `#specs` which doesn't exist! Also weight differs between `product.ts` (`3.85 kg`) and `V2ProductHero` (`2.80 Kgs`, matching live `curaahome.com` graphic `2.8 kg`!).
- **C. Identified Issue:**
  - *Observed:* Missing dimensions/weight/voltage/safety specs in main page; broken `#specs` anchor; conflicting weight (`2.8 kg` on live site vs `3.85 kg` in `product.ts`, and `38.0 cm` vs `385 mm`).
- **D. Research Evidence:** `EV-13` (Baymard: 64% of spec sheet UX is poor; single-column or cleanly grouped scannable tables with standardised units perform best), `original-desktop-scroll-3.png` vs `product.ts` diff.
- **E. Proposed Changes:**
  - Standardise verified numbers with live `curaahome.com` (`2.8 kg` net weight, `15.5 × 15.5 × 38.0 cm`, `1000ml + 700ml Tritan™`, `1200W Peak`, `22,000 RPM`, `220–240V AC 50Hz`) and tag `#specs` ID properly so sticky nav & footer links work.
  - Organise specs into **3 clear categories** (using progressive disclosure / expandable mobile accordions so it stays compact):
    1. **Performance & Controls** (Power, Speed, Motor Winding, Digital Presets, Cycle Limit, Voltage)
    2. **Build, Jars & Blades** (Blade Alloy, Coupler, Tall & Short Jar Capacities, Jar & Body Material)
    3. **Safety, Dimensions & Warranty** (Interlock Lock, Thermal Protection, Dimensions, Weight, Standard Warranty)
  - Add a `"Download Official User Manual (PDF)"` link beside the spec header (matching Philips benchmark).
- **F. Proposed Wireframe:**
```
Technical Specifications                    [Download User Manual PDF ->]
+-----------------------------------------------------------------------+
| [Exploded Video / Diagram] |  PERFORMANCE & CONTROLS                    |
|                            |  Motor Power          1200W Peak         |
|                            |  Speed                22,000 RPM         |
|                            |  Motor Winding        100% Pure Copper   |
|                            |  Controls             LED · 3 Modes+Pulse|
|                            |  Max Continuous Cycle 60 Seconds         |
|                            |  BUILD, JARS & SAFETY (Expand / All)     |
|                            |  Blades / Coupler     6-Leaf SUS304/Metal|
|                            |  Jars                 1000ml+700ml Tritan|
|                            |  Dimensions / Weight  15.5x15.5x38cm/2.8kg|
+-----------------------------------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#E4E0D1` or `#FFFFFF` clean section (`scroll-mt-20`), `#71717A` `14–15px` General Sans labels, `#141414` `15px` Semibold right-aligned values, crisp `1px solid #D4D0C2` / `#E5E5E5` dividers.
- **H. Design Rationale:** Grouping specs logically with verified physical dimensions lets detail-oriented buyers validate cabinet clearance and electrical compatibility effortlessly.
- **I. UX Principles:** Baymard Spec Sheet Scannability, Chunking (Miller's Law), Consistency.
- **J. Customer Benefit:** Verifies cabinet height (`38 cm`), weight (`2.8 kg`), and safety features in one trustworthy place.
- **K. Business Benefit:** Reduces technical pre-sales support inquiries and ensures zero spec contradictions.
- **L. Validation Method:** Task test: *"Check whether this fits under a 40cm kitchen shelf and what the motor winding material is."*

---

## Design Decision 17: Customer Reviews

- **A. Existing Design:** `"TRUSTED BY LAKHS"` + `"5,000+ Reviews from Cüraa Owners"` heading above a `4.9 / 5` summary box with clickable `5★ (104)`, `4★ (2)`, `3★ (0)`, `2★ (0)`, `1★ (0)` distribution bars, filter pills, and 3-column paginated cards (`original-desktop-scroll-6.png`, `scroll-7.png`).
- **B. Current Redesign:** `V2ReviewsSection.tsx` (`"from real Kitchens."`) showing `4.9 / 5.0 · 106 VERIFIED REVIEWS` + `Add Review` button, followed by **2 horizontal GSAP scroll-scrubbed marquee rows** of 12 review cards (`redesign-desktop-scroll-5.png`).
- **C. Identified Issue:**
  - *Observed:* (1) Horizontal marquee cards move whenever the user scrolls vertically (`x: -280`), making reading frustrating and clipping cards at left/right viewport edges; (2) Removed the clickable `5★–1★` distribution filter bars and `With Photos` filter from the original site; (3) No unified customer photo gallery traversal (clicking a thumbnail only opens that single image without next/prev); (4) Rating inconsistency (`5.0` in Hero vs `4.9 / 5.0` in Reviews; `5,000+` vs `106` on original); (5) Review data discrepancy: local code replaced original customer `Mamta Bhupatkar`'s `"Still haven't started using it"` text with `"Solid packaging and premium finish"` and added two 4★ entries (`Amit Verma`, `Sharib Ansari`)—any production site must display **strictly genuine, unmodified Cüraa buyer reviews** from the live store feed!
- **D. Research Evidence:** `EV-09` (verified original reviews), `EV-13` (Baymard: 65% fail distribution design; users need clickable star bars + seamless customer-photo gallery traversal), `redesign-desktop-scroll-5.png`.
- **E. Proposed Changes:**
  - **Remove** the GSAP scroll-scrubbed horizontal marquee (`row1Ref`/`row2Ref` animation).
  - **Restore & Upgrade** an accessible **12-Column Editorial Reviews Layout**:
    - Left 4 cols: Verified score (`4.9 / 5.0`, matching Hero!), exact `106 Verified Reviews` count (remove inflated `5,000+` mismatch), **clickable `5★`–`1★` distribution bars**, and **Customer Photos Strip** (clicking any photo opens a lightbox with Prev/Next arrows across all buyer photos).
    - Right 8 cols: Filter chips (`All (106)`, `With Photos`, topic tags like `Smoothies`, `Chutneys/Batter`, `Cleaning`, `Build`) + static vertical cards showing genuine, unaltered reviews with `Verified Buyer` text indicator and Load More / Pagination.
- **F. Proposed Wireframe:**
```
from real Kitchens.                           [Write a Review]
+-----------------------+  +---------------------------------------------+
|  4.9 / 5.0            |  | Filters: [All] [With Photos] [5★] [4★]      |
|  ★★★★★                |  |---------------------------------------------|
|  106 Verified Reviews |  | ★★★★★  "Silky smooth texture in seconds..." |
|  5★ [=========] 104   |  | Pravin Jogale · Verified Buyer · [Photo][+] |
|  4★ [=        ]   2   |  |---------------------------------------------|
|  3★ [         ]   0   |  | ★★★★★  "More convenient & easier to clean"  |
|  Customer Photos:     |  | Geeta Sapra · Verified Buyer                |
|  [img][img][img][+all]|  |              [ Load More Reviews ]          |
+-----------------------+  +---------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#F8F6F2` background, `#FFFFFF` flat `1px solid #E5E5E5` cards (`rounded-[10px]`), `#FF003C` stars & active filter underline, `#141414` solid `Write a Review` button, accessible lightbox with `Prev / Next / Esc`.
- **H. Design Rationale:** Directly applies Baymard's empirical review-filtering and photo-traversal findings while preserving genuine, unmodified customer voices.
- **I. UX Principles:** Baymard Review Distribution & Photo Traversal, NN/g Heuristic #3 (*User Control & Freedom*), Authenticity.
- **J. Customer Benefit:** Reads real reviews comfortably, filters by photos or critical ratings, and inspects real unboxing photos in one gallery.
- **K. Business Benefit:** Restores social-proof credibility and prevents skepticism over moving/unfilterable testimonials.
- **L. Validation Method:** Usability test task: *"Find reviews with customer photos or 4-star ratings and check what people say about cleaning."*

---

## Design Decision 18: Warranty and Customer Support

- **A. Existing Design:** Mentioned across Hero (`2 Year Warranty` sticker, `Add Extended Warranty`, `2 Years Warranty - Read policy`, `Pan India After Sales Support`), `lastSlider.webp`, Trust Banner (`V2TrustBanner`), and Footer contacts.
- **B. Current Redesign:** `V2TrustBanner` displays 4 clean pillars (`100% Authentic`, `Trusted by 400K+ Homes`, `Delivered with Care`, `Easy Returns`), while `V2Header` has `Warranty v` dropdown, `V2ProductHero` has `1-Yr (+₹549)` / `2-Yr (+₹899)` extended warranty toggle, and `V2FaqSection` has WhatsApp + Email contact icons.
- **C. Identified Issue:**
  - *Observed:* (1) Standard included warranty duration conflicts between `product.ts` (`1-Year`) and live website (`2 Years Warranty`); (2) Unclear what the **Standard Warranty** covers (motor/electronics) vs **Wear Items** (jars, lids, silicone gaskets, blades — `EV-04` insight!) vs **Extended Warranty**; (3) `"Read policy"` links in Hero and `"Warranty Registration"` in Footer jump to `#specs` instead of real warranty info/registration; (4) Support hours differ (`Mon–Sun 10AM–6PM` in Original Footer vs `Mon–Sat 9:30AM–6:30PM` in V2 Footer vs `Mon–Sat 9AM–7PM` in V1 FAQ!).
- **D. Research Evidence:** `EV-04` (NutriBullet warranty exclusions prevent surprises), `EV-06` (Kuvings doorstep service appeal), `original-full-text.txt` vs `V2MarqueeFooter.tsx` audit.
- **E. Proposed Changes:**
  - Reconcile single verified standard warranty duration (`2-Year Standard Warranty` matching live `curaahome.com`), support hours (`Mon–Sun, 10:00 AM – 6:00 PM IST` per live site), and contact channels (`support@curaahome.com`, `+91 86554 78726`).
  - Add a clear **Warranty & Service Coverage** block (and Hero policy modal) showing:
    - **What's Covered (Standard 2 Years):** Motor, electrical circuitry, LED control panel, manufacturing defects + Pan-India doorstep/pickup service.
    - **What's Not Covered (Normal Wear):** Accidental jar cracks, silicone gaskets, blade dulling (replacement parts available via `Spare Parts` menu).
    - **How to Claim / Register:** Direct link to `/pages/warranty-registration` + WhatsApp concierge.
- **F. Proposed Wireframe:**
```
+-----------------------------------------------------------------------+
| Ownership & Support — Built for Long-Term Peace of Mind               |
| [100% Authentic] [3 Lakh+ Homes] [Safe Delivery] [7-Day Returnable]   |
|-----------------------------------------------------------------------|
| Standard 2-Yr Warranty (Included Free) | Service & Spares             |
| • Covers: 1200W motor & electronics    | • Pan-India doorstep support |
| • Excludes: Physical drops, gaskets &  | • Replacement jars & gaskets |
|   normal blade wear                    |   available in Spare Parts   |
| [Register Warranty ->]   [WhatsApp Support]   [Email Care Team]       |
+-----------------------------------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#F8F6F2` section continuing seamlessly from Reviews, clean `#FFFFFF` bordered 2-column summary card (`1px solid #E5E5E5`, `rounded-[12px]`), `#FF003C` headings, and `44×44px+` support action buttons.
- **H. Design Rationale:** Transparent exclusions + visible spare parts availability eliminate post-purchase warranty disputes and prove long-term brand reliability.
- **I. UX Principles:** Trust Transparency, Error Prevention, Serviceability Clarity.
- **J. Customer Benefit:** Understands exactly what is covered free for 2 years, how claims work, and where to get spare gaskets/jars.
- **K. Business Benefit:** Reduces warranty-misunderstanding disputes and builds trust among analytical ₹5,699 buyers.
- **L. Validation Method:** Usability probe: *"How would you register your warranty or replace a worn rubber gasket after 1 year?"*

---

## Design Decision 19: FAQs

- **A. Existing Design:** 13 accordion questions (`original-desktop-scroll-7.png`, `scroll-8.png`) including dry spices, jars, noise, blending time, idli batter, continuous run time, jar material, dishwasher safety, dates, commercial use, modes, hard vegetables, and `"More details"`.
- **B. Current Redesign:** `V2FaqSection.tsx` (`"Good questions. Real answers."`) presents the same 13 questions as single-column rounded cards with `+` / `×` toggles and WhatsApp/Email footer buttons.
- **C. Identified Issue:**
  - *Observed:* (1) **FAQ #12 contradicts Hero Details & Original FAQ #1** on dry spices (`V2FaqSection` says *"Yes. Whole black pepper, roasted cumin, cinnamon barks..."*, whereas live `curaahome.com` says *"We recommend avoiding the use of BlendLab Pro 2.0 for grinding dry spices"*); (2) **FAQ #13 is titled `"More details."`** (unhelpful generic question); (3) **Missing essential research-driven FAQs:** cleaning under the silicone gasket, what to do if the jar fogs, leakage prevention/MAX fill line, replacement spare parts, and 7-day return/delivery policy; (4) `V2FaqSection` FAQ #13 states `care@curaahome.com` while Footer says `support@curaahome.com` and FAQ #13 says `2-year` while `product.ts` says `1-year`.
- **D. Research Evidence:** `EV-01`–`EV-05`, `EV-10` (dry spice contradiction), `V2FaqSection.tsx` audit (`L79–89`).
- **E. Proposed Changes:**
  - Fix FAQ #12 honestly to match official `curaahome.com` guidance (*"Designed for wet blending, smoothies, chutneys, and soaked batters; we recommend avoiding dry spice grinding as friction heat can cause cosmetic fogging on Tritan jars — if you grind dry masalas daily, check our BlendLab 400W model with a stainless steel jar"*).
  - Replace `"More details."` with clear, specific questions covering: (1) Gasket cleaning & leakage prevention, (2) Return policy & delivery timeline, (3) Ordering replacement jars/gaskets/blades, and (4) Realistic sound expectations at 22,000 RPM.
  - Unify support email to `support@curaahome.com` and brand name to **Cüraa BlendLabPro 2.0** across all items.
  - Group FAQs optionally with 3 quick filter tabs (`Cooking & Usage`, `Care & Cleaning`, `Warranty & Delivery`) or keep top 8–10 crisp items with `"Show all"` toggle.
- **F. Proposed Wireframe:**
```
                 Good questions. Real answers.
   [All]  [Cooking & Usage]  [Care & Cleaning]  [Warranty & Delivery]
+-------------------------------------------------------------------+
| [x] Can I use BlendLabPro 2.0 for grinding dry spices?            |
|     We recommend avoiding dry-only spice grinding as friction...  |
+-------------------------------------------------------------------+
| [+] How do I clean under the blade and prevent jar leakage?       |
+-------------------------------------------------------------------+
| [+] Where can I buy spare jars, blades, or rubber gaskets?        |
+-------------------------------------------------------------------+
   Still have a question?  [Chat on WhatsApp (44px+)]  [Email Support]
```
- **G. Proposed High-Fidelity Concept:** Retain `V2FaqSection`'s clean `#F8F6F2` background and `#FFFFFF` `1px solid #E5E5E5` accordion cards (`rounded-[10px]`), `max-w-[980px]`, `44×44px+` mobile tap height on every question header, and labelled WhatsApp/Email buttons (`Chat on WhatsApp` text visible beside icon).
- **H. Design Rationale:** Directly resolves the critical dry-spice contradiction, eliminates vague `"More details."` copy, and answers the exact ownership questions surfaced in secondary research.
- **I. UX Principles:** NN/g Heuristic #4 (*Consistency*) & #10 (*Help & Documentation*), Progressive Disclosure.
- **J. Customer Benefit:** Fast, truthful answers on real Indian cooking limits, cleaning, spare parts, and returns.
- **K. Business Benefit:** Reduces pre-sale drop-off and post-sale dissatisfaction/returns.
- **L. Validation Method:** Task test: *"Find out if you can grind dry spices and how to get a replacement gasket."*

---

## Design Decision 20: Sticky Mobile Add to Cart

- **A. Existing Design:** Fixed bottom dual bar on `390px` mobile showing `Buy Now` (`#FF003C`, `40px` height) and `Add to Cart` (`#FFFFFF`, `40px` height) ([`original-mobile-hero.png`](file:///e:/curaahome/docs/research-screenshots/original-mobile-hero.png)).
- **B. Current Redesign:** `V2StickyNav.tsx` renders a fixed bottom bar once `scrollY > 650px` showing `"BlendLab Pro 2.0"`, `"₹5,699"`, and a `44px`-tall `#FF003C` `"Add to Cart"` button (`L108–127`).
- **C. Identified Issue:**
  - *Observed:* (1) Sticky bar hides `selectedVariant` (`Red` vs `Grey`) and `extendedWarranty` price updates—so if a user picked Slate Grey + 2-Yr Warranty, the sticky bar still shows `₹5,699` with no colour indicator; (2) `onQuickBuy` in `V2Page.tsx` (L43–45) merely opens the cart drawer (`setCartOpen(true)`) *without actually adding the currently selected Hero variant/quantity/warranty* (`cartItems` stays stuck at initial `Crimson Red, warranty: true`!); (3) `scrollY > 650` trigger may appear while the mobile Hero CTA is still visible (`390px` Hero CTA sits below `750px`!), showing duplicate purchase buttons simultaneously.
- **D. Research Evidence:** `EV-12` (Baymard sticky purchase bar guidelines), `V2Page.tsx` L43–45 & `V2StickyNav.tsx` L15, L108–127 code audit.
- **E. Proposed Changes:**
  - Use `IntersectionObserver` on the Hero primary CTA wrapper rather than hardcoded `scrollY > 650`, so the sticky bar appears **only when Hero CTAs scroll out of view**.
  - Sync live state (`selectedVariant`, `quantity`, `finalTotalPrice`) into the sticky bar and wire its button to actually add/open the user's chosen configuration.
  - Display a tiny colour dot/label (`Crimson Red · ₹5,699`) beside the `48px`-tall `Add to Cart` button, and add safe-area bottom padding (`pb-[env(safe-area-inset-bottom)]`) so it never clips or covers footer links (`Footer` gets `pb-24` on mobile too).
- **F. Proposed Wireframe (Mobile `390px` Fixed Bottom):**
```
+------------------------------------------+
| [●] Red · BlendLabPro 2.0                |
| ₹5,699 (incl. tax)     [ Add to Cart 48p]|
+------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#FFFFFF` bar (`border-t border-[#E5E5E5]`, subtle `shadow-floating`), `48px`-tall `#FF003C` `Add to Cart` button (`rounded-[8px]`), crisp `12px` variant indicator dot (`#FF003C` or `#373A40`), `16px` bold price.
- **H. Design Rationale:** Fixes the real state bug (`onQuickBuy` ignoring Hero selections) and ensures mobile users always have a one-thumb path to cart without double-CTA overlap.
- **I. UX Principles:** Recognition Rather Than Recall (shows active colourway), Fitts's Law (`48px` thumb button), Baymard Mobile PDP Sticky Bar.
- **J. Customer Benefit:** Confidently adds the exact chosen colour and warranty from anywhere down the page on mobile.
- **K. Business Benefit:** Prevents wrong-colour orders and removes friction after users finish reading reviews or specs.
- **L. Validation Method:** Mobile prototype check: select `Grey` in Hero, scroll to FAQs, tap Sticky `Add to Cart`, verify Cart Drawer shows `Slate Grey`.

---

## Design Decision 21: Footer

- **A. Existing Design:** `#3B3B3B` footer (`831px` height) with Cüraa white logo, contact details (`support@curaahome.com`, `+91 8655478726`, `+91 7948223620`, `Mon–Sun 10AM–6PM`), Mumbai corporate address, Chef Sanjyot Keer bio, `Quick Links`, `Policies` (10 explicit policy links), `Other` (`Warranty Registration`, `User Manuals`, `Bulk Order`), oversized watermark logo, and copyright.
- **B. Current Redesign:** `V2MarqueeFooter.tsx` (`1,370px` height) with `#FF003C` marquee strip + `#0D0D0D` dark grid canvas with glowing blobs, `"SYS.ARCH // MUMBAI DESIGN LABS • EST. 2024"`, `"Good food. Better tools."`, spinning circular SVG badge, pinging arrow button, 4-column links, giant red Cüraa logo, and bottom bar.
- **C. Identified Issue:**
  - *Observed:* (1) `1,370px` footer height is unnecessarily tall; (2) `"SYS.ARCH // MUMBAI DESIGN LABS"` sounds like an engineering portfolio rather than a culinary kitchenware brand; (3) Glowing blur blobs + `animate-ping` dots + rotating circular text conflict with Cüraa's Zero-Cliché flat tactile policy; (4) Bottom bar `Privacy Policy`, `Terms of Service`, `Shipping Policy` all point to `#v2` (dead anchors), while `Return Policy`, `Warranty Policy`, `User Manuals` are missing or point to nonexistent `#specs`; (5) Footer lacks mobile `pb-24` clearance for the fixed mobile sticky CTA bar.
- **D. Research Evidence:** `V2MarqueeFooter.tsx` code audit (`L39–141`, `L213–285`), `original-full-text.txt` (`L189–232`), `AGENTS.md` Zero AI Cliché visual rules.
- **E. Proposed Changes:**
  - Keep the iconic `#FF003C` brand marquee (with pause-on-hover + reduced-motion support) and `#141414` clean 4-column footer (`Brand & Socials`, `Shop & Manuals`, `Customer Care & Warranty`, `Policies & Contact`).
  - Remove `"SYS.ARCH // MUMBAI DESIGN LABS"`, glowing blur circles, and `animate-ping` distraction; replace with crisp `1px` border architecture and clear Mumbai contact info (`Mon–Sun 10AM–6PM IST`, `+91 86554 78726`, `support@curaahome.com`).
  - Wire authentic policy destinations (`Return Policy`, `Shipping Policy`, `Warranty Policy`, `Extended Warranty`, `Privacy Policy`, `Terms of Use`, `User Manuals`, `Warranty Registration`) and ensure `pb-24` on mobile so the sticky cart bar never hides `"Back to top"` or copyright.
- **F. Proposed Wireframe:**
```
+-----------------------------------------------------------------------+
| [RED MARQUEE: REAL COOKING. ✦ REAL TOOLS. ✦ BUILT FOR INDIAN KITCHENS]|
+-----------------------------------------------------------------------+
| Good food. Better tools.                              [Back to Top ^] |
|-----------------------------------------------------------------------|
| [Cüraa White]  | Shop & Explore   | Customer Care     | Policies      |
| Social Icons   | • BlendLabPro 2.0| • Warranty Reg.   | • 2-Yr Warrant|
|                | • BlendLab 400W  | • User Manuals PDF| • 7-Day Return|
|                | • Spare Parts    | • Bulk/Intl Order | • Shipping    |
|                | • Recipes        | • +91 86554 78726 | • Privacy/ToS |
|-----------------------------------------------------------------------|
| © 2026 Mojojojo Creators Pvt. Ltd. · Mumbai                           |
+-----------------------------------------------------------------------+
```
- **G. Proposed High-Fidelity Concept:** `#FF003C` marquee + `#141414` Carbon footer (~`680–760px` total height instead of `1,370px`), `#A1A1AA` legible body links (`hover: #FFFFFF`, contrast >7:1 on `#141414`), `44×44px` social/top touch targets.
- **H. Design Rationale:** Trims excessive vertical bloat and tech-portfolio clichés while restoring every legal, warranty, and manual link required for D2C trust in India.
- **I. UX Principles:** Consistency & Standards, WCAG Contrast Compliance, Information Scent.
- **J. Customer Benefit:** Effortlessly finds manuals, warranty registration, return terms, and real support phone/email.
- **K. Business Benefit:** Legal/e-commerce compliance and reduced support friction.
- **L. Validation Method:** Footer link audit (zero `#v2`/`#specs` dead anchors) + mobile scroll clearance check with sticky bar active.

---

## Design Decision 22: Overall Page Experience

- **A. Existing Design:** `11,075px` desktop (`9,092px` mobile) — solid functional purchase box + interactive reviews + comprehensive FAQs, held back by `10` stacked raster graphics (`2` HTML headings total), split coupons, and `65` tiny mobile tap targets.
- **B. Current Redesign:** `18,756px` desktop (`13,712px` mobile) — crisp visual polish in Header, Hero, ChefStory, VideoGallery, and FAQs, yet suffers from **69% height inflation**, **3 redundant GSAP scroll-pinned story sections**, **5 broken FoodGallery images**, **contradictory dry-spice rules**, **broken `#specs`/`#v2` links**, **unfilterable review marquee**, **missing Comparison / Jar-Blade / Box / Cleaning sections**, and **57 small mobile tap targets**.
- **C. Identified Issue:** Strong visual craft was applied *on top of* disconnected story sections rather than unifying the entire buyer journey from first glance to purchase confidence.
- **D. Research Evidence:** Combined findings across `site-audit.json`, `EV-01`–`EV-13`, and Sections `05`–`18`.
- **E. Proposed Changes:**
  - **Sequence & Length Optimisation:** Reorder into the 17-section IA (Section 19), cutting redundant story chapters to target ~`8,500–10,500px` desktop height.
  - **Zero Contradictions:** Establish one canonical data file (`src/data/product.ts`) feeding Hero, Jar/Blade Guide, Cooking Apps, Specs, Box Contents, and FAQs (`2.8 kg`, `1000ml + 700ml`, `2-Yr Standard Warranty`, unified `support@curaahome.com`, consistent dry-spice warning).
  - **Typography & Token Discipline:** Reconcile `tailwind.config.js` so `Clash Display` + `General Sans` render as specified (or formally document `Instrument Sans` if chosen—never leave code & tokens mismatched).
  - **Performance & Media Hygiene:** Preload primary hero LCP image, replace spaces in filenames globally, keep animations strictly `prefers-reduced-motion` safe, and avoid heavy scroll-pinning traps.
- **F. Proposed Wireframe (Macro Page Rhythm):**
```
[01 Header + Promo] -> [02 Hero 2-Col + Scale] -> [03 4-Pillar Benefits]
-> [04 Sticky Nav] -> [05 Everyday Cooking] -> [06 Video Demos]
-> [07 Motor & Controls] -> [08 Jar & Blade Guide] -> [09 How to Use]
-> [10 Cleaning & Gasket Care] -> [11 Chef Sanjyot Keer] -> [12 Model Compare]
-> [13 What's in the Box] -> [14 Exploded View & Categorised Specs]
-> [15 Filterable Reviews + Photo Gallery] -> [16 Warranty + FAQs] -> [17 Footer]
```
- **G. Proposed High-Fidelity Concept:** Alternating visual rhythm across `#FFFFFF` (product inspection, specs, videos) and `#F8F6F2` Warm Ivory (benefits, cooking, chef, reviews, FAQs), anchored by `#141414` dark engineering & footer zones and `#FF003C` strategic actions.
- **H. Design Rationale:** Every section earns its vertical pixels by answering a real buyer question or objection in sequence—discovery → capability → proof → care → comparison → trust → purchase.
- **I. UX Principles:** Progressive Disclosure, Cognitive Load Reduction, Coherence, Accessibility by Default.
- **J. Customer Benefit:** Faster, clearer, more enjoyable decision-making on both desktop and mobile.
- **K. Business Benefit:** Aligns visual brand elevation with genuine e-commerce conversion fundamentals.
- **L. Validation Method:** End-to-end moderated usability test (`Section 26`) + automated Playwright DOM/a11y/tap-target check (`0` broken images, `0` dead anchors, `0` primary targets `<44px`).

---

# PHASE 08 — VISUAL DESIGN RATIONALE

## Section 21: Colour Palette

### Extracted Redesign Colour Inventory (Verified from `src/design-system/tokens.json` & `src/v2/`)

| Swatch Name | HEX Value | Actual Usage in Current Redesign | Design Rationale & Brand Relevance | Accessibility Considerations (WCAG 2.2 AA) |
| :--- | :--- | :--- | :--- | :--- |
| **Cüraa Brand Crimson** | `#FF003C` | Primary Buy/Add-to-Cart CTAs, `BlendLabPro 2.0` variant highlights, active tabs, warranty icons, star ratings, marquee banner. | Preserves Cüraa's core brand recall from `curaahome.com` while restricting red to high-priority interactive accents and strategic focal points so it energises rather than overwhelms. | White (`#FFFFFF`) text on `#FF003C` yields **4.23:1** contrast ratio—passes AA for **large/bold UI text (`≥18pt` or `≥14pt` bold)**, yet falls slightly short of **4.5:1** for small regular `12–14px` text (`Pay later` `10px` badge or `14px` regular labels). Use `#E60036` / `#C2002E` (`5.0:1+`) or `font-semibold 14px+` / `16px+` for text on red buttons! |
| **Crimson Hover / Active** | `#E60036` / `#D90033` / `#C2002E` | Button hover/pressed states (`V2ProductHero`, `V2StickyNav`). | Tactile darken feedback on press without shifting hue; `#D90033` is currently hardcoded ad-hoc alongside token `#E60036`—standardise onto `#E60036` & `#C2002E`. | `#FFFFFF` on `#C2002E` exceeds **6.4:1** (AAA-grade). |
| **Carbon Black / Deep Ink** | `#141414` *(and `#111111` / `#080808` / `#0D0D0D` variants in V2)* | Primary headings, body headlines, dark engineering backdrop (`CinematicProductFilm`), announcement bar, footer. | Anchors the appliance as commercial-grade hardware (reminiscent of Dyson/Beast Health) and provides strong optical contrast against warm editorial surfaces. | `#141414` on `#FFFFFF` = **18.5:1**; `#141414` on `#F8F6F2` = **17.2:1**. Consolidate `#111111` / `#080808` / `#0D0D0D` drift onto `#141414` and `#0B0B0C`. |
| **Warm Ivory** | `#F8F6F2` *(with drift `#F6F4F0`, `#F7F5F1`, `#F7F3ED`, `#FAF8F5`, `#E4E0D1`)* | Section alternating backgrounds (`ChefStory`, `V2ReviewsSection`, `V2TrustBanner`, `V2FaqSection`, coupon pills, `ProductExplodedView` sand `#E4E0D1`). | Softens technical appliance sections into a warm culinary editorial atmosphere, separating storytelling from crisp white purchase zones without heavy card shadows. | Note: Currently 6 slightly different off-white hexes appear across `src/v2/` (`#F6F4F0`, `#F7F5F1`, `#F7F3ED`, `#FAF8F5`, `#F8F6F2`, `#E4E0D1`). Standardise to `#F8F6F2` (Warm Ivory) and `#F2EFE9` (Cream) from `tokens.json`! |
| **Pure White** | `#FFFFFF` | Header, Product Hero, Video Gallery, interactive cards, Cart Drawer. | Keeps studio product photography crisp, reflects kitchen cleanliness, and preserves clean whitespace around purchase controls. | Primary high-luminance base (`#FFFFFF`). |
| **Zinc Secondary Text** | `#71717A` *(and `#666666`, `#52525B`, `#555555`)* | Subtitles, spec labels, muted captions, inactive sticky nav links. | Maintains typographic hierarchy without harsh grey-on-cream illegibility. | `#71717A` on `#FFFFFF` = **4.83:1** (passes AA); `#71717A` on `#F8F6F2` = **4.48:1** (borderline <4.5:1!) and `#A1A1AA` on light backgrounds = **2.5:1 (FAIL)**. Use `#52525B` (`7.1:1`) for secondary text on `#F8F6F2` / `#E4E0D1`, and reserve `#A1A1AA` strictly for dark `#141414` footers (`7.2:1`). |
| **Structural Border** | `#E5E5E5` / `#E4E4E7` *(and `#D4D0C2` in Exploded View)* | 1px dividers, input borders, accordion frames, sticky header borders. | Defines crisp tactile boundaries with zero heavy drop shadows. | `#E5E5E5` is decorative container border (`1.25:1`); active inputs & focus rings must use `#141414` / `#FF003C` (`≥3:1` UI component contrast). |
| **Semantic Feedback** | `#16834B` (Success) / `#DC2626` (Error) | Savings highlight (`V1`), verified PIN message, validation errors. | Instant non-ambiguous state feedback for Indian D2C commerce expectations. | `#16834B` on `#FFFFFF` = **4.81:1** (AA pass); avoid `text-emerald-600` if lighter than `#16834B`. |

---

## Section 22: Typography

### Observed Typography Reality vs Intended Design System

| Layer | Design System / `AGENTS.md` Spec | Actual Live Website (`curaahome.vercel.app` via `tailwind.config.js`) | Audit Observation & Fix Recommendation |
| :--- | :--- | :--- | :--- |
| **Primary Display / Heading Font** | **Clash Display** (`400, 500, 600, 700` via Fontshare / local WOFF2 in `public/fonts/`) | **`"Instrument Sans", sans-serif`** (`font-heading`, `font-display`, `font-clash` all mapped to `"Instrument Sans"` in `tailwind.config.js`!) | **Discrepancy Detected:** `fonts.css` loads `Clash Display` and `General Sans` WOFF2 files, and `index.html` loads `Clash Display` + `Instrument Sans`, yet `tailwind.config.js` (lines 45–56) overrides every utility class (`font-clash`, `font-heading`, `font-body`) to `Instrument Sans`. Reconcile `tailwind.config.js` so `font-display` / `font-clash` uses `'Clash Display'` and `font-body` uses `'General Sans'` (or formally update docs if `Instrument Sans` is preferred). |
| **Secondary Body & Controls Font** | **General Sans** (`400, 500, 600, 700`) | **`"Instrument Sans", sans-serif`** (plus `"Instrument Serif"` italic accents & `"Manrope"`/`monospace` metadata) | General Sans offers cleaner tabular legibility for `₹5,699`, `1000ml`, and `22,000 RPM`; restoring it eliminates mixed `font-anek`/`font-clash`/`font-sans` overrides. |

### Type Scale, Weights, Line Heights & Mobile Readability (`1440px` vs `390px`)

| Style Role | Desktop Size | Mobile (`390px`) Size | Weight | Line Height | Usage & Readability Rationale |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Product H1** | `44px` *(Hero)* | `30–32px` | `700` (Bold) | `1.15` | Immediately anchors `BlendLabPro 2.0` above price & rating without wrapping into 3 lines on `390px`. |
| **Editorial Story H2** | `48–96px` *(clamp from current `126px`)* | `32–42px` | `700–800` | `0.98–1.05` | Current `126.72px` (`Blending.`) & `128px` (`To yours.`) are dramatic on `1440px` (`redesign-desktop-scroll-6.png`) but cause excessive scroll height; tightening to `56–84px` preserves editorial impact while improving scan speed. |
| **Section Subheadings (H3)** | `24–32px` | `20–24px` | `600–700` | `1.20–1.30` | Clearly separates subsections (`Technical specifications`, `What's in the box`) without visual noise. |
| **Body Large / Intro** | `16–18px` | `15–16px` | `400` | `1.55–1.60` | Comfortable `60–65ch` measure for Chef bio, feature explanations, and FAQ answers. |
| **Body Regular / Specs** | `14–16px` | `14–15px` | `400–500` | `1.50` | Keeps spec rows and review quotes effortlessly readable without eye strain on phones. |
| **Buttons & Controls** | `14–16px` | `14–15px` | `600` | `1.25` | High legibility inside `48px` CTAs; avoid uppercase micro-labels below `12px`. |
| **Captions / Micro Labels** | `12–13px` | `12px` *(floor)* | `500` | `1.40` | **Fix Required:** `V2ProductHero` EMI (`10px`), `V2Page` SSL note (`10px`), and `V2MarqueeFooter` (`11px`) drop below `12px`—raise minimum readable caption floor to `12px` on mobile. |

---

## Section 23: Visual Language

| Visual Element | Observed Practice & Next-Iteration Standard | Usability & Brand Rationale |
| :--- | :--- | :--- |
| **Product Photography** | Original high-res studio shots & transparent renders on clean light/ivory stages (`blenderMain-transparent.png`, `red-black-blender-components.png`), removing the stamped `"2 Year Warranty"` sticker from studio photos and adding an In-Scale kitchen shot. | Studio accuracy builds hardware credibility; clean photography lets users inspect stainless blades, finish, and controls without visual obstructions. |
| **Whitespace & Section Spacing** | Generous editorial breathing room (`py-14` to `py-20` desktop, `py-10` to `py-12` mobile) instead of `900px` forced empty black margins (`CinematicProductFilm`) or `836–1095px` oversized spacers. | Intentional negative space elevates perceived value toward Dyson/Beast Health while cutting total scroll fatigue by ~40%. |
| **Grid System & Alignment** | Unified `max-w-[1320px]` desktop container (`px-6 md:px-10 xl:px-[70px]`, 12-column grid with `24px–48px` gutters) across Header, Hero, Story, Specs, Reviews, and Footer. *(Note: Current `V2` mixes `max-w-[1320px]`, `max-w-[1360px]`, `max-w-[1440px]`, `max-w-7xl`, and `max-w-[980px]`—aligning edge rails strengthens optical polish.)* | Consistent left/right optical edges make the page feel precision-engineered rather than stitched together. |
| **Border Radius** | Disciplined `0px` (editorial full-bleed bands), `6–8px` (inputs, swatches, buttons), `12px` (product cards & containers). Avoid excessive `rounded-3xl` / pill wrappers (`V2TrustBanner` `rounded-3xl`). | Sharp-to-subtle radiuses mirror brushed steel and anodized kitchen hardware. |
| **Iconography** | Clean `1.5–1.75px` stroke Lucide icons (`Truck`, `Shield`, `Clock`, `Headphones`, `RotateCcw`, `Lock`) in `#FF003C` / `#141414`—never decorative emojis or random glowing icon circles. | Functional iconography aids scanning of delivery, warranty, and safety specs. |
| **Button Styles & Cards** | Flat tactile surfaces with `1px solid #E5E5E5` borders and crisp state transitions (hover, focus-visible, active, disabled)—zero glassmorphism, zero purple gradients, zero heavy drop shadows. | Flat tactile discipline avoids "generic SaaS AI template" clichés and highlights authentic hardware textures. |
| **Motion & Animations** | Subtle state transitions (`150–300ms`) for tabs, drawers, gallery slides, and accordions. Eliminate scroll-scrubbed review marquees and mobile ScrollTrigger `pin: true` traps; honour `prefers-reduced-motion: reduce` everywhere. | Page remains 100% legible and functional with animations off, improving mid-range Android smoothness and reading comfort. |

---

# PHASE 09 — MOBILE & ACCESSIBILITY

## Section 24: Mobile UX Strategy (`390px` Viewport)

### Measured Mobile Baseline (`site-audit.json`)
- **Original (`curaahome.com`):** `9,092px` scroll height | `0px` horizontal overflow | `65` tap targets `<44×44px` | Floating WhatsApp/Video buttons overlap variant swatches (`original-mobile-hero.png`).
- **Current Redesign (`curaahome.vercel.app`):** `13,712px` scroll height | `0px` horizontal overflow | `57` tap targets `<44×44px` | Sticky bottom `Add to Cart` ignores selected variant/warranty state.

### 9 Mobile-Specific Recommendations
1. **Responsive Swipeable Product Gallery:** Display `1:1` touch-swipeable carousel with clear visible pagination (`1 / 7` counter + swipeable thumbnail strip + `44×44px` tap arrows and explicit Video chip).
2. **Faster Above-the-Fold Path to Price & Variant:** Keep Hero image `max-h-[340px]` on `390px` so Product Title, `4.9 ★`, `₹5,699 (37% OFF)`, and `Variant` swatches fit cleanly without endless thumb scrolling.
3. **44×44px+ Touch Targets Everywhere:** Enlarge mobile header buttons (`40px → 44px`), announcement arrows (`14px → 44px`), coupon Copy buttons (`26px → 44px`), quantity `-`/`+` (`40px → 44px`), warranty checkbox hit area (`44px` full row label), and FAQ/Video navigation triggers.
4. **Accessible Variant Selection:** Show colour swatch + colour label (`Red` / `Grey`) inside `48×48px+` buttons so colourblind or bright-sunlight shoppers never rely on colour alone.
5. **State-Synced Sticky Bottom Purchase Bar:** Use `IntersectionObserver` on Hero CTAs; display `● Crimson Red · ₹5,699` + `48px` `Add to Cart` button wired directly to user's live configuration; ensure footer has `pb-24` clearance.
6. **Zero Scroll-Hijacking on Touch:** Never use GSAP `pin: true` or horizontal scroll-scrubbing on `<768px` (already partially fixed in `ProductFeatureStory` & `ProductPerformanceStory`, extend by removing `V2ReviewsSection` marquee completely).
7. **Mobile-Friendly Accordions & Expandable Chips:** Use collapsible category groups for Technical Specifications (`Performance`, `Build & Jars`, `Safety`) and FAQs (`Usage`, `Cleaning`, `Warranty`) to cut `13,712px` mobile height toward `~6,500–7,500px`.
8. **Simplified Comparison on Mobile:** Render the 3-product Cüraa Comparison as a clean 2-column sticky-label horizontal comparison or segmented product switcher (`Compare BlendLabPro 2.0 vs BlendLab 400W`).
9. **Optimised Media Loading:** Preload first Hero `.webp`, keep total page image payload lean, remove spaces from all asset URLs, and avoid autoplay YouTube iframes on mobile data until tapped.

### Key Mobile Wireframes (`390px`)

```
[1] MOBILE HERO & STICKY BAR            [2] MOBILE JAR/BLADE & COMPARE     [3] MOBILE REVIEWS & FAQ
+------------------------------+        +------------------------------+     +------------------------------+
| [= 44p][cüraa]   [Q][U][Bag] |        | Know Your Jars & Blades      |     | 4.9 / 5.0 · 106 Reviews      |
+------------------------------+        | [1000ml Tall] [700ml Short]  |     | [All][Photos][5★][4★] (44px) |
|                              |        | • Smoothies, shakes, batter  |     | +--------------------------+ |
|    [1:1 Swipeable Photo]     |        | • Includes: Blade + Sip Lid  |     | | [Photo][Photo][Photo][>] | |
|                      [1/7]   |        +------------------------------+     | +--------------------------+ |
| [1][2][3 Scale][4 Box][▶Vid] |        | Compare Cüraa Blenders       |     | +--------------------------+ |
| ***** 4.9 (106 Reviews)      |        | BlendLabPro 2.0 vs BlendLab  |     | | ★★★★★ "Easy to clean..." | |
| BlendLabPro 2.0              |        | Power:  1200W    | 400W      |     | | Geeta Sapra · Verified   | |
| ₹5,699  MRP ₹8,999  37% OFF  |        | Jars:   2 Tritan | 3 (+Steel)|     | +--------------------------+ |
| Variant: [Red 48p][Grey 48p] |        | Dry Spice: Avoid | Supported |     | Good questions. Real answers.|
| [OFFER] CURAABF10 [Copy 44p] |        +------------------------------+     | [x] Dry spices? (44px+ row)  |
| [- 1 +] [ Add to Cart 48px ] |                                             | [+] Gasket cleaning?         |
| [   Buy Now — ₹5,699 48px  ] |                                             +------------------------------+
| PIN: [______] [Check 44px]   |        (When scrolled past Hero:)
+------------------------------+        +------------------------------+
                                        | ● Red · ₹5,699 [Add to Cart] |
                                        +------------------------------+
```

---

## Section 25: Accessibility Evaluation (WCAG 2.2 AA)

| WCAG 2.2 AA Criterion | Actual Observed Findings (Current Redesign & Original) | Recommended Improvements |
| :--- | :--- | :--- |
| **1.4.3 Colour Contrast (Minimum 4.5:1 text / 3:1 large)** | • **Observed Fail/Risk:** `#FFFFFF` on `#FF003C` (`4.23:1`) fails 4.5:1 on small `10–13px` labels (`Pay later` `10px`, `106 Verified` / coupon tags). `#A1A1AA` step numbers (`01 02 03` in `ProductPerformanceStory`) on `#FAF8F5` fail contrast (`~2.4:1`). `#71717A` on `#F8F6F2` is borderline (`4.48:1`). | Darken `#71717A` on Ivory to `#52525B` (`7.1:1`); use `#C2002E` or `≥14px bold / 18px` for white-on-red text; change inactive step numbers from `#A1A1AA` to `#52525B`. |
| **1.3.1 Info & Relationships / Heading Hierarchy** | • **Observed Issue:** Redesign renders **two `<h1>` elements** (`BlendLabPro 2.0` in Hero + `Blending.` in `ProductIntroduction`, plus a duplicate outline `<h1>` layer even with `aria-hidden="true"`!). Original had only 2 HTML headings (`H1`, `H2`) across the entire `11,075px` page. | Maintain strictly **one `<h1>`** (`BlendLabPro 2.0` in Hero) and sequential `<h2>` → `<h3>` hierarchy for every section. |
| **1.1.1 / 1.4.5 Alternative Text & Images of Text** | • **Observed Win in Redesign:** `0` missing `alt` attributes (vs `12` missing in Original). **Remaining Issue:** `ProductFeatureStory` still embeds text inside raster card images (`Hands-free Operation`, `Spillage Hole`) alongside duplicate HTML text. | Strip baked-in text from `ProductFeatureStory` card photography so live HTML handles all text cleanly. |
| **2.1.1 / 2.4.7 Keyboard Navigation & Focus Visible** | • **Observed Win:** `globals.css` enforces `*:focus-visible { outline: 2px solid var(--color-brand-primary); }`. **Remaining Issues:** `V2Header` Mega Menu opens on hover/click without `Escape` close or arrow-key roving; `V2VideoGallery` cards are clickable `<div>` elements (`onClick` with no `role="button"` or `tabIndex={0}`); video & review lightbox modals lack focus trapping and `Escape` close handlers. | Convert `V2VideoGallery` cards to semantic `<button>` elements; add `Escape` close + focus return to Trigger on Cart Drawer, EMI Modal, Video Modal, and Photo Lightbox. |
| **2.5.8 Target Size (Minimum / Enhanced 44×44px)** | • **Observed Fail:** `65` interactive elements `<44×44px` on Original mobile; `57` elements `<44×44px` on Redesign mobile (`14×14px` announcement arrows, `26px`-tall coupon buttons, `36×36px` gallery arrows, `40×40px` stepper/header buttons, `14×16px` checkbox). | Enforce `min-w-[44px] min-h-[44px]` padding/hit boxes on every mobile button, link-button, and toggle. |
| **1.3.1 / 3.3.1 / 3.3.2 Form Labels & Error Messages** | • **Observed Issue:** Pincode `<input>` in `V2ProductHero.tsx` relies solely on `placeholder="Enter 6-digit PIN code"` with no `<label>` or `aria-describedby` error association; warranty checkbox wraps text nicely inside `<label>`, but `Write a Review` modal inputs need explicit accessible labels & error states. | Add visually hidden or visible `<label htmlFor="pincode-input">` + `aria-live="polite"` status message region for PIN results and cart errors. |
| **1.2.2 Video Captions & Audio Control** | • **Observed Issue:** `ProductExplodedView` uses `<video autoPlay muted loop playsInline>` without visible pause button or descriptive summary; `V2VideoGallery` embeds YouTube Shorts (`youtube-nocookie.com`) where caption availability depends on uploaded tracks. | Add accessible `<figcaption>` / summary below exploded video + pause toggle; enable `cc_load_policy=1` and descriptive text summaries/transcripts for key kitchen demos. |
| **2.3.3 Animation from Interactions (`prefers-reduced-motion`)** | • **Observed Win:** `globals.css`, `ProductIntroduction`, `ProductFeatureStory`, `CinematicProductFilm`, `ProductPerformanceStory`, and `V2ReviewsSection` all check `prefers-reduced-motion: reduce`. **Remaining Gap:** `V2MarqueeFooter` rotating SVG badge (`animate-spin-slow`) and `animate-ping` dot should also stop cleanly under reduced motion (CSS rule in `globals.css` handles `animation-duration: 0.01ms`—remove `animate-ping` altogether). | Remove decorative `animate-ping` dots and remove continuous horizontal marquee motion on `V2ReviewsSection` for all users. |
| **4.1.2 Accessible Accordions & Interactive Widgets** | • **Observed Win:** `V2FaqSection` uses `<button type="button" aria-expanded={isOpen}>`. **Remaining Gap:** `V2ProductHero` `"Details"` button (L523) omits `aria-expanded` and `aria-controls`; `V2Header` dropdown triggers (`Products`, `Warranty`, `Spare Parts`) omit `aria-expanded` and `aria-haspopup="true"`. | Add `aria-expanded`, `aria-controls`, and `id` pairings to Hero `Details` toggle, Header dropdowns, and Spec accordions. |

---

# PHASE 10 — VALIDATION & BUSINESS IMPACT

## Section 26: Qualitative Usability Testing Plan (Future Validation)

### Methodology & Protocol
- **Method:** Moderated Remote / In-Person **Think-Aloud Usability Testing** (30–40 minutes per participant; 6–8 participants split across Everyday Home Cooks, Daily Smoothie Makers, and Appliance Researchers, tested across both `390px` Mobile and `1440px` Desktop interactive prototypes).
- **Rules:** Use open-ended, non-leading prompts; ask participants to narrate expectations *before* clicking; capture confusion, hesitation, and exact quotes without guiding them to answers.

### 8 Core Test Tasks & Follow-Up Questions
1. **First-Screen Comprehension (5-second + Hero Scan):** *"Without scrolling yet, what is this product, what can you make with it, and what comes in the box?"*
2. **Cooking Application & Limit Check:** *"Suppose you make morning smoothies and also grind dry whole turmeric and garam masala every week. Tell me whether this product fits both tasks."*
3. **Jar & Blade Selection:** *"You want to make coconut chutney today and take a protein shake to the gym tomorrow. Which jar, blade, and lid would you use for each?"*
4. **Value & Differentiation:** *"Compare this ₹5,699 blender with other options on the page—why might someone choose BlendLabPro 2.0 over BlendLab 400W?"*
5. **Cleaning & Maintenance:** *"How would you clean the blade assembly after making peanut butter or thick chutney, and are the jars dishwasher safe?"*
6. **Delivery & Pincode Check:** *"Check whether this can be delivered to your home PIN code and tell me when you'd expect it to arrive."*
7. **Warranty & Social Proof:** *"Find out what the 2-year warranty covers, check if ₹899 is required for standard warranty, and find 4-star or photo reviews from real buyers."*
8. **Variant & Purchase Flow (Mobile 390px):** *"Select the Slate Grey colourway, scroll down to the FAQ section, and add your chosen variant to the bag."*

### Empty Observation Template *(To Be Populated Only During Real Sessions)*

| Participant ID | Device | Task # | Observed Behaviour | Customer Feedback (Verbatim) | Difficulty Encountered | Research Insight | Recommended Iteration |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `P-01` *(Example Slot)* | `[Mobile / Desktop]` | `[Task 1–8]` | *(Leave blank until tested)* | *(Leave blank until tested)* | *(None / Minor / Major / Blocked)* | *(To be synthesised)* | *(To be prioritised)* |
| `P-02` | | | | | | | |
| `P-03` | | | | | | | |
| `P-04` | | | | | | | |
| `P-05` | | | | | | | |
| `P-06` | | | | | | | |

---

## Section 27: Research Traceability Matrix

| Evidence ID / Source | Customer Concern | Problem Statement | Design Decision | UX Principle | Customer Benefit | Business Objective | Validation Method |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `EV-05`, `EV-10` *(Official FAQ + Hero Note)* | *"Can I grind dry spices, or will the jar get damaged/fogged?"* | Contradictory dry-spice claims across Hero, FoodGallery & FAQ #12 risk misuse & returns. | **DD-07, DD-10, DD-14, DD-19:** Reconcile wet-vs-dry limits consistently & link BlendLab 400W steel option. | Error Prevention (NN/g #5); Consistency (#4) | Honest kitchen expectations; zero surprise jar fogging. | **BO-01, BO-05, BO-08** *(Reduce support queries & returns)* | Think-aloud Task 2 (turmeric/masala test) |
| `EV-11` *(Baymard)* + `site-audit.json` | *"How big is this on my counter, and what comes in the box?"* | Box contents hidden in collapsed drawer; no In-Scale photo or video thumb in Hero gallery. | **DD-02, DD-03, DD-15:** Add In-Scale kitchen shot, video thumb in gallery, & visual What's in the Box grid. | Recognition > Recall (NN/g #6); Baymard Gallery UX | Gauges countertop height (`38cm`) & full 8-item kit upfront. | **BO-01, BO-03** *(Perceived value)* | Task 1 & gallery inspection probe |
| `EV-04`, `EV-12` *(Baymard + NutriBullet policy)* | *"Is standard 2-yr warranty free, and when will it deliver to my PIN?"* | Warranty `+₹899` toggle blurs free vs paid warranty; static PIN returns `7-10 Days` for `000000`. | **DD-04, DD-05, DD-18:** Separate Free 2-Yr Standard vs Optional Extended; real PIN logic & policy modal. | Visibility of System Status (#1); Baymard Shipping UX | Clear total cost, honest delivery window, & clear exclusions. | **BO-04, BO-05, BO-08** | Tasks 6 & 7 comprehension test |
| `EV-01`, `EV-02`, `EV-07` *(EverythingBetter, Reddit, Philips)* | *"Will chutney get stuck under the seal or leak over time?"* | Cleaning & gasket hygiene only buried in FAQ #8; no 3-step setup or MAX-fill visual. | **DD-11, DD-12:** Add visual 3-step How to Use & Cleaning/Gasket Care strips + Spare Parts link. | Help & Documentation (#10); Error Prevention (#5) | Confident `<30s` daily cleaning & leak prevention. | **BO-02, BO-05, BO-08** | Task 5 cleaning walkthrough |
| `EV-06`, `EV-08` *(Kuvings, YouTube)* | *"Why ₹5,699 vs ₹3k blenders, or BlendLab 400W?"* | No comparison table or plain translation of 1200W/copper/metal coupler benefits. | **DD-06, DD-09, DD-14:** Add 4-pillar `Feature → Benefit → App`, preset explainer, & Cüraa Model Comparison. | Hick's Law; Real-World Match (#2) | Picks the right appliance without external tab-hopping. | **BO-02, BO-06** | Task 4 comparison probe |
| `EV-09`, `EV-13` *(Cüraa Reviews + Baymard)* | *"Let me read 4★/photo reviews without them sliding away!"* | `V2ReviewsSection` marquee clips cards, removes star filters & photo gallery; `5.0`/`4.9` mismatch. | **DD-17:** Restore static 12-col editorial reviews with clickable 5★–1★ bars & photo lightbox traversal. | User Control (#3); Baymard Reviews UX | Filters critical & visual unboxing proof at own pace. | **BO-04, BO-05** | Task 7 review filtering check |
| `EV-03` *(Reddit noise)* + `V2VideoGallery` | *"Does it blend ice/dal smoothly, and how loud is it?"* | Video titles use engineering jargon; no audio/runtime context; modal lacks Esc/Prev/Next. | **DD-08:** Outcome-driven video titles, `20s–45s` chips, honest sound note, & keyboard modal controls. | Baymard Video UX; WCAG 2.1.1 | Evaluates real kitchen speed, texture & realistic noise. | **BO-01, BO-05** | Video engagement observation |
| `site-audit.json` (`18,756px`, `5` broken, `57` small taps, `top-0` clip) | *"Page is endless on mobile, some photos broken, buttons tiny."* | Redundant pinned story chapters, `5` broken FoodGallery images, `57` controls `<44px`, sticky state bug. | **DD-01, DD-16, DD-20, DD-21, DD-22:** Trim ~40% bloat, fix broken images, `44px+` targets, live sticky variant sync. | Fitts's Law; Minimalist Design (#8); WCAG 2.2 AA | Fast, one-handed mobile browsing with accurate cart additions. | **BO-07, BO-09** | Task 8 mobile sticky test + DOM audit |

---

## Section 28: Expected Business Impact *(Causal Hypotheses — Zero Fabricated Metrics)*

- **Clarity Reduces Abandonment:** Clear product hero benefits + visual What's in the Box → faster understanding of what ₹5,699 buys → stronger perceived value and fewer early bounces.
- **Proof Reduces Doubt:** Real kitchen recipe videos + honest acoustic/runtime framing + unified customer photo reviews → reduced performance uncertainty → higher purchase confidence.
- **Transparency Reduces Support & Returns:** Reconciled wet-vs-dry spice guidance + MAX-fill/gasket care + explicit Standard 2-Yr vs Extended Warranty boundaries → fewer expectation mismatches → potentially lower avoidable customer support tickets and misuse returns.
- **Mobile Ergonomics Reduces Friction:** `44×44px+` tap targets + trimmed page length + state-synced mobile sticky bar → lower interaction effort on 390px screens → smoother checkout initiation.

*(All causal links above are qualitative UX hypotheses to be measured post-deployment via Shopify/GA4 funnel tracking and usability testing.)*

---

## Section 29: Implementation Roadmap

| Phase | Scope & Deliverables | Content Dependencies | Development Dependencies | Approval Gate |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 1: Essential Purchase Experience *(P0)*** | Deploy fixed kebab-case FoodGallery images; reconcile dry-spice rules across Hero/FoodGallery/FAQ; clarify Free 2-Yr Standard vs Extended Warranty; fix dead `#specs`/`#v2` links & `alert()` modals; enforce `44×44px+` mobile tap targets; sync live variant/warranty into Sticky Bar & Cart Drawer. | Stakeholder sign-off on official delivery range (`7–10` vs `10–12` days), `4.9 / 106` rating sync, and exact dry-spice disclaimer wording. | Update `src/data/product.ts`, `V2ProductHero.tsx`, `V2StickyNav.tsx`, `V2Page.tsx`, `V2FaqSection.tsx`, `V2MarqueeFooter.tsx`; add real PIN validation logic. | QA sign-off on `0` broken images, `0` dead links, `0` `<44px` primary mobile targets. |
| **Phase 2: Product Education *(P1)*** | Consolidate `CinematicProductStoryV2` chapters & remove duplicate raster text; build **4-Pillar Benefits Strip**, **Jar & Blade Guide**, **How to Use (3 Steps)**, **Cleaning & Gasket Care**, **What's in the Box**, and **Cüraa Model Comparison**. | Verified In-Scale kitchen photograph (`38.5cm` reference), verified current BlendLab 400W live price (`₹3,399` vs `₹4,499`), and clean text-free feature photos. | Author modular React components in `src/v2/` adhering to canonical `tokens.json`; remove `top-0` ScrollTrigger overlap with `V2StickyNav`. | Stakeholder content accuracy check + desktop/mobile visual review. |
| **Phase 3: Trust & Decision Support *(P1)*** | Replace `V2ReviewsSection` marquee with clickable `5★–1★` filterable layout & photo gallery lightbox; build Warranty Coverage vs Exclusions summary; add working downloadable User Manual PDF & Warranty Registration routes. | Unaltered verified review export from store backend (incl. exact 106 reviews) + official User Manual PDF file. | Refactor `V2ReviewsSection.tsx`, `V2TrustBanner.tsx`, and `V2VideoGallery.tsx` (restore `Esc`/Next/Prev modal controls). | Review authenticity audit + Policy/Manual link verification. |
| **Phase 4: Mobile, Accessibility & Visual System Polish *(P1–P2)*** | Reconcile `tailwind.config.js` typography (`Clash Display` + `General Sans` vs `Instrument Sans`); consolidate Ivory/Carbon hex drift onto canonical tokens; fix single `<h1>` & contrast ratios (`#52525B` on Ivory, `≥4.5:1` buttons); preload hero LCP `.webp`. | Brand sign-off on final font pairing (`Clash Display + General Sans` per `AGENTS.md`). | Update `tailwind.config.js`, `tokens.css`, `ProductExplodedView.tsx`, and heading tags across `src/v2/`. | Automated Lighthouse / Axe WCAG 2.2 AA audit + Playwright mobile verification. |
| **Phase 5: Qualitative Validation & Iteration *(P2)*** | Conduct 6–8 moderated think-aloud usability sessions (`Section 26` plan); log observations in template; ship targeted friction fixes; configure real analytics event tracking (`variant_select`, `pincode_check`, `video_play`, `atc_sticky`). | Participant recruitment (home cooks, smoothie buyers, appliance researchers). | Deploy staging preview URL + optional event telemetry hooks. | Final Research Validation Report & stakeholder rollout approval. |

---

## Section 30: Research Limitations & Conclusion

### Research Limitations Disclaimer
This UX research is based on secondary qualitative research, competitor analysis, publicly available customer feedback and expert usability evaluation. Direct customer interviews, internal business analytics and formal usability testing have not yet been conducted. Therefore, some findings and proposed solutions remain hypotheses that require further validation. The design may evolve based on actual customer feedback, stakeholder requirements and business data.

### Conclusion
The current redesign (`https://curaahome.vercel.app/`) successfully elevates Cüraa BlendLabPro 2.0's visual poise over the original Shopify storefront—cleaning up the header, pricing column, video thumbnails, and Chef Sanjyot Keer presentation. However, real browser and source audits reveal that visual polish alone left critical conversion and trust gaps unresolved: **contradictory dry-spice claims, 5 broken gallery images, 69% vertical scroll bloat (`18,756px`), unfilterable moving reviews, missing box/comparison/cleaning guides, typography config drift, and 57 sub-44px mobile touch targets**. Implementing the structured 17-section IA and 22 evidence-linked design decisions above will align visual elegance with honest, friction-free Indian D2C e-commerce usability.

---

# SOURCE LIBRARY

1. **Cüraa Original Product Detail Page (BlendLabPro 2.0):** https://curaahome.com/products/blendlabpro2 *(Inspected live via Playwright Desktop `1440px` & Mobile `390px`, Dec 13, 2026)*
2. **Cüraa Current Redesign Prototype:** https://curaahome.vercel.app/ *(Inspected live via Playwright Desktop `1440px` & Mobile `390px` + local codebase `e:\curaahome\src\v2\`, Dec 13, 2026)*
3. **Cüraa Brand & Catalog Pages (BlendLab 400W / ChopLab):** https://curaahome.com/ *(Verified via Google Search grounding)*
4. **Baymard Institute — Product Page UX Research:** https://baymard.com/research/product-page *(Image gallery, in-scale images, shipping transparency, spec sheet UX, sticky ATC, review distribution & photo traversal)*
5. **Nielsen Norman Group — 10 Usability Heuristics for User Interface Design:** https://www.nngroup.com/articles/ten-usability-heuristics/
6. **Wonderchef Nutri-Blend 500W Official PDP:** https://www.wonderchef.com/products/wonderchef-nutri-blend-black-with-jar *(Inspected live via Playwright, Dec 13, 2026)*
7. **Wonderchef FAQs (Leakage & Gasket Guidance):** https://www.wonderchef.com/pages/faqs
8. **EverythingBetter — Wonderchef Nutri-Blend Review:** https://www.everythingbetter.in/wonderchef-nutriblender-review/ *(Gasket cleaning, pulse control, heavy-duty limits)*
9. **NutriBullet India Official Store & Warranty/Accessories:** https://www.nutribulletindia.com/ *(Note: `/products/nutribullet-pro` returned HTTP 404 on Dec 13, 2026; Pro 900W specs, ₹8,499 price, 12-piece contents, and motor-only warranty verified via active site pages)*
10. **Kuvings India Official Store:** https://www.kuvingsindia.in/ *(Note: `/products/kuvings-nutri-blender-pro-2-0` returned `404.php` on Dec 13, 2026; specs & 7-yr motor warranty verified via Indian retail/official listings)*
11. **SharkNinja India (Ninja Blast & Warranty Policy):** https://www.sharkninja.in/
12. **Philips India — Daily Collection HL7756/00 & Avance HL7777/00:** https://www.philips.co.in/c-p/HL7756_00/daily-collection-mixer-grinder *(Inspected live via Playwright, Dec 13, 2026)*
13. **Atomberg Zenova & Preethi Zodiac Official Catalogs:** https://atomberg.com/ | https://www.preethi.in/
14. **RTINGS — Blender Cleaning & Testing Reference:** https://www.rtings.com/blender
15. **Reddit Community Discussions (`r/india`, `r/IndianFood`, `r/ApplianceReviewsIndia`):** https://www.reddit.com/r/IndianFood/ *(Category-level Indian mixer/bullet blender noise, gasket leakage, and cleaning feedback)*
16. **YouTube Public Reviews (`YFL Home BlendLab Pro 2.0`, `Cüraa BlendLab`, `Kuvings`, `NutriBullet`):** https://www.youtube.com/@Curaahome/shorts

---

## Appendix: Local Captured Screenshot Index

All visual audit screenshots referenced in this case study are saved in [`docs/research-screenshots/`](file:///e:/curaahome/docs/research-screenshots):
- Original Desktop: [`original-desktop-hero.png`](file:///e:/curaahome/docs/research-screenshots/original-desktop-hero.png), [`original-desktop-full.png`](file:///e:/curaahome/docs/research-screenshots/original-desktop-full.png), [`original-desktop-scroll-1.png`](file:///e:/curaahome/docs/research-screenshots/original-desktop-scroll-1.png) – [`scroll-8`](file:///e:/curaahome/docs/research-screenshots/original-desktop-scroll-8.png)
- Original Mobile (`390px`): [`original-mobile-hero.png`](file:///e:/curaahome/docs/research-screenshots/original-mobile-hero.png), [`original-mobile-full.png`](file:///e:/curaahome/docs/research-screenshots/original-mobile-full.png)
- Redesign Desktop: [`redesign-desktop-hero.png`](file:///e:/curaahome/docs/research-screenshots/redesign-desktop-hero.png), [`redesign-desktop-full.png`](file:///e:/curaahome/docs/research-screenshots/redesign-desktop-full.png), [`redesign-desktop-scroll-1.png`](file:///e:/curaahome/docs/research-screenshots/redesign-desktop-scroll-1.png) – [`scroll-8`](file:///e:/curaahome/docs/research-screenshots/redesign-desktop-scroll-8.png)
- Redesign Mobile (`390px`): [`redesign-mobile-hero.png`](file:///e:/curaahome/docs/research-screenshots/redesign-mobile-hero.png), [`redesign-mobile-full.png`](file:///e:/curaahome/docs/research-screenshots/redesign-mobile-full.png)
- Competitor Snapshots: [`comp-wonderchef.png`](file:///e:/curaahome/docs/research-screenshots/comp-wonderchef.png), [`comp-philips.png`](file:///e:/curaahome/docs/research-screenshots/comp-philips.png), [`comp-nutribullet.png`](file:///e:/curaahome/docs/research-screenshots/comp-nutribullet.png), [`comp-kuvings.png`](file:///e:/curaahome/docs/research-screenshots/comp-kuvings.png)
- Raw DOM & Audit Exports: [`site-audit.json`](file:///e:/curaahome/docs/research-screenshots/site-audit.json), [`competitors-audit.json`](file:///e:/curaahome/docs/research-screenshots/competitors-audit.json), [`original-full-text.txt`](file:///e:/curaahome/docs/research-screenshots/original-full-text.txt)
