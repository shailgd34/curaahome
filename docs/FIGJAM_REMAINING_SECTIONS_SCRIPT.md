# Cüraa BlendLabPro 2.0 — Remaining FigJam Import Scripts (DD 12–22 & Phases 08–10)

> **Why this file exists:** During FigJam board generation on [`nbImtBn4mmgvvDtt3L18v3`](https://www.figma.com/board/nbImtBn4mmgvvDtt3L18v3/C%C3%BCraa-%E2%80%94-Blend-Beyond-Ordinary-%7C-BlendLabPro?node-id=0-1&t=zjAqYoE9QWs9YbSa-1), the Figma MCP Starter plan monthly/window tool-call limit was reached right after completing **Phase 07 Part 1 (DD 01–11)** at `y = 14360..18094`.
>
> All complete research text, tables, wireframes, accessibility evaluations, usability plan, traceability matrix, roadmap, and source links are already preserved in [`CURAA_QUALITATIVE_UX_RESEARCH_AND_REDESIGN.md`](file:///e:/curaahome/docs/CURAA_QUALITATIVE_UX_RESEARCH_AND_REDESIGN.md).
>
> Once your Figma MCP rate limit resets (or plan is upgraded), run the remaining 3 `use_figma` scripts below in order on `fileKey: "nbImtBn4mmgvvDtt3L18v3"`.

---

## Already Verified Live on FigJam Canvas (`nbImtBn4mmgvvDtt3L18v3`)

| Node ID | Section | Position & Size | Screenshots Uploaded |
| :--- | :--- | :--- | :--- |
| `5:5` | `00 — Cüraa UX Research Overview & Legend` | `x=0, y=0, w=2376, h=429` | — |
| `5:33` | `PHASE 01 — PROJECT DISCOVERY (Sections 01–04)` | `x=0, y=549, w=2392, h=1784` | — |
| `6:99` | `PHASE 02 — WEBSITE AUDIT (Sections 05–07)` | `x=0, y=2453, w=2730, h=3428` | 8 desktop & mobile captures (`original-*` & `redesign-*`) |
| `6:364` | `PHASE 03 — COMPETITOR RESEARCH (Sections 08–10)` | `x=0, y=6000, w=2722, h=2292` | 2 captures (`comp-wonderchef.png`, `comp-philips.png`) |
| `6:695` | `PHASE 04 — CUSTOMER QUALITATIVE RESEARCH (Sections 11–15)` | `x=0, y=8412, w=2800, h=2701` | — |
| `7:804` | `PHASE 05 — PROBLEM DEFINITION (Sections 16–18)` | `x=0, y=11240, w=3204, h=1552` | — |
| `7:908` | `PHASE 06 — INFORMATION ARCHITECTURE & USER FLOW (Sections 19–20)` | `x=0, y=12912, w=2088, h=1330` | — |
| `11:966` | `PHASE 07 (PART 1) — SECTION-WISE DESIGN DECISIONS (DD 01–11)` | `x=0, y=14360, w=3124, h=3734` | Editable low-fi wireframes included |

---

## Step 1 Next: Phase 07 (Part 2 — DD 12 to DD 22)

Run via `use_figma` on `nbImtBn4mmgvvDtt3L18v3` (`y = 18220`):

```javascript
await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" })
]);

function rgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255
  };
}

function addText(parent, x, y, w, str, opts = {}) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style: opts.style || "Regular" };
  t.fontSize = opts.size || 13;
  t.characters = str;
  t.fills = [{ type: "SOLID", color: rgb(opts.color || "#1C1C1C") }];
  t.textAlignHorizontal = opts.align || "LEFT";
  t.textAutoResize = "HEIGHT";
  t.resize(w, 20);
  t.x = x;
  t.y = y;
  parent.appendChild(t);
  return t;
}

function addBox(parent, x, y, w, minH, str, opts = {}) {
  const s = figma.createShapeWithText();
  s.shapeType = "ROUNDED_RECTANGLE";
  s.fills = [{ type: "SOLID", color: rgb(opts.fill || "#FFFFFF") }];
  s.strokes = opts.stroke === null ? [] : [{ type: "SOLID", color: rgb(opts.stroke || "#D4D4D8") }];
  s.strokeWeight = opts.strokeWeight || 1;
  s.x = x;
  s.y = y;
  parent.appendChild(s);

  const padX = 16;
  const padY = 14;
  let actualH = minH || 48;
  if (str && str.length > 0) {
    const t = addText(parent, x + padX, y + padY, w - padX * 2, str, {
      style: opts.style || "Regular",
      size: opts.size || 12.5,
      color: opts.textColor || "#1C1C1C",
      align: opts.align || "LEFT"
    });
    actualH = Math.max(actualH, Math.ceil(t.height + padY * 2));
  }
  s.resize(w, actualH);
  return { box: s, y, height: actualH };
}

function addWfBox(parent, x, y, w, h, str, opts = {}) {
  const s = figma.createShapeWithText();
  s.shapeType = "ROUNDED_RECTANGLE";
  s.fills = [{ type: "SOLID", color: rgb(opts.fill || "#FFFFFF") }];
  s.strokes = [{ type: "SOLID", color: rgb(opts.stroke || "#141414") }];
  s.strokeWeight = opts.strokeWeight || 1;
  if (opts.dashed) s.dashPattern = [4, 4];
  s.x = x;
  s.y = y;
  s.resize(w, h);
  parent.appendChild(s);

  if (str) {
    const t = addText(parent, x + 8, y + 6, w - 16, str, {
      style: opts.style || "Medium",
      size: opts.size || 10.5,
      color: opts.textColor || "#141414",
      align: opts.align || "CENTER"
    });
    if (t.height + 10 < h) {
      t.y = y + Math.round((h - t.height) / 2);
    }
  }
  return s;
}

function fitSection(sec, padBottom = 64, padRight = 64) {
  let maxX = 0, maxY = 0;
  for (const c of sec.children) {
    maxX = Math.max(maxX, c.x + c.width);
    maxY = Math.max(maxY, c.y + c.height);
  }
  sec.resizeWithoutConstraints(Math.max(1200, maxX + padRight), Math.max(400, maxY + padBottom));
}

const p7b = figma.createSection();
p7b.name = "PHASE 07 (PART 2) — SECTION-WISE DESIGN DECISIONS (DD 12–22)";
p7b.fills = [{ type: "SOLID", color: rgb("#F8F8F5") }];
p7b.x = 0;
p7b.y = 18220;
figma.currentPage.appendChild(p7b);

addText(p7b, 48, 44, 2400, "PHASE 07 (PART 2) — DETAILED DESIGN DECISIONS (DD 12 TO DD 22)", { style: "Bold", size: 28, color: "#1C1C1C" });
addText(p7b, 48, 86, 2600, "Cleaning, Chef Expertise, Cüraa Model Comparison, Box Contents, Technical Specs, Filterable Reviews, Warranty, FAQs, Mobile Sticky ATC, Footer & Overall Experience", { style: "Regular", size: 15, color: "#666666" });

const decisions2 = [
  {
    id: "DD 12", title: "Cleaning and Maintenance",
    ab: "A. ORIGINAL SITE: Cleaning buried inside collapsed FAQ #8 (dishwasher safe?); zero visible gasket or motor-base care guide.\n\nB. CURRENT REDESIGN: Same single FAQ #8 (V2FaqSection) mentioning 15s pulse clean — easy to miss unless expanded.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: No visible cleaning strip; buyers worried about thick chutney/batter under seals must hunt in FAQs.\n• Hypothesis: Surfacing Cüraa's detachable blade base & 15s pulse clean turns a major category fear (scrubbing fixed mixie blades) into a win.\n\nD. EVIDENCE: EV-01 (Wonderchef food trap), EV-07 (fixed blade scrubbing), EV-09 (Cüraa buyer Geeta Sapra praising easier cleaning).",
    ef: "E. PROPOSED CHANGES: Add compact 3-card Cleaning & Care strip right below How to Use: (1) 15s Warm-Water Self-Clean Pulse; (2) Detachable Blade & Gasket Drying (dry flat before re-seating); (3) Top-Rack Dishwasher Safe Jars/Lids + Wipe Base Only.\n\nG. HI-FI CONCEPT: #FFFFFF strip with 3 flat #F8F6F2 bordered cards (1px #E5E5E5), #FF003C step badges, 14px General Sans.",
    hijl: "H. RATIONALE: Contrasts Cüraa detachable blades vs fixed mixies while teaching gasket care.  |  I. UX PRINCIPLES: Heuristic #5 (Error Prevention) & #10.\nJ. CUSTOMER BENEFIT: Sees <30s daily cleanup effort & prevents odour/seepage.  |  K. BUSINESS BENEFIT: Cuts gasket-leak claims & boosts advantage.\nL. VALIDATION: Probe: 'How confident do you feel cleaning after making thick chutney?'",
    wfType: "cleaning"
  },
  {
    id: "DD 13", title: "Chef Expertise (Chef Sanjyot Keer)",
    ab: "A. ORIGINAL SITE: Chef Sanjyot Keer shown in 2 hero thumbs and small Footer portrait/bio.\n\nB. CURRENT REDESIGN: Expanded into 1,095px ChefStory section ('from a chef's kitchen, To yours.') with 700px cutout, quote, '3 Lakh+' & '100%' stats + giant watermark.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: Purely decorative endorsement ('100% Chef-first engineering') without practical cooking problem-solving; household claim conflicts ('3 Lakh+' in ChefStory vs '400K+ Homes' in V2TrustBanner); giant faint 'MADE WITH PURPOSE.' watermark.\n\nD. EVIDENCE: EV-08 (YFL/Sanjyot Keer YouTube trust), EV-09 (buyer mentions), ChefStory vs TrustBanner audit.",
    ef: "E. PROPOSED CHANGES: Keep #F8F6F2 editorial portrait & verified quote. Remove faint watermark; unify one verified household metric; replace generic '100%' stat with Chef's Practical Kitchen Notes (why 45s Smart Blend & 700ml wet jar were engineered + Watch Chef Demo link).\n\nG. HI-FI CONCEPT: #F8F6F2 editorial spread, #FF003C 2px quote rule, Clash Display 'To yours.', zero background watermarks.",
    hijl: "H. RATIONALE: Converts celebrity portrait into tangible culinary engineering credibility.  |  I. UX PRINCIPLES: Authority Principle, Minimalist Restraint.\nJ. CUSTOMER BENEFIT: Understands practical recipe reasoning behind presets & jar sizes.  |  K. BUSINESS BENEFIT: Authentic differentiation vs generic brands.\nL. VALIDATION: Probe: 'Does this chef section increase your trust in performance? Why?'",
    wfType: "chef"
  },
  {
    id: "DD 14", title: "Product Comparison (Verified Cüraa Catalog)",
    ab: "A. ORIGINAL SITE: No comparison table; hero thumb #5 has unreadable dark graphic vs unnamed competitors with ticks/crosses.\n\nB. CURRENT REDESIGN: No comparison section; same small dark graphic left in hero thumbnail #5.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: Shoppers cannot easily compare BlendLabPro 2.0 (1200W, ₹5,699) vs BlendLab (400W + stainless dry jar, ~₹3,399–₹4,499) vs ChopLab Pro (300W chopper).\n• Hypothesis: Dry-masala or budget buyers either hesitate or buy BlendLabPro 2.0 with wrong expectations.\n\nD. EVIDENCE: EV-05, EV-08 (Cüraa BlendLab steel jar praised for dry spices), navigation.ts catalog, Ninja comparison.",
    ef: "E. PROPOSED CHANGES: Add factual 3-product Cüraa comparison using strictly verified catalog specs (motor, RPM, jar materials, controls, dry-spice suitability, price — verify live BlendLab 400W store price before launch) with highlighted current product column.\n\nG. HI-FI CONCEPT: #FFFFFF 4-column architectural table; active BlendLabPro 2.0 col has 2px #FF003C top rule & #F8F6F2 tint.",
    hijl: "H. RATIONALE: Honest self-selection helps shoppers pick the right Cüraa model instead of bouncing to Wonderchef/Philips.  |  I. UX PRINCIPLES: Hick's Law, NN/g Tables.\nJ. CUSTOMER BENEFIT: Instant clarity between 1200W wet extraction & 400W dry steel versatility.  |  K. BUSINESS BENEFIT: Reduces expectation returns & aids cross-sell.\nL. VALIDATION: Task: 'Which Cüraa model should you pick for daily dry whole turmeric?'",
    wfType: "compare"
  },
  {
    id: "DD 15", title: "What's in the Box",
    ab: "A. ORIGINAL SITE: Text list buried inside collapsed Hero Details + small hero thumb #7.\n\nB. CURRENT REDESIGN: Same collapsed list in V2ProductHero Details; V2SpecsSection box grid is unused; product.ts vs V2ProductHero item lists differ.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: Scrollers past the Hero never see a clear labelled kit layout; product.ts says '2 Sip Lids + Recipe Book' while V2ProductHero & live store list '1x Base, 1x 1000ml, 1x 700ml, 2x Blade Lids, 1x Sipper, 1x Storage, 1x Spatula, 1x Manual'.\n\nD. EVIDENCE: EV-04 (accessory clarity), EV-11 (Baymard completeness), NutriBullet 12-pc benchmark.",
    ef: "E. PROPOSED CHANGES: Reconcile data to match physical kit (live 8-item inventory); add a 12-col What's in the Box showcase pairing verified layflat photo with numbered 01–08 item breakdown and 1-line purpose.\n\nG. HI-FI CONCEPT: #F8F6F2 container, #FFFFFF photo card + clean numbered rows (1px #E5E5E5 dividers, #FF003C indices).",
    hijl: "H. RATIONALE: Visual kit proof reinforces ₹5,699 value and confirms whether extra blade lids are included.  |  I. UX PRINCIPLES: Recognition over Recall.\nJ. CUSTOMER BENEFIT: Zero uncertainty about what arrives in the parcel.  |  K. BUSINESS BENEFIT: Boosts perceived value; cuts 'extra lid?' chats.\nL. VALIDATION: Comprehension check: 'How many jars, blade lids & sipper lids come included?'",
    wfType: "box"
  },
  {
    id: "DD 16", title: "Technical Specifications & Exploded View",
    ab: "A. ORIGINAL SITE: Specs split across dimension graphic (2.8 kg, ABS, 15.5 x 38.0 cm) and Hero Details.\n\nB. CURRENT REDESIGN: ProductExplodedView lists only 6 items (omits dimensions, weight, voltage, interlock); #specs anchor broken; product.ts weight 3.85kg vs live 2.8kg.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: Dimensions, weight & voltage missing on main page; broken #specs jump links; 2.8 kg (live site) vs 3.85 kg (product.ts) and 38.0 vs 38.5 cm conflict.\n\nD. EVIDENCE: EV-13 (Baymard: 64% fail spec sheet UX; grouped tables perform best), original-desktop-scroll-3.png.",
    ef: "E. PROPOSED CHANGES: Standardise to verified live specs (2.8 kg, 15.5x15.5x38 cm, 1200W, 22,000 RPM, 220-240V); add id='specs' with scroll-mt-20; organise into 3 expandable groups (Performance | Jars & Build | Safety & Dimensions) + Manual PDF link.\n\nG. HI-FI CONCEPT: #FFFFFF / #F8F6F2 split section with clean 1px rows, #52525B labels, #141414 Semibold values.",
    hijl: "H. RATIONALE: Grouping specs with physical dimensions helps cabinet-fit checks without overwhelming casual shoppers.  |  I. UX PRINCIPLES: Miller's Law, Baymard Spec Scannability.\nJ. CUSTOMER BENEFIT: Confirms 38cm clearance & 2.8kg heft quickly.  |  K. BUSINESS BENEFIT: Cuts pre-sale spec questions.\nL. VALIDATION: Task: 'Check if it fits under a 40cm shelf & find motor winding material.'",
    wfType: "specs"
  },
  {
    id: "DD 17", title: "Customer Reviews & Photo Gallery",
    ab: "A. ORIGINAL SITE: '5,000+ Reviews' heading above 4.9/5 summary with clickable 5★(104)/4★(2) bars, photo filter & paginated 3-col grid.\n\nB. CURRENT REDESIGN: V2ReviewsSection uses 2 horizontal GSAP scroll-scrubbed marquee rows ('from real Kitchens.'); removed filters & photo traversal.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: Moving marquee shifts horizontally while scrolling vertically (hard to read, clips cards); no 5★–1★ filter bars; no Prev/Next photo gallery traversal; 5.0 Hero vs 4.9 Reviews vs '5,000+' mismatch; altered local text on 1 review (Mamta Bhupatkar) must stay 100% genuine.\n\nD. EVIDENCE: EV-09 (real Cüraa owners), EV-13 (Baymard: 65% fail distribution UX; photo traversal needed).",
    ef: "E. PROPOSED CHANGES: Remove scroll-scrubbed marquee completely. Build static 12-col editorial reviews: Left 4 cols = 4.9/5 (106 Genuine Verified Reviews), clickable 5★–1★ bars & Customer Photos gallery strip; Right 8 cols = All / With Photos / Topic filters + unaltered buyer cards + accessible Prev/Next/Esc lightbox.\n\nG. HI-FI CONCEPT: #F8F6F2 section, #FFFFFF 1px #E5E5E5 review cards, #FF003C distribution fill & star icons.",
    hijl: "H. RATIONALE: Applies Baymard's empirical review-filtering standard while keeping 100% authentic, unedited buyer feedback.  |  I. UX PRINCIPLES: Heuristic #3 (User Control), Baymard Reviews.\nJ. CUSTOMER BENEFIT: Reads and filters photo/4★ reviews comfortably at own pace.  |  K. BUSINESS BENEFIT: Stronger social-proof authenticity.\nL. VALIDATION: Task: 'Filter reviews with photos or 4★ ratings and check cleaning feedback.'",
    wfType: "reviews"
  },
  {
    id: "DD 18", title: "Warranty & Customer Support",
    ab: "A. ORIGINAL SITE: '2 Year Warranty' hero badge, extended warranty addon, trust grid & Mumbai footer contact (Mon-Sun 10AM-6PM).\n\nB. CURRENT REDESIGN: V2TrustBanner (4 pillars: 100% Authentic, 400K+ Homes, Care, Easy Returns) + V2Header dropdown + Footer contacts.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: Standard warranty conflicts (1-Yr in product.ts vs 2-Yr on live site); no clear separation of Covered Motor/Electronics vs Wear Gaskets/Blades/Jars; 'Read policy' & 'Warranty Registration' point to dead #specs; 3 conflicting support hours across components.\n\nD. EVIDENCE: EV-04 (NutriBullet exclusions), EV-06 (Kuvings service clarity), codebase audit.",
    ef: "E. PROPOSED CHANGES: Unify verified 2-Yr Standard Warranty, Mon-Sun 10AM-6PM IST, support@curaahome.com, +91 86554 78726. Add explicit Coverage vs Exclusions summary card, real Registration link & Spare Parts pathway.\n\nG. HI-FI CONCEPT: #F8F6F2 zone with #FFFFFF 2-column border card (1px #E5E5E5), #FF003C headings & 44px+ action links.",
    hijl: "H. RATIONALE: Honest exclusions + spare gasket visibility remove post-purchase warranty anxiety.  |  I. UX PRINCIPLES: Trust Transparency, Error Prevention.\nJ. CUSTOMER BENEFIT: Knows motor coverage vs gasket replacement upfront.  |  K. BUSINESS BENEFIT: Fewer warranty disputes.\nL. VALIDATION: Probe: 'How would you claim warranty or buy a spare gasket in Year 2?'",
    wfType: "warranty"
  },
  {
    id: "DD 19", title: "FAQs (Reconciled & Research-Driven)",
    ab: "A. ORIGINAL SITE: 13 accordion FAQs including dry spices, noise, idli batter, run time, Tritan, dishwasher & 'More details'.\n\nB. CURRENT REDESIGN: V2FaqSection ('Good questions. Real answers.') styled cleanly, keeping the same 13 questions + WhatsApp/Email buttons.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: FAQ #12 ('Yes, black pepper, roasted cumin...') CONTRADICTS Hero Details & live site ('Avoid dry spices'); FAQ #13 is vague 'More details.'; missing gasket cleaning, leakage prevention & spare parts FAQs; email mismatch (care@ vs support@).\n\nD. EVIDENCE: EV-01–EV-05, EV-10 (dry-spice contradiction), V2FaqSection.tsx audit (L79–89).",
    ef: "E. PROPOSED CHANGES: Fix FAQ #12 honestly (wet blending/batters focus; link BlendLab 400W steel jar for daily dry masalas); replace 'More details.' with gasket hygiene, delivery/returns & spare parts FAQs; unify email to support@curaahome.com; add optional topic tabs + labelled WhatsApp/Email 44px buttons.\n\nG. HI-FI CONCEPT: #F8F6F2 ground, #FFFFFF 1px #E5E5E5 accordions (max-w 980px), 44px+ row triggers.",
    hijl: "H. RATIONALE: Eliminates critical contradiction and turns FAQs into an honest objection-resolution hub.  |  I. UX PRINCIPLES: Heuristic #4 (Consistency) & #10 (Help).\nJ. CUSTOMER BENEFIT: Clear truth on masala limits, spare parts & returns.  |  K. BUSINESS BENEFIT: Lower returns & support load.\nL. VALIDATION: Task: 'Check dry-spice support & how to buy replacement gaskets.'",
    wfType: "faq"
  },
  {
    id: "DD 20", title: "Sticky Mobile Add to Cart",
    ab: "A. ORIGINAL SITE: Fixed mobile bottom bar with Buy Now + Add to Cart (40px height).\n\nB. CURRENT REDESIGN: V2StickyNav fixed bottom bar appears after scrollY > 650px showing 'BlendLab Pro 2.0 · ₹5,699 · Add to Cart'.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed BUGS: Sticky bar ignores Hero variant (Grey) & extended warranty price (always shows ₹5,699); V2Page onQuickBuy only opens CartDrawer WITHOUT adding the selected Hero item; scrollY > 650 overlaps while mobile Hero CTA is still visible.\n\nD. EVIDENCE: EV-12 (Baymard mobile sticky bar), V2Page.tsx (L43–45) & V2StickyNav.tsx (L108–127) audit.",
    ef: "E. PROPOSED CHANGES: Trigger via IntersectionObserver only when Hero CTAs exit viewport; sync live selectedVariant, quantity & totalPrice into sticky bar and actually add that item when tapped; show colour indicator dot ('● Red · ₹5,699'); ensure pb-24 Footer clearance.\n\nG. HI-FI CONCEPT: #FFFFFF bar (border-t #E5E5E5), 12px variant dot, bold price, 48px #FF003C Add to Cart.",
    hijl: "H. RATIONALE: Fixes real state-desync bug and prevents double-CTA collision on 390px screens.  |  I. UX PRINCIPLES: Recognition over Recall, Fitts's Law (48px).\nJ. CUSTOMER BENEFIT: One-thumb cart addition reflecting chosen colour/warranty from anywhere.  |  K. BUSINESS BENEFIT: Prevents wrong-variant orders.\nL. VALIDATION: Mobile test: select Grey in Hero -> scroll to FAQs -> tap sticky ATC -> verify Grey in drawer.",
    wfType: "sticky"
  },
  {
    id: "DD 21", title: "Footer Architecture & Legal Links",
    ab: "A. ORIGINAL SITE: #3B3B3B 831px footer with contact info, Mumbai address, Chef bio & 10+ working policy/manual links.\n\nB. CURRENT REDESIGN: V2MarqueeFooter (1,370px!) with red marquee + #0D0D0D dark grid, glowing blur blobs, 'SYS.ARCH // MUMBAI DESIGN LABS', spinning badge & dead #v2 links.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: 1,370px height is bloated; glowing blurs & animate-ping dots break Zero-Cliché rules; 'SYS.ARCH' clashes with culinary tone; Privacy/Terms/Shipping link to '#v2' (dead); Return Policy & User Manuals missing; lacks mobile pb-24 sticky-bar clearance.\n\nD. EVIDENCE: V2MarqueeFooter audit (L39–141, 213–285), original-full-text.txt, AGENTS.md Visual Rules.",
    ef: "E. PROPOSED CHANGES: Keep #FF003C marquee (hover/reduced-motion pause) + clean #141414 4-col footer (~700px height); remove 'SYS.ARCH', blur blobs & animate-ping; restore working Warranty/Return/Shipping/Privacy/Manual links + verified Mon-Sun 10AM-6PM Mumbai contact; add mobile pb-24.\n\nG. HI-FI CONCEPT: #141414 flat architectural footer, 1px #27272A borders, #A1A1AA links (>7:1 contrast on dark), 44px targets.",
    hijl: "H. RATIONALE: Cuts vertical bloat in half, removes SaaS/tech clichés & restores D2C legal/manual access.  |  I. UX PRINCIPLES: Consistency, WCAG Contrast.\nJ. CUSTOMER BENEFIT: Easy access to manuals, warranty registration & phone support.  |  K. BUSINESS BENEFIT: Storefront compliance & lower support effort.\nL. VALIDATION: Automated dead-link scan (zero #v2/#specs anchors) + mobile footer clearance check.",
    wfType: "footer"
  },
  {
    id: "DD 22", title: "Overall Page Experience & Macro Rhythm",
    ab: "A. ORIGINAL SITE: 11,075px desktop (9,092px mobile) — strong Hero buy-box + filterable reviews + FAQs, weakened by 10 flat graphic banners (only 2 headings) & 65 tiny mobile targets.\n\nB. CURRENT REDESIGN: 18,756px desktop (13,712px mobile) — sharp Hero, ChefStory & Video polish, hurt by 69% bloat, 3 redundant GSAP chapters, 5 broken images, dry-spice conflict & 57 tiny targets.",
    cd: "C. IDENTIFIED ISSUES:\n• Observed: Aesthetic upgrades were layered over disconnected story modules instead of a unified end-to-end decision sequence; 6 off-white hex drifts; tailwind typography config override (Instrument Sans vs Clash Display/General Sans).\n\nD. EVIDENCE: Combined site-audit.json, EV-01 to EV-13, Sections 05–18.",
    ef: "E. PROPOSED CHANGES: Consolidate into 17-section IA (~9,000–10,500px target desktop height); enforce one canonical product.ts source of truth (no dry-spice or 2.8kg/2-Yr contradictions); restore Clash Display + General Sans config; fix all broken media & mobile 44px+ targets.\n\nG. HI-FI CONCEPT: Disciplined visual cadence alternating #FFFFFF (inspection/specs/videos) & #F8F6F2 (benefits/cooking/chef/reviews/FAQs) anchored by #141414 & #FF003C.",
    hijl: "H. RATIONALE: Every section earns its height by resolving a concrete buyer need in sequence.  |  I. UX PRINCIPLES: Progressive Disclosure, Coherence, Reduced Motion.\nJ. CUSTOMER BENEFIT: Faster, clearer, more trustworthy buying journey on phone & desktop.  |  K. BUSINESS BENEFIT: Aligns visual prestige with D2C conversion fundamentals.\nL. VALIDATION: Full Section 26 qualitative usability study + Playwright 0-error DOM/a11y/tap verification.",
    wfType: "macro"
  }
];

function drawWf2(parent, type, x, y, w, h) {
  addBox(parent, x, y, w, h, "", { fill: "#F0F0F0", stroke: "#CCCCCC" });
  addText(parent, x + 12, y + 10, w - 24, "F. EDITABLE LOW-FI WIREFRAME", { style: "Bold", size: 11, color: "#666666" });
  const wy = y + 32, ww = w - 24, wx = x + 12;

  if (type === "cleaning") {
    const cw = Math.floor((ww - 16) / 3);
    ["1. 15s SELF-CLEAN\nWarm water + soap\npulse on base.", "2. RINSE & DRY SEAL\nDetachable blade;\ndry gasket flat.", "3. TOP-RACK SAFE\nJars/lids dishwasher;\nwipe base damp."].forEach((t, i) => {
      addWfBox(parent, wx + i * (cw + 8), wy + 10, cw, 126, t, { fill: "#F8F6F2", stroke: "#141414", size: 10 });
    });
  } else if (type === "chef") {
    addWfBox(parent, wx, wy, Math.round(ww * 0.36), 144, "[Chef Sanjyot Keer\nPortrait Cutout]\n(No watermark)", { fill: "#F8F6F2", size: 10 });
    addWfBox(parent, wx + Math.round(ww * 0.36) + 10, wy, ww - Math.round(ww * 0.36) - 10, 144, "from a chef's kitchen, To yours.\n\"Commercial-grade wet blending...\"\nPractical Notes:\n• 45s Smart Blend tuned for dal batters\n• [▶ Watch Chef Demo Reel]", { fill: "#FFFFFF", align: "LEFT", size: 10 });
  } else if (type === "compare") {
    const cw = Math.floor((ww - 18) / 4);
    ["FEATURE\nBest For\nMotor\nJars\nDry Spice", "BlendLabPro 2.0\nBatters & Ice\n1200W Copper\n1000+700 Tritan\nAvoid (Wet)", "BlendLab\nLight + Masala\n400W Copper\n3 Jars (+Steel)\nSupported", "ChopLab Pro\nVeg Chopping\n300W Copper\n900ml Bowl\nN/A Chopper"].forEach((t, i) => {
      addWfBox(parent, wx + i * (cw + 6), wy + 4, cw, 138, t, { fill: i === 1 ? "#FFE5E5" : "#FFFFFF", stroke: i === 1 ? "#FF003C" : "#141414", size: 9.5 });
    });
  } else if (type === "box") {
    addWfBox(parent, wx, wy, Math.round(ww * 0.44), 144, "[Clean Component Kit\nLayflat Studio Photo]\n8 Verified Pieces", { fill: "#FFFFFF", size: 10 });
    addWfBox(parent, wx + Math.round(ww * 0.44) + 10, wy, ww - Math.round(ww * 0.44) - 10, 144, "01 1200W Power Base (x1)\n02 1000ml Tall + 03 700ml Jars\n04 6-Leaf Blade Lids (x2)\n05 Sipper + 06 Storage Lid\n07 Spatula + 08 Manual/Warranty", { fill: "#F8F6F2", align: "LEFT", size: 10 });
  } else if (type === "specs") {
    addWfBox(parent, wx, wy, ww, 26, "Technical Specifications (id='specs')      [Download Manual PDF ->]", { fill: "#FFFFFF", align: "LEFT", size: 10 });
    addWfBox(parent, wx, wy + 32, Math.round(ww * 0.42), 112, "[Exploded Video\n+ Key Callouts]", { fill: "#141414", textColor: "#FFFFFF", size: 10 });
    addWfBox(parent, wx + Math.round(ww * 0.42) + 8, wy + 32, ww - Math.round(ww * 0.42) - 8, 112, "PERFORMANCE: 1200W | 22k RPM | Copper\nBUILD & JARS: SUS304 | 1000+700ml Tritan\nSIZE/WEIGHT: 15.5x15.5x38cm | 2.8 kg", { fill: "#F8F6F2", align: "LEFT", size: 9.5 });
  } else if (type === "reviews") {
    addWfBox(parent, wx, wy, Math.round(ww * 0.38), 144, "4.9 / 5.0 ★★★★★\n106 Verified Reviews\n5★ [======] 104\n4★ [=     ]   2\n[Photo Gallery Grid]", { fill: "#FFFFFF", align: "LEFT", size: 9.5 });
    addWfBox(parent, wx + Math.round(ww * 0.38) + 8, wy, ww - Math.round(ww * 0.38) - 8, 28, "[All] [With Photos] [5★] [4★] [Write]", { fill: "#F8F6F2", size: 9.5 });
    addWfBox(parent, wx + Math.round(ww * 0.38) + 8, wy + 34, ww - Math.round(ww * 0.38) - 8, 110, "Static Unaltered Cards (Zero Marquee!):\n\"Easier to clean after daily cooking\" — Geeta\n\"Silky smooth texture...\" — Pravin [+Photo]\n[Load More Verified Reviews]", { fill: "#FFFFFF", align: "LEFT", size: 9.5 });
  } else if (type === "warranty") {
    addWfBox(parent, wx, wy, ww, 30, "[100% Authentic]  [3L+ Homes]  [Care Delivery]  [7-Day Returns]", { fill: "#FFFFFF", size: 10 });
    const hw = Math.floor((ww - 8) / 2);
    addWfBox(parent, wx, wy + 36, hw, 108, "2-Yr Standard (Free)\nCovers: Motor & LED electronics\nExcludes: Drops, gaskets, wear", { fill: "#F8F6F2", align: "LEFT", size: 10 });
    addWfBox(parent, wx + hw + 8, wy + 36, hw, 108, "Service & Spares\nPan-India doorstep support\n[Register] [WhatsApp] [Spares]", { fill: "#E3F2E5", align: "LEFT", size: 10 });
  } else if (type === "faq") {
    addWfBox(parent, wx, wy, ww, 26, "Filters: [All]  [Usage & Cooking]  [Cleaning]  [Warranty & Delivery]", { fill: "#FFFFFF", size: 10 });
    addWfBox(parent, wx, wy + 32, ww, 52, "[-] Can I grind dry spices?  -> Wet/soaked focus; try BlendLab steel jar for dry masala.", { fill: "#FFF1CC", align: "LEFT", size: 10 });
    addWfBox(parent, wx, wy + 88, ww, 26, "[+] How to clean under gasket & prevent leaks? (44px+ row)", { fill: "#FFFFFF", align: "LEFT", size: 10 });
    addWfBox(parent, wx, wy + 118, ww, 28, "Still need help? [Chat on WhatsApp 44px]  [support@curaahome.com]", { fill: "#E3F2E5", size: 10 });
  } else if (type === "sticky") {
    addWfBox(parent, wx + 60, wy + 4, ww - 120, 72, "Scrolled Mobile PDP (390px) — Triggered ONLY via IntersectionObserver\nwhen Hero CTAs exit viewport (zero duplicate dual-CTA overlap)", { fill: "#FFFFFF", dashed: true, size: 10 });
    addWfBox(parent, wx + 60, wy + 86, ww - 120, 56, "● Slate Grey (Live Hero State) · ₹5,699      [ Add to Cart (48px) ]", { fill: "#FF003C", stroke: "#FF003C", textColor: "#FFFFFF", size: 11 });
  } else if (type === "footer") {
    addWfBox(parent, wx, wy, ww, 24, "RED MARQUEE: REAL COOKING · REAL TOOLS · BUILT FOR INDIAN KITCHENS", { fill: "#FF003C", stroke: "#FF003C", textColor: "#FFFFFF", size: 9.5 });
    addWfBox(parent, wx, wy + 30, ww, 88, "Brand & Social | Shop & Manuals | Care (Mon-Sun 10-6) | Policies (7d Return/2Yr)\n[Zero glowing blobs / Zero SYS.ARCH / All real links wired]    [Top ^]", { fill: "#141414", textColor: "#FFFFFF", size: 10 });
    addWfBox(parent, wx, wy + 122, ww, 24, "Mobile pb-24 clearance above sticky bar · © Mojojojo Creators Pvt. Ltd.", { fill: "#FFFFFF", size: 9.5 });
  } else if (type === "macro") {
    addWfBox(parent, wx, wy, ww, 144, "17-SECTION ARCHITECTURE (~9,000–10,500px Desktop vs 18,756px current):\n[01 Header] -> [02 Hero+Scale] -> [03 4-Pillar Benefits] -> [04 Sticky Nav]\n-> [05 Recipes] -> [06 Video Tests] -> [07 Motor/Modes] -> [08 Jars/Blades]\n-> [09 How-To] -> [10 Cleaning] -> [11 Chef] -> [12 Compare] -> [13 Box]\n-> [14 Specs] -> [15 Reviews] -> [16 Warranty/FAQ] -> [17 Footer]", { fill: "#F8F6F2", stroke: "#141414", size: 10 });
  }
}

const cardW = 1480, colGap = 56, rowGap = 48;
let curY = 140;

for (let idx = 0; idx < decisions2.length; idx += 2) {
  const rowItems = decisions2.slice(idx, idx + 2);
  let rowMaxH = 0;

  for (let c = 0; c < rowItems.length; c++) {
    const dd = rowItems[c];
    const cx = 48 + c * (cardW + colGap);
    const pad = 20;
    const leftW = Math.floor((cardW - pad * 3) / 2);
    const rightW = cardW - pad * 3 - leftW;
    const rx = cx + pad * 2 + leftW;

    const bg = figma.createShapeWithText();
    bg.shapeType = "ROUNDED_RECTANGLE";
    bg.fills = [{ type: "SOLID", color: rgb("#FFFFFF") }];
    bg.strokes = [{ type: "SOLID", color: rgb("#D4D4D8") }];
    bg.strokeWeight = 1.5;
    bg.x = cx;
    bg.y = curY;
    p7b.appendChild(bg);

    const hdr = addBox(p7b, cx, curY, cardW, 48, `${dd.id}: ${dd.title.toUpperCase()}`, { fill: "#141414", textColor: "#FFFFFF", stroke: "#141414", style: "Bold", size: 15 });
    let ly = curY + hdr.height + 16;
    let ry = curY + hdr.height + 16;

    const abBox = addBox(p7b, cx + pad, ly, leftW, 130, dd.ab, { fill: "#F0F0F0", stroke: "#D4D4D8", size: 12 });
    ly += abBox.height + 14;

    const cdBox = addBox(p7b, cx + pad, ly, leftW, 150, dd.cd, { fill: "#FFE5E5", stroke: "#FCA5A5", size: 12 });
    ly += cdBox.height + 14;

    const wfH = 192;
    drawWf2(p7b, dd.wfType, rx, ry, rightW, wfH);
    ry += wfH + 14;

    const efBox = addBox(p7b, rx, ry, rightW, 145, dd.ef, { fill: "#E3F2E5", stroke: "#86EFAC", size: 12 });
    ry += efBox.height + 14;

    const fullBotY = Math.max(ly, ry);
    const hiBox = addBox(p7b, cx + pad, fullBotY, cardW - pad * 2, 100, dd.hijl, { fill: "#EDE5FA", stroke: "#C4B5FD", size: 12 });

    const totalH = (hiBox.y + hiBox.height) - curY + 20;
    bg.resize(cardW, totalH);
    rowMaxH = Math.max(rowMaxH, totalH);
  }
  curY += rowMaxH + rowGap;
}

fitSection(p7b, 60, 60);
return {
  id: p7b.id,
  name: p7b.name,
  bounds: { x: Math.round(p7b.x), y: Math.round(p7b.y), w: Math.round(p7b.width), h: Math.round(p7b.height) },
  childCount: p7b.children.length
};
```

---

## Step 2 Next: Phases 08, 09, 10 & Source Library

After running Step 1, note `p7b.bounds.y + p7b.bounds.h + 120` (around `y = 22100`) and run this final `use_figma` script to create Phases 08, 09, 10, Source Library, and inspect all sections for zero overlap:

```javascript
await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" })
]);

function rgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255
  };
}

function addText(parent, x, y, w, str, opts = {}) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style: opts.style || "Regular" };
  t.fontSize = opts.size || 13;
  t.characters = str;
  t.fills = [{ type: "SOLID", color: rgb(opts.color || "#1C1C1C") }];
  t.textAlignHorizontal = opts.align || "LEFT";
  t.textAutoResize = "HEIGHT";
  t.resize(w, 20);
  t.x = x;
  t.y = y;
  parent.appendChild(t);
  return t;
}

function addBox(parent, x, y, w, minH, str, opts = {}) {
  const s = figma.createShapeWithText();
  s.shapeType = "ROUNDED_RECTANGLE";
  s.fills = [{ type: "SOLID", color: rgb(opts.fill || "#FFFFFF") }];
  s.strokes = opts.stroke === null ? [] : [{ type: "SOLID", color: rgb(opts.stroke || "#D4D4D8") }];
  s.strokeWeight = opts.strokeWeight || 1;
  s.x = x;
  s.y = y;
  parent.appendChild(s);
  const padX = 16, padY = 14;
  let actualH = minH || 48;
  if (str) {
    const t = addText(parent, x + padX, y + padY, w - padX * 2, str, {
      style: opts.style || "Regular",
      size: opts.size || 12.5,
      color: opts.textColor || "#1C1C1C",
      align: opts.align || "LEFT"
    });
    actualH = Math.max(actualH, Math.ceil(t.height + padY * 2));
  }
  s.resize(w, actualH);
  return { box: s, y, height: actualH };
}

function addTableNode(parent, x, y, rows, colWidths, headerBg = "#141414") {
  const tbl = figma.createTable(rows.length, rows[0].length);
  tbl.x = x;
  tbl.y = y;
  parent.appendChild(tbl);
  for (let c = 0; c < colWidths.length; c++) {
    tbl.resizeColumn(c, colWidths[c]);
  }
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      const cell = tbl.cellAt(r, c);
      cell.text.fontName = { family: "Inter", style: r === 0 ? "Bold" : "Regular" };
      cell.text.fontSize = r === 0 ? 12.5 : 12;
      cell.text.characters = rows[r][c];
      cell.text.fills = [{ type: "SOLID", color: rgb(r === 0 ? "#FFFFFF" : "#1C1C1C") }];
      cell.fills = [{ type: "SOLID", color: rgb(r === 0 ? headerBg : (r % 2 === 0 ? "#FFFFFF" : "#F8F8F5")) }];
    }
  }
  return tbl;
}

function fitSection(sec, padBottom = 64, padRight = 64) {
  let maxX = 0, maxY = 0;
  for (const c of sec.children) {
    maxX = Math.max(maxX, c.x + c.width);
    maxY = Math.max(maxY, c.y + c.height);
  }
  sec.resizeWithoutConstraints(Math.max(1200, maxX + padRight), Math.max(400, maxY + padBottom));
}

// Compute safe Y below lowest existing section
let nextY = 0;
for (const n of figma.currentPage.children) nextY = Math.max(nextY, n.y + n.height);
nextY += 120;

// ===== PHASE 08 — VISUAL DESIGN RATIONALE =====
const p8 = figma.createSection();
p8.name = "PHASE 08 — VISUAL DESIGN RATIONALE (Sections 21–23)";
p8.fills = [{ type: "SOLID", color: rgb("#F8F8F5") }];
p8.x = 0; p8.y = nextY;
figma.currentPage.appendChild(p8);

addText(p8, 48, 44, 2400, "PHASE 08 — VISUAL DESIGN RATIONALE (SECTIONS 21–23)", { style: "Bold", size: 28 });
addText(p8, 48, 86, 2400, "Audited colour palette, typography discrepancy vs design system tokens, and tactical visual language standards.", { size: 15, color: "#666666" });

const swatches = [
  { hex: "#FF003C", name: "Brand Crimson", text: "#FFFFFF", desc: "Primary CTAs & active accents. White on #FF003C = 4.23:1 (passes AA large/bold >=14pt bold; use #C2002E or 16px+ Semibold)." },
  { hex: "#E60036", name: "Crimson Hover", text: "#FFFFFF", desc: "Button hover/pressed state. Standardise ad-hoc #D90033 onto #E60036 / #C2002E (>6.4:1 contrast)." },
  { hex: "#141414", name: "Carbon Black", text: "#FFFFFF", desc: "Primary headings, dark engineering canvas & footer. 18.5:1 on white. Consolidate #111/#080/#0D0D0D drift." },
  { hex: "#F8F6F2", name: "Warm Ivory", text: "#141414", desc: "Alternating editorial sections. Consolidate 6 current off-white drifts (#F6F4F0, #F7F5F1, #F7F3ED, #FAF8F5, #E4E0D1)." },
  { hex: "#FFFFFF", name: "Pure White", text: "#141414", desc: "Header, Hero gallery, cards, Cart Drawer — keeps product photography crisp and kitchen-clean." },
  { hex: "#52525B", name: "Zinc Body Muted", text: "#FFFFFF", desc: "Replace borderline #71717A on #F8F6F2 (4.48:1) with #52525B (7.1:1 AA/AAA). Reserve #A1A1AA for dark footers only." },
  { hex: "#E5E5E5", name: "Structural Border", text: "#141414", desc: "1px hairline dividers replacing heavy drop shadows & SaaS glassmorphism." },
  { hex: "#16834B", name: "Verified Green", text: "#FFFFFF", desc: "Savings badge & valid serviceable PIN state (4.81:1 contrast on white)." }
];
swatches.forEach((sw, i) => {
  const sx = 48 + (i % 4) * 660;
  const sy = 140 + Math.floor(i / 4) * 195;
  addBox(p8, sx, sy, 630, 175, "", { fill: "#FFFFFF", stroke: "#D4D4D8" });
  addBox(p8, sx + 14, sy + 14, 150, 145, `${sw.name}\n${sw.hex}`, { fill: sw.hex, textColor: sw.text, stroke: "#D4D4D8", style: "Bold", size: 13 });
  addText(p8, sx + 180, sy + 20, 434, sw.desc, { size: 12.5, color: "#1C1C1C" });
});

addBox(p8, 48, 550, 1320, 250, "SECTION 22: TYPOGRAPHY REALITY VS SYSTEM AUDIT\n• Intended (AGENTS.md & tokens.json): Headings = Clash Display (400–700); Body = General Sans (400–700).\n• Observed Live Website (tailwind.config.js): Every font class (font-display, font-clash, font-body) currently resolves to 'Instrument Sans'!\n• Type Scale Recommendations: Hero H1 44px desktop / 30–32px mobile; Editorial H2 tighten 126px down to 56–84px; Body 14–16px (LH 1.5–1.6); raise 10px–11px EMI/footer captions to 12px floor.\n• Fix: Reconcile tailwind.config.js so Clash Display + General Sans render genuinely (fonts already bundled in public/fonts/).", { fill: "#EDE5FA", stroke: "#C4B5FD", size: 12.5 });
addBox(p8, 1400, 550, 1258, 250, "SECTION 23: VISUAL LANGUAGE RATIONALE\n• Photography: Studio shots on clean stages, zero baked-in stickers, added 38.5cm countertop In-Scale photo.\n• Grid & Alignment: Unify varied container widths (1320/1360/1440/980px) to consistent max-w-[1320px] rails.\n• Radius & Surfaces: 0px bands, 6–8px controls/swatches, 12px cards — drop rounded-3xl pill clutter & glowing footer blurs.\n• Motion Restraint: 150–300ms UI transitions only; zero scroll-scrubbed marquees; honours prefers-reduced-motion.", { fill: "#E3F2E5", stroke: "#86EFAC", size: 12.5 });

fitSection(p8, 60, 60);
nextY = p8.y + p8.height + 120;

// ===== PHASE 09 — MOBILE & ACCESSIBILITY =====
const p9 = figma.createSection();
p9.name = "PHASE 09 — MOBILE UX STRATEGY & WCAG 2.2 AA AUDIT (Sections 24–25)";
p9.fills = [{ type: "SOLID", color: rgb("#F8F8F5") }];
p9.x = 0; p9.y = nextY;
figma.currentPage.appendChild(p9);

addText(p9, 48, 44, 2400, "PHASE 09 — MOBILE UX STRATEGY (390px) & ACCESSIBILITY EVALUATION", { style: "Bold", size: 28 });
addText(p9, 48, 86, 2400, "Touch-target audit (65 original / 57 redesign <44px), 3 editable mobile screen wireframes, and WCAG 2.2 AA findings vs fixes.", { size: 15, color: "#666666" });

addBox(p9, 48, 140, 1280, 320, "SECTION 24: MOBILE UX RECOMMENDATIONS (390px VIEWPORT)\n• Baseline: Original 9,092px (65 targets <44px) | Redesign 13,712px (57 targets <44px).\n1. Swipeable 1:1 gallery (max-h 340px on mobile) with 1/7 counter & 44px touch arrows + Video chip.\n2. Title, 4.9★, ₹5,699 price & 48x48px labelled Red/Grey swatches cleanly reachable above deep scroll.\n3. Upgrade every button/coupon/header icon/accordion trigger to >=44x44px hit boxes.\n4. State-synced IntersectionObserver Sticky Bar ('● Red · ₹5,699 + 48px Add to Cart').\n5. Collapsible Spec/FAQ categories & 2-col Comparison cutting mobile length ~45% (~7,000px target).", { fill: "#E3EDFF", stroke: "#93C5FD", size: 12.5 });

const mNames = [
  "MOBILE 390px — HERO\n[= 44p] [CÜRAA] [Q][Bag]\n[1:1 Swipeable Photo 1/7]\n[1][2][3 Scale][▶ Video]\n★ 4.9 | BlendLabPro 2.0\n₹5,699 (37% OFF)\n[Red 48p] [Grey 48p]\n[CURAABF10 Copy 44p]\n[-1+] [Add to Cart 48p]\n[PIN Check 44p]",
  "MOBILE 390px — JARS & COMPARE\nKnow Your Jars & Blades\n[1000ml Tall + Sip Lid]\n[700ml Short + Store Lid]\n-----------------------\nCompare Cüraa Blenders\nBlendLabPro vs BlendLab\n1200W | 400W\nTritan | +Steel Dry\n[Sticky ● Grey · ₹5,699 ATC]",
  "MOBILE 390px — REVIEWS & FAQ\n4.9 / 5.0 · 106 Verified\n[All][Photos][5★][4★] 44p\n[Customer Photo Strip >]\n\"Easier to clean\" - Geeta\n-----------------------\nGood questions.\n[-] Dry spices -> Wet guide\n[+] Gasket care (44p row)\n[WhatsApp 44p] [Email]"
];
mNames.forEach((txt, i) => {
  addBox(p9, 1360 + i * 430, 140, 400, 320, txt, { fill: "#FFFFFF", stroke: "#141414", strokeWeight: 2, size: 11.5 });
});

addTableNode(p9, 48, 490, [
  ["WCAG 2.2 AA Criterion", "Actual Observed Findings (Original & Redesign)", "Recommended Next-Iteration Fix"],
  ["1.4.3 Contrast (4.5:1)", "White on #FF003C = 4.23:1 fails tiny 10–13px labels; #A1A1AA step numbers on Ivory ~2.4:1; #71717A on Ivory 4.48:1.", "Use #52525B (7.1:1) on Ivory; #C2002E or >=14pt bold on red CTAs; #52525B step labels."],
  ["1.3.1 Heading Structure", "Redesign has 2x <h1> elements (Hero + Blending.); Original had only 2 HTML headings across 11,075px.", "Enforce strictly one <h1> (BlendLabPro 2.0) and sequential <h2> -> <h3> hierarchy."],
  ["1.1.1 / 1.4.5 Images of Text", "Redesign fixed alt text (0 missing vs 12 original), but FeatureStory rasters still bake headline text inside photos.", "Use clean photography + HTML text only."],
  ["2.1.1 / 2.4.7 Keyboard & Focus", "V2VideoGallery uses clickable <div> without semantic button; lightbox & menus lack Esc/focus trap.", "Use <button>, add Esc close, Prev/Next keyboard controls & focus return."],
  ["2.5.8 Target Size (>=44px)", "65 interactive controls <44px on Original mobile; 57 controls <44px on Redesign mobile (coupon 26px, header 40px).", "Enforce min-w-[44px] min-h-[44px] across all mobile buttons, links & checkboxes."],
  ["1.3.1 / 3.3.1 Forms & Errors", "Pincode input uses placeholder-only (no <label> or aria-live result announcement).", "Add <label> + aria-describedby & aria-live='polite' status feedback."],
  ["2.3.3 Reduced Motion / 4.1.2 ARIA", "Hero Details button omits aria-expanded; Footer animate-ping + Review marquee add motion distraction.", "Add aria-expanded/aria-controls on all disclosures; remove continuous marquee & ping."]
], [360, 1120, 1120]);

fitSection(p9, 60, 60);
nextY = p9.y + p9.height + 120;

// ===== PHASE 10 — VALIDATION, TRACEABILITY, ROADMAP & SOURCES =====
const p10 = figma.createSection();
p10.name = "PHASE 10 — VALIDATION PLAN, TRACEABILITY, ROADMAP & SOURCES (Sections 26–30)";
p10.fills = [{ type: "SOLID", color: rgb("#F8F8F5") }];
p10.x = 0; p10.y = nextY;
figma.currentPage.appendChild(p10);

addText(p10, 48, 44, 2400, "PHASE 10 — VALIDATION, BUSINESS IMPACT, ROADMAP & SOURCE LIBRARY", { style: "Bold", size: 28 });
addText(p10, 48, 86, 2400, "Unpopulated qualitative test protocol (Section 26), Evidence->Decision traceability (Section 27), Impact hypotheses, 5-Phase Roadmap & Disclaimer.", { size: 15, color: "#666666" });

addBox(p10, 48, 140, 2600, 165, "SECTION 26: QUALITATIVE USABILITY TESTING PLAN (6–8 Moderated Think-Aloud Sessions across Home Cooks, Smoothie Makers & Researchers — 390px + 1440px)\nTasks: (1) 5-sec Hero + Box comprehension | (2) Smoothies vs daily dry turmeric limit check | (3) Coconut chutney vs gym shake jar/lid choice | (4) BlendLabPro 2.0 vs BlendLab 400W value comparison | (5) Post-chutney cleaning & gasket rules | (6) Valid & invalid PIN ETA check | (7) Standard 2-Yr Warranty & 4★/photo review filtering | (8) Grey variant + FAQ scroll + Sticky ATC sync.", { fill: "#E3EDFF", stroke: "#93C5FD", size: 12.5 });

addTableNode(p10, 48, 325, [
  ["Participant ID", "Device", "Task #", "Observed Behaviour (Blank Until Live Study)", "Verbatim Feedback", "Difficulty", "Research Insight", "Iteration"],
  ["P-01 (Slot)", "[Mobile/Desktop]", "[Task 1–8]", "[Unpopulated — record real observation only]", "[Unpopulated]", "[None/Minor/Major/Blocked]", "[To be synthesised]", "[To be prioritised]"],
  ["P-02", "", "", "", "", "", "", ""],
  ["P-03", "", "", "", "", "", "", ""]
], [180, 180, 130, 560, 450, 260, 420, 420]);

addTableNode(p10, 48, 565, [
  ["Evidence ID", "Customer Concern", "Problem Statement", "Design Decision", "UX Principle", "Business Objective & Validation"],
  ["EV-05, EV-10", "Can I grind dry spices or will jar fog?", "Contradictory dry-spice claims risk misuse/returns", "DD-07, DD-10, DD-14, DD-19", "Error Prevention (#5); Consistency", "BO-01, BO-05, BO-08 | Task 2 spice check"],
  ["EV-11, Audit", "Counter size & what's in the box?", "Box list hidden; missing In-Scale & gallery video", "DD-02, DD-03, DD-15", "Recognition > Recall (#6)", "BO-01, BO-03 | Task 1 & gallery probe"],
  ["EV-04, EV-12", "Is standard 2Yr free & real delivery?", "Extended +₹899 blurs free 2Yr; fake PIN 000000", "DD-04, DD-05, DD-18", "System Status (#1); Baymard Ship", "BO-04, BO-05, BO-08 | Tasks 6 & 7"],
  ["EV-01, EV-02, EV-07", "Chutney stuck under seal / leakage?", "Cleaning/MAX rules buried inside FAQ #8 & Hero", "DD-11, DD-12", "Help (#10); Error Prevention (#5)", "BO-02, BO-08 | Task 5 clean test"],
  ["EV-06, EV-08", "Why ₹5,699 vs ₹3k or BlendLab?", "No model compare; engineering numbers untranslated", "DD-06, DD-09, DD-14", "Hick's Law; Real-World Match", "BO-02, BO-06 | Task 4 compare test"],
  ["EV-09, EV-13", "Let me filter 4★/photo reviews cleanly", "Moving marquee removes filters & photo traversal", "DD-17", "User Control (#3); Baymard Rev", "BO-04, BO-05 | Task 7 filter check"],
  ["Audit (18.7k, 5 brk)", "Endless scroll, broken img, tiny taps", "5 broken FoodGallery imgs, 57 <44px taps, sticky bug", "DD-01, DD-16, DD-20, DD-21, DD-22", "Fitts's Law; WCAG 2.2 AA", "BO-07, BO-09 | Task 8 & DOM audit"]
], [220, 420, 470, 360, 380, 750]);

addBox(p10, 48, 1020, 1280, 170, "SECTION 28: EXPECTED BUSINESS IMPACT (CAUSAL HYPOTHESES — ZERO FABRICATED METRICS)\n• Clarity Reduces Abandonment: Benefits + Visual Box Kit -> faster value grasp at ₹5,699.\n• Proof Reduces Doubt: Recipe videos + noise note + photo reviews -> lower performance uncertainty.\n• Transparency Cuts Support/Returns: Consistent wet-vs-dry limits + gasket care + 2-Yr exclusions -> fewer expectation mismatches.\n• Mobile Ergonomics Cut Friction: 44px+ targets + ~45% shorter flow + live sticky variant sync -> easier cart completion.", { fill: "#E3F2E5", stroke: "#86EFAC", size: 12.5 });

addBox(p10, 1360, 1020, 1288, 170, "SECTION 29: 5-PHASE IMPLEMENTATION ROADMAP\n• Phase 1 (P0 Essential): Fix 5 broken FoodGallery imgs, dry-spice truth, dead links/#specs, 44px+ targets & sticky ATC state sync.\n• Phase 2 (P1 Education): Trim GSAP redundancy, add 4-Pillar Benefits, Jars/Blades, How-To, Cleaning, Box Kit & Cüraa Compare.\n• Phase 3 (P1 Trust): Replace review marquee w/ 5★–1★ filter & photo lightbox; warranty exclusions card & Manual PDF.\n• Phase 4 (P2 Polish/A11y): Restore Clash Display + General Sans tailwind config, Ivory/Carbon hex parity, WCAG AA audit.\n• Phase 5 (P2 Validation): Run 6–8 think-aloud tests, ship iterations & wire GA4/Shopify funnel telemetry.", { fill: "#EDE5FA", stroke: "#C4B5FD", size: 12.5 });

addBox(p10, 48, 1215, 2600, 130, "SECTION 30: RESEARCH LIMITATIONS DISCLAIMER (MANDATORY NOTICE)\nThis UX research is based on secondary qualitative research, competitor analysis, publicly available customer feedback and expert usability evaluation. Direct customer interviews, internal business analytics and formal usability testing have not yet been conducted. Therefore, some findings and proposed solutions remain hypotheses that require further validation. The design may evolve based on actual customer feedback, stakeholder requirements and business data.", { fill: "#FFF1CC", stroke: "#D4A017", style: "Medium", size: 13 });

addBox(p10, 48, 1365, 2600, 190, "SOURCE LIBRARY (VERIFIED PRIMARY & SECONDARY REFERENCES)\n[1] Cüraa Original PDP: https://curaahome.com/products/blendlabpro2  |  [2] Redesign Prototype: https://curaahome.vercel.app/  |  [3] Cüraa Store: https://curaahome.com/\n[4] Baymard Product Page UX: https://baymard.com/research/product-page  |  [5] NN/g 10 Heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/\n[6] Wonderchef Nutri-Blend PDP: https://www.wonderchef.com/products/wonderchef-nutri-blend-black-with-jar  |  [7] Wonderchef FAQs: https://www.wonderchef.com/pages/faqs\n[8] EverythingBetter Review: https://www.everythingbetter.in/wonderchef-nutriblender-review/  |  [9] NutriBullet India: https://www.nutribulletindia.com/ (pro path 404 noted)\n[10] Kuvings India: https://www.kuvingsindia.in/ (pro-2-0 path 404 noted)  |  [11] SharkNinja India: https://www.sharkninja.in/  |  [12] Philips HL7756: https://www.philips.co.in/c-p/HL7756_00/\n[13] Atomberg / Preethi: https://atomberg.com/ & https://www.preethi.in/  |  [14] RTINGS: https://www.rtings.com/blender  |  [15] Reddit Category Feedback: reddit.com/r/IndianFood  |  [16] YouTube: youtube.com/@Curaahome/shorts", { fill: "#F0F0F0", stroke: "#CCCCCC", size: 12 });

fitSection(p10, 60, 60);

// Final layout overlap & clipping self-check across top-level sections
const sections = figma.currentPage.children.map(s => ({ id: s.id, name: s.name, x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.width), h: Math.round(s.height) })).sort((a,b) => a.y - b.y);
const overlaps = [];
for (let i = 0; i < sections.length - 1; i++) {
  if (sections[i].y + sections[i].h > sections[i+1].y) overlaps.push([sections[i].name, sections[i+1].name]);
}
return { sections, overlaps };
```
