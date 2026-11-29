# Cüraa BlendLab Pro 2.0 — Cinematic Storyboard V2

Phase 01 · 29 November 2026 · Pending design approval

## Reference study

[Quelde One · Framer reference](https://blushing-everything-724355.framer.app/)

Opened the live reference in Chrome and captured desktop (1440 × 900) and mobile (390 × 844) checkpoints through the full page. I also scrolled backward from the expanded assembly to its entry pose. The first connection was blocked and the first Playwright screenshot timed out. The following captures came from the successful browser retry.

| Sequence | What I observed | What to apply to Cüraa |
|---|---|---|
| Opening and story premise | Oversized black type creates two distinct reading points across a pale field, with blue punctuation and a decibel readout. Product imagery is held for a later reveal. The city chapter moves a sequence of orange-red street and transit photographs sideways while a time-of-day ruler stays legible. Noise then becomes a large typographic and numerical subject. [Opening](scratch/storyboard-reference-1440-0.jpg) · [City sequence](scratch/storyboard-reference-1440-1.jpg) · [Numerical chapter](scratch/storyboard-reference-1440-2.jpg) | Establish one visual idea early. For Cüraa that idea is the relationship between the complete blender and its informative parts. The purchase hero already establishes context, so the story can bring the product in immediately. |
| Product reveal | The black charging case enters as a large, angled object on the right, with contact and cast shadows against the light surface. The heading is top-left, while the later anatomy chapter moves type to the top-right and puts the single bud on the left. The contrast of one whole kit and one isolated bud changes scale and attention without changing the product identity. [Assembled product](scratch/storyboard-reference-1440-3.jpg) · [Single earbud](scratch/storyboard-detail-1440-2.jpg) | Give the blender and each major component a distinct shot size. Keep floor contact and a stable point of interest through each handoff. |
| Exploded view and reverse | The single bud opens along a diagonal axis. The lens, chip, battery, driver and silicone-tip area have individual positions and narrow leaders aimed at the actual part surfaces. Midway, only the enlarged assembly and its labels are visible. Later, the composition travels upward toward the next chapter. The reverse pass returned to the single-bud pose near the entry position. [Expanded anatomy](scratch/storyboard-detail-1440-3.jpg) · [Exit position](scratch/storyboard-detail-1440-4.jpg) · [Reverse near entry](scratch/storyboard-detail-1440-5.jpg) | Keep independent parts readable at the midpoint. Let each piece move in a way that communicates its mechanical relation to the rest. Use connectors whose endpoints travel with their parts. |
| Change of pace and interaction | The pale anatomy stage gives way to a hard dark boundary. The sound chapter presents room selectors, a play button and a draggable before/after sound comparison. The next light composition has a transparency switch and a horizontal waveform. These controls are visibly tied to the benefit they illustrate. Later chapters shift through numbers, finishes, a map, listener material and a reservation form. [Sound comparison](scratch/storyboard-reference-1440-4.jpg) · [Transparency](scratch/storyboard-detail-1440-7.jpg) · [Closing form](scratch/storyboard-detail-1440-8.jpg) | Change the scene colour and layout when the reader's job changes. The blender's physical control panel is the hands-on demonstration. Finish with the product's dimensions after the lifestyle footage. |
| Timing and easing | Desktop headings enter or leave the visible stage independently of the product. The product reveal and exploded view each have room to hold between positional changes, which makes the shots readable. The captured page has roughly 25,054 CSS px of desktop scroll travel. These captures establish the order, holds and return poses. They do not establish exact easing curves, tween durations or audio output. | Use matched anchor positions, a rapid transition into each scene and a brief useful hold. Keep the Cüraa track compact because it lives inside an existing PDP. |
| Mobile | The product introduction stacks the heading and copy above a close crop of the case and buds. Anatomy descriptions appear as a compact list below the product near the end of that sequence. One mobile anatomy capture shows the bud overlapping supporting copy, and a finishes capture shows the persistent CTA competing with the Framer badge. [Mobile product](scratch/storyboard-reference-390-3.jpg) · [Mobile anatomy entry](scratch/storyboard-detail-390-4.jpg) · [Mobile anatomy labels](scratch/storyboard-detail-390-3.jpg) · [Mobile finishes](scratch/storyboard-reference-390-5.jpg) | Use narrower crop targets and dedicated safe space for copy, annotation and touch controls. Recompose the stage for the phone rather than scaling the desktop layout down. |

The art direction is coherent because the photography, decibel figures, headline scale and interactive demonstration all serve the same product promise. The designer changes scale, composition and background exactly when the subject changes. The exploded view uses a small amount of labelling because the geometry does most of the explaining. Those choices are stronger references for Cüraa than any individual colour, font, visual treatment or length of scroll.

## Existing Version 02

The current experience already has a useful technical foundation. One GSAP timeline drives a scroll-scrubbed SVG product stage. Transparent layers support assembly, basic separation, hotspots and return to the red product. The control panel uses a high-resolution original crop and supports timer simulation, including hold-to-pulse. A compact feature explorer and lifestyle spread follow the sticky stage.

| Area | What the current design does | What the storyboard changes |
|---|---|---|
| Opening | Both variants appear in the same split used for most story states. | Give the product and headline distinct depth planes. Send the grey variant out before separation begins. |
| Parts | One arrangement and a shared method of muting other parts. | Move the selected part toward a dedicated focus point with limited scale and a part-specific path. Preserve the relationship to the base. |
| Motor and blade | The motor and blade macro illustrations appear at preconfigured positions. | Match the drive centre between views. Use the shaft direction to make the sealing separation readable. |
| Controls | Functional controls live over a photo of the real panel. | Align the camera to the physical display, add space around the hit areas and preserve the existing interaction logic. |
| Engineering | Desktop uses a feature list with a crossfade. Mobile uses an accordion. | Give each feature its own mechanical reveal inside one user-operated visual. |
| Lifestyle | A kitchen image stays fixed beside changing ingredient photos. Several categories have broad kitchen context. | Let authentic ingredient and result photos drive the composition where matching assets exist. |
| Close | The red body reassembles before the feature explorer and lifestyle. Physical measurement annotations are absent. | Move the complete product into the final chapter. Verify the physical measurements before putting them on screen. The current V2 page has its separate specifications component commented out. |

## Source image inventory

Paths below are relative to the repository. **I** means `Images/`, **P** means `public/assets/`, and **C** means `public/assets/version02/cinematic/`. All named crops already exist unless marked **prepare**. The working audit enumerated 437 files across `Images/` and `public/assets/`, including originals, alternate aspect ratios, and derivatives. The [originals contact sheet](scratch/storyboard-originals-audit.png) and [technical and alternate assets contact sheet](scratch/storyboard-technical-audit.png) are local audit evidence.

| Original source | What it communicates | Treatment and correspondence |
|---|---|---|
| I `imageTop.webp` | Front-facing red and grey products in matching perspective. | Use C `grey-assembled.webp`. Prepare a matching assembled red crop from this master. Separate pose layers can register beneath it before opening. |
| I `imgi_92_image.webp`, P `variants/imgi_293_blp2-red-web-24324f387528b4c8.webp`, I `herobanner01.webp` | Studio red appearance and original contextual photography of the red kit. | Cross-check the red finish, dimensions of the silhouette and branding. Keep any thumbnail or lifestyle angle independent of the front-on assembly rig. |
| I `imgi_256_blp-grey-customized-b43745e442c9ea28.webp` | Grey base and finish at close range. | Authentic visual cross-check. Match the verified grey variant name in UI. |
| I `slider1-1.webp`, I `imgi_264_4-1-53c83b64d67d6a29.webp`, I `imgi_276_4-be8dbbf5f7f7e589.webp` | Exploded anatomy and packaging parts in red and grey art. | C `sipper.webp`, `tall-jar.webp`, `short-jar.webp`, `storage.webp`, `blade.webp`, `base.webp`. The current spare blade mirrors the first source crop. Prepare the distinct second blade crop from the opposite side of the original slide if useful. |
| I `tall-jar-70b555ef2a95c527.webp`, I `herobanner09.webp` | Clear jar and in-use jar handling. | Jar edge/material reference and possible interaction bridge. Confirm jar orientation relative to blade threads. |
| I `slider1-2.webp`, I `imgi_25_2-b75380078b1706ca.webp`, I `imgi_260_2-c891ccc917646aac.webp` | Copper windings and motor/shaft relationship in original promotional artwork. | Use C `motor.webp`. Keep the original food/ice elements embedded in the crop or use an authentic clean motor master if supplied. Hide the printed claim area. |
| I `slider2-3.webp`, I `imgi_254_5-538a844193f30213.webp` | The physical six-leaf blade at macro scale. | Use C `blade-closeup.webp`; use the 254 mobile master if its tighter crop better fits the composition. |
| I `slider2-1.webp`, I `imgi_288_6-07fc9995b2ac0ed9.webp` | Exploded shaft, sealing pieces and housing. | C `engineering-shaft.webp`, `engineering-seals.webp`, `engineering-housing.webp`. Animate along the existing drawn axis. The smaller alternate art may show more of the housing. |
| I `slider1-3.webp`, I `imgi_291_3-cba26a9e1fbca1b8.webp`, I `imgi_249_3-1-9639581b1c26e401.webp`, I `herobanner07.webp` | Physical button labels, panel geometry, LED placement and mode information. | C `control-panel.webp` for the usable panel. Use 291/249 as source checks for variant and labels, and keep 07 as in-use context. |
| I `slider3-1.webp`, I `imgi_283_10-64e1a743456142cd.webp` family | Suction feet and mounting pads. | C `feature-suction.webp`, `feature-pads.webp`. Bottom plate or compression detail, without simulating unsupported deformation. |
| I `slider3-2.webp`, I `imgi_284_9-5437b6666742123d.webp`, I `imgi_316_9-edbedffa371ba5b4.webp` | Drive coupler and jar-alignment lock. | C `feature-coupler.webp`, `feature-lock.webp`. Match concentric drive position and jar-tab direction. |
| I `slider4-1.webp`, I `imgi_250_12-1-da37321cc41f2cd9.webp` | Spillage hole and hands-free jar seating. | C `feature-spillage.webp`, `feature-hands-free.webp`. Use drain and jar mount as distinct crop anchors. |
| I `slider4-2.webp`, P `chef/imgi_295_11-5622725c38b24529.webp` | Cooling vents and underside vent. | C `feature-cooling.webp`, `feature-bottom-vent.webp`. Use upright and bottom stills with a positional match cut. |
| I `slider5-1.webp`, I `imgi_247_14-7ecb7708ea4f6059.webp`, I `imgi_294_14-9d7e5b9996874fd4.webp` | Fitting the jar lid, a smoothie with sipper and the blender in use. | C `lifestyle-nuts.webp`, `lifestyle-smoothie.webp`, `lifestyle-everyday.webp`. Use a matched hand or jar position for an ingredient-to-use cut. |
| I `sliderThird.webp`, `slider5-2.webp`, `imgi_251_13-9fc756ed41a86825.webp`, `imgi_286_13-eb9533c5e27dc9f7.webp` family | Two blenders in a kitchen with food and accessories. | C `lifestyle-kitchen.webp`, `lifestyle-spices.webp`, `lifestyle-sauces.webp`. The latter two are crops of general kitchen context. |
| I `lastSlider.webp` | Five use-case names and their ingredient groups. | Source for text. Replace baked-in text with HTML and use plain-language descriptions. |
| I `herobanner03.webp`, I `herobanner05.webp`, I `herobanner06.webp`, P `features/imgi_298_8-10381548723b2852.webp` | Product performance, comparison, box contents and specs artwork. | Verify each claim against `src/data/product.ts`. Use physical product art from the opener for close. Keep comparisons and package details in their existing page roles. |
| I `cheimage.png`, `slider2-2.webp`, `herobanner02.webp`, `herobanner04.webp`, `imgi_243_7-1-e5c3dda4df62843d.webp`, `imgi_282_7-45f040aca37e7ed2.webp` | Chef co-creation, process and signature imagery. | Retain as reference for the separate chef section. |
| I `herobanner08.webp`, `herobanner10.webp`, `imgi_312_customisation-products-09-1a283cf1f3e92075.webp`, review thumbnails `imgi_39_…` and `imgi_43_…` | Care, service, optional accessories and customer evidence. | Keep in their existing information and support contexts. |

The wider inventory includes originals in P `original/` (53), supporting files in `accessories/` (1), `banners/` (11), `brand/` (4), `chef/` (25), `features/` (10), `icons/` (1), `lifestyle/` (15), `products/` (72), `reviews/` (2), `story/` (84), `variants/` (2), `version02/` (57 including 27 current story crops), and `videos/` (7). Repeated file families include the ten hero slides, twelve numbered feature slides and the kitchen opener, and alternate mobile/editorial exports. Several `imgi_…` files are alternate layouts of the same underlying photography. The [canonical inventory](docs/ASSET_INVENTORY.md) and [registry](src/data/assets.ts) retain their original filenames and intended contexts. Logos, payment art, support badges, YouTube thumbnails and unrelated appliance photography remain available to their existing page sections.

The `Images/version02/` folder also contains candidate composites and animations. The dual blender cutouts, Blender Power montage, product Display/Set stills and photo composites may help compare composition. The exploded Blender Assembly image, Transparent Blender Motor Assembly, Blade Assembly in Motion GIF, smoothie preparation GIFs, fruit and finished smoothie images, coriander chutney and turmeric/spice still lifes require provenance and product-geometry checks before use. Names and visual similarity alone do not validate hardware or photography. Existing derived crops from the verified slides are the primary production inputs.

## Two layout directions for review

| | A · Fixed axis, changing framing | B · Moving editorial stage |
|---|---|---|
| Wireframe | `[headline overlaps empty stage] → [copy | fixed product axis] → [full macro] → [panel] → [kitchen] → [measured silhouette]` | `[centred product] → [vertical stack under top caption] → [offset macro + bottom copy] → [panel] → [full-width kitchen] → [centred close]` |
| Assets | Same-angle front silhouettes and separate original product parts. Macro crops enter around the drive or the jar axis. | The same assets, with wider off-centre masks and more stage translation to connect views. |
| Type and navigation | Clash Display leads each chapter. General Sans carries short facts and a single control strip. Inactive copy sits outside the artwork. | Text shifts between an upper safe area and a lower edge. Explicit navigation always occupies the same horizontal rail. |
| Benefits and limits | The anchored base clarifies where parts fit and keeps all controls stable. Chapter variety comes from framing and colour changes. | Greater variation in composition. More difficult to keep copy, physical controls and focus placement stable at tablet and mobile widths. |

**Recommended direction A.** The storyboard below details that direction. Direction B retains the chapter order and product sources.

## Visual storyboard

Chapter names are production labels. Visible text comes from existing Cüraa copy, verified part names and specifications.

### 01 · Blending. Reinvented.

**Purpose and sources.** Introduce the complete product and establish scale. I `imageTop.webp`, C `grey-assembled.webp`, the planned same-source assembled red crop, and C `base.webp` plus `tall-jar.webp` as underlying registration layers.

**Composition.** Desktop uses a broad editorial frame with the two-line headline on the left third and the red and grey products dominating the lower-right. In the overlap zone, only transparent image space crosses the text. Mobile puts the headline first, then the full pair in a 4:3 or square stage with the jars and feet visible. Keep the approved opening copy under the headline.

**Motion and interaction.** Start with both products assembled and grounded. Let the foreground red blender settle into the shared drive axis as grey moves back and away. Pair that with a short upward type movement. Finish with the red product registered over its independent pieces. Desktop scrubs the exit. Mobile advances from a labelled Explore control with normal page scroll.

**Handoff, asset need and implementation.** Match the red assembly and component origins so the layer handoff is invisible. Prepare the matching red silhouette and verify a consistent floor baseline. Use independently transformed SVG groups and one soft contact shadow per product.

### 02 · More than meets the eye.

**Purpose and sources.** Explain how the six user-facing parts fit together. I `slider1-1.webp`; C `base.webp`, `blade.webp`, `tall-jar.webp`, `short-jar.webp`, `storage.webp`, `sipper.webp`. Crop the second blade separately from the same source where visible.

**Composition.** Desktop places the tall jar, blade and base on one vertical axis, with lids and short jar in side positions. Use a compact caption adjacent to the line origin; preserve clear space around the active piece. Mobile fits the same parts into a tighter front view, with product above copy and a short previous/next row. Page focus remains on the selected control.

**Motion and interaction.** Start with the red blender assembled. On early scroll, move accessories outward while the tall jar and blade separate along their actual connection line. On each beat, shift the selected piece toward a focus coordinate and change its scale slightly. Keep the base and enough of the adjacent parts visible to show their relationship. Hotspots and next/previous seek the same playhead. Finish focused on the base and drive point.

**Handoff, asset need and implementation.** Use the drive as an anchor for the motor push-in. Verify the sipper and storage lids are presented as accessories where their orientation cannot be shown assembled. Use pose keyframes and a progressive SVG leader line anchored to actual part coordinates.

### 03 · Power at the core.

**Purpose and sources.** Tie **1200W**, **22,000 RPM** and pure copper winding to physical machinery. I `slider1-2.webp` and C `motor.webp`.

**Composition.** Desktop swaps the broad exploded view for a full macro crop. Give **1200W** and **22,000 RPM** separate visual baselines on its open edge, with the no-load qualifier next to RPM. Copper remains the visible subject. A restrained Cüraa red panel enters during the push-in. On mobile, keep the macro above two stacked readings and the short winding caption.

**Motion and interaction.** Start on the drive point. Scale that point forward as a mask reveals the verified copper illustration at the same anchor. Hold the figures as the motor settles, then shift the focal point from the windings to the shaft. Provide the same readable still on tap and in reduced motion.

**Handoff, asset need and implementation.** Match the motor shaft to the blade spindle in the next scene. The existing art is sufficient for a masked push. A clean motor image is required for a standalone cutaway without food and ice. Use scale, translation, a clipped colour plane and a reversible mask.

### 04 · Precision in every spin.

**Purpose and sources.** Show six-leaf stainless steel and where the precision sealing fits. I `slider2-3.webp` and `slider2-1.webp`; C `blade-closeup.webp`, `engineering-shaft.webp`, `engineering-seals.webp`, `engineering-housing.webp`.

**Composition.** Desktop places the blade across a diagonal frame. Short copy sits in safe whitespace with an SVG leader to the sealing location. Mobile straightens the reading order by placing the diagonal macro above the caption, with enough margin for each layer. No label covers the steel edges.

**Motion and interaction.** Start on a full blade close-up. Settle the hub onto the exploded illustration's centre; pull the shaft, seals and housing apart along the photographed diagonal. Hold the intermediate spacing long enough to read the relationship. End by drawing the pieces closer before moving to the control crop. Keep a clear direct navigation target for blade and sealing views.

**Handoff, asset need and implementation.** The metal highlight leads into the silver panel bezel. Verify the seam between the existing crops and seek the original full housing master if the intended framing exceeds the existing crop. Use staggered 2D transforms keyed to one timeline.

### 05 · You're in control.

**Purpose and sources.** Make the actual blender panel the interactive interface. I `slider1-3.webp` and C `control-panel.webp`, registered over C `base.webp`.

**Composition.** Centre the panel crop on desktop, with short context on its open edge. On mobile use a large crop, readable display and controls sized for at least 44 × 44 px touch targets. Mode details appear beside or below the panel without shifting its footprint.

**Motion and interaction.** Start with the panel in the complete base. Push to the display and lock the framing during the interactive beat. On/Off starts and stops a run up to 60 seconds, Smart runs for 45 seconds, Power runs for 60 seconds and Pulse stops when released or cancelled. LED digits show remaining time in timed modes; labels, focus and active illumination also communicate state. End by returning to the base when the reader leaves. No automatic scroll during a demo.

**Handoff, asset need and implementation.** Transition from the control bezel to the drive/base close-ups. Existing panel crop is sufficient after alignment and hit-area QA at each breakpoint. Use layered image transforms, HTML buttons and the existing keyboard/pointer countdown logic. Reduced motion keeps the simulation fully usable.

### 06 · Every detail matters.

**Purpose and sources.** Show what each feature visibly does using I `slider3-1.webp`, `slider3-2.webp`, `slider4-1.webp` and `slider4-2.webp`. The eight C `feature-*.webp` crops map one-to-one to the beats below.

**Composition.** One edge-to-edge detail stage. Desktop uses a horizontal jump list or compact controls with captions at the edge of the imagery. Mobile uses the same shared stage above a compact tap list and previous/next controls. Keep a fixed visual footprint across selections and keep the labels readable over dark or red photography.

| Feature and existing C crop | Individual motion and transition |
|---|---|
| Heavy-duty coupler · `feature-coupler.webp` | Match the circular drive centre from the base. Pull back a circular reveal to show the full shape. |
| Safety lock · `feature-lock.webp` | Follow the tab direction with a short lateral mask and settle on the alignment point. |
| Smart cooling vents · `feature-cooling.webp` | Reveal the visible run of vent slots sequentially with a narrow traveling mask. |
| Bottom vent · `feature-bottom-vent.webp` | Match a horizontal edge of the base to the original underside still, then reveal its openings. |
| Suction feet · `feature-suction.webp` | Drop the camera toward the counter plane and stop at the foot's contact point. |
| Mounting rubber pads · `feature-pads.webp` | Move from the bottom outline toward the actual pad and draw a short leader. |
| Spillage hole · `feature-spillage.webp` | Follow the original channel via a leader and stop at the opening. |
| Hands-free operation · `feature-hands-free.webp` | Slide the framed view from motor base to jar mount, then hold on the seated jar. |

**Motion and interaction.** Start from the whole base. Open the currently selected close-up with its specific reveal, hold the image and end on the seated jar. Normal scroll moves the reader through a compact filmstrip of grouped beats. Buttons can select any feature instantly, with brief motion using the same art. Mobile prioritises tap selection. No requirement to endure eight pinned screens.

**Handoff, asset need and implementation.** Match the seated jar to a kitchen jar. Current crops are sufficient for selection and masks. Transparent close-ups or adjacent original camera angles are needed only for a continuous rotation or physical demonstration beyond the recorded viewpoints. Use CSS image masks, SVG leaders and sequential GSAP cues for adjacent states. Keep selectable feature text available without motion.

### 07 · From ingredients to possibilities.

**Purpose and sources.** Shift from engineering into everyday use. I `slider5-1.webp`, `slider5-2.webp`, `sliderThird.webp`, `lastSlider.webp`; C `lifestyle-kitchen.webp`, `lifestyle-smoothie.webp`, `lifestyle-spices.webp`, `lifestyle-nuts.webp`, `lifestyle-sauces.webp`, `lifestyle-everyday.webp`.

**Composition.** Desktop opens on a broad kitchen counter, then uses the actual jar and food photography at two different scales. Put category text along a lower edge and the ingredient list near its image. On mobile use a portrait-friendly crop focused on hands and jar, with text and 44 px category controls below.

**Motion and interaction.** Start with the jar occupying the same frame location as the engineering handoff. Move from the wide counter to the active photo with a jar-anchored mask. Show fruit/protein/dairy, turmeric/masalas/coffee, almonds/cashews/peanuts, ginger/garlic/coriander/tomato, and soups/dressings/purées as category sources. Use genuine ingredient-to-result cuts only where the images support them. Readable taps and button focus change the active image and ingredient list. End on the blender standing in a real kitchen.

**Handoff, asset need and implementation.** Match the photographed product silhouette to the front-facing studio close. Dedicated before/after shots are missing for several categories. Existing broad kitchen crops can carry the stage until original category assets are confirmed. Use unloaded-image placeholders with fixed aspect ratios and simple local mask or transform animations after decode.

### 08 · Built for your kitchen.

**Purpose and sources.** Return to the complete blender and communicate countertop scale. I `imageTop.webp`, I `imgi_92_image.webp`, C `base.webp`, C `tall-jar.webp`, `src/data/product.ts` and `src/v2/V2SpecsSection.tsx` for physical data cross-checks.

**Composition.** Desktop centres the complete red blender on ivory with generous space around the silhouette. Put height to one side and footprint below. A short material or weight line may sit below the image. Mobile keeps width and depth together beneath the image and reserves the side only for height when legible. Keep the headings clear of measurement lines at 200% zoom.

**Motion and interaction.** Start from the last kitchen shot and use a silhouette match to bring back the front view. Close the remaining gaps in the layered assembly and draw measurements only once the product is fully seated. Finish on a still product while the reader continues naturally to the existing next section. No new purchase action is required in this story.

**Handoff, asset need and implementation.** Product data lists **385 × 155 × 155 mm** and **3.85 kg**. The dormant Version 02 spec component lists **380 mm** for height. Verify the correct height and jar configuration before publishing a ruler. Use 2D assembly, SVG dimensions that remain selectable in adjacent HTML text, and a photograph-backed still for reduced motion. Avoid presenting the drawing as a scale diagram without a verified elevation.

## Motion timeline and implementation

| Run | Suggested allocation | Choreography |
|---|---|---|
| Desktop pinned track, Chapters 01–05 | 0–12% intro, 12–48% anatomy, 48–64% motor, 64–83% blades and sealing, 83–100% control panel and release | One reversible scrubbed timeline. Move with a linear relationship to scroll progress and ease individual pose changes inside their intervals. Give interactive panel controls a settled span and allow direct navigation. Start with an additional scroll distance of about 1,400–1,700 CSS px at 1440 × 900, then tune against playthrough and wheel users. |
| In-flow features, Chapter 06 | Two or three brief transition points, with eight selectable details | Keep the page in normal flow. Connect the base to the first feature with a short entry reveal. Subsequent selection applies the feature's own light transform or mask. Use individual progress cues only where a feature benefits from normal scroll. |
| In-flow lifestyle and close, Chapters 07–08 | One jar-led transition into the lifestyle spread, one return to the measured silhouette | Keep imagery and dimensions in fixed footprints. Use a pair of short, reversible in-view transitions with no added sticky scroll distance. |
| Touch and reduced motion | Equivalent content and sequence, no desktop pin | Tap controls seek a short local transition on touch. Reduced motion uses the composed keyframe, instant category changes and static dimension lines. |

**Motion choices.** Keep GSAP timelines and ScrollTrigger for the product sequence. Reuse SVG transforms and leader paths for authored product poses. Use SVG or CSS masks for actual geometry and match cuts. Framer Motion can stay out of this feature because GSAP and CSS cover its interactions. No verified GLB, GLTF or OBJ was located. Canvas and WebGL add complexity without improving the verified source coverage, so plan around the existing 2.5D renderer.

**Runtime.** Keep one scroll driver in the product stage and update image attributes outside React rendering where practical. React state changes only on chapter, active item or interaction changes. Clean up media queries, timelines, observers, timers and pointer capture. Refresh pin measurements after the existing navigation mounts and responsive assets settle. Eager-load the minimal opener and first visible layers; queue macro crops before their chapter and lazy-load the later lifestyle imagery. Reserve image dimensions, prefer existing WebP crops, and keep the normal scroll direction reversible. Avoid forced snapping and automatic progression.

**Panel ergonomics.** Keep the LED and button hit zones registered to the same coordinate plane as the image. Let explicit interaction start, stop or change a mode. Crossing out of the simulation ends the demo and clears its timer. A user may scroll out at any time. Maintain keyboard order, visible focus, touch targets and reduced-motion parity, with concise live announcements for mode state rather than every countdown tick.

## File-by-file implementation plan

Every code change in this plan is scoped to `src/v2/` or its isolated images.

| File | Proposed work |
|---|---|
| `CinematicProductStoryV2.tsx` | Keep the parent name and feature entry point. Coordinate five pinned chapters and three in-flow chapters, preserve section landmarks, and render the closing stage before the existing next section. |
| `ProductExplodedView.tsx` | Remain a product-only renderer. Add verified same-angle assembled art, registered pose geometry and art-directed crop/mask parameters. Use individual positions, anchored shadows and reversible focus poses. |
| `ProductIntroduction.tsx` | Preserve the two-line approved opening. Separate typographic layers where movement helps the handoff. |
| `EngineeringStory.tsx` | Render chapter-specific typography for anatomy, performance and sealing. Add no-load qualification near RPM and use only source-backed text. |
| `ProductControlPanel.tsx` | Preserve simulation logic and segmented LED display. Recheck pointer capture, keyboard timing and alignment against the high-resolution panel at narrow widths. |
| `InteractiveControlPanel.tsx` | Present selected mode text in stable caption space adjacent to the real panel. |
| `ProductFeatureExplorer.tsx` | Recompose the current desktop list and mobile accordion into one shared visual stage, compact jump controls and eight source-specific poses. |
| `LifestyleStory.tsx` | Assemble the jar-led wide-to-detail transition. Switch categories using the verified source photographs and use context crops when a dedicated result image is unavailable. |
| `productStoryV2.data.ts` | Store chapter order, source associations, variant poses, focus points and feature geometry. Read validated physical specs from canonical product data rather than copying unverified values. |
| `useProductStoryMotion.ts` | Own timeline labels, reversible pose/leader movement and the breakpoint strategy. Keep desktop scroll and direct control selection synchronized. |
| `cinematic-product-story.css` | Scope layouts, typography, overlays and transitions to the story. Use canonical Cüraa tokens for Clash Display, General Sans, red, ivory and carbon. |
| `ProductClosingComposition.tsx` (proposed) | Render the assembled close and accessible measurement annotations once the conflicting height is resolved. |
| `public/assets/version02/cinematic/` | Add only approved crops and remove no source asset. Keep exact provenance for every added layer. |

Version 01, shared styles and components, the Version 02 purchase hero, and the chef section sit outside this phase. The inactive `V2SpecsSection` is consulted for verification only.

## Missing assets and open decisions

| Need | What can be done now | What needs a source or decision |
|---|---|---|
| Same-angle red assembly | Cut the red silhouette from `Images/imageTop.webp` and check registration against the individual layers. | Approve the source-master crop before transitioning between representations. |
| Second blade and accessories | The main original anatomy panel depicts both blade images and separable accessories. | Confirm whether the two blade depictions represent distinct assemblies or identical supplied blades before differentiating their labels. |
| Motor and underside | Use the verified original copper illustration and underside close-ups as masked stills. | Clean motor cutaway and consistent additional camera angles would be required for uninterrupted physical camera rotation. |
| Blade, seal and housing crop | Move the three existing cuts only along their pictured assembly axis. | Full original render if a wider framing exposes clipped housing or parts outside the source. |
| Culinary before/after pairs | Genuine kitchen, lid-fitting and smoothie imagery is available. Use broad context for remaining categories. | Brand-approved ingredient/result pairs for spices, nut butter, chutneys/sauces and everyday dishes before claiming a visual transformation. |
| Physical dimensions | Use confirmed 155 mm sides and 3.85 kg in the plan. | Resolve the 380 mm versus 385 mm height and the jar configuration against an authoritative source. |
| 3D model | Production can proceed in 2.5D with existing material. | Request a CAD export only if a true rotating view becomes a requirement. |

## Desktop, mobile and quality review

| View | Review criteria |
|---|---|
| Desktop · 1440 px | Oversized opener, continuous camera anchor, legible two-number motor composition, stable panel controls and natural sticky release. Capture entry, each chapter boundary and active modes. Wheel through the anatomy in both directions and compare matching poses. |
| Tablet · 768 px | Use the product-first composition wherever connector lines or text compete with the silhouette. Check natural document flow and table-free comparison of readings. |
| Mobile · 390 px | Stack text and visuals where needed. Keep image cropping intentional, navigation visible and all targets at least 44 × 44 px. Check touch Pulse release and cancel, no horizontal overflow and normal scrolling. |
| Reduced motion and accessibility | Expose all facts and controls without relying on motion. Check keyboard navigation, focus preservation on chapter changes, contrast, 200% zoom, direct anchors and timer state on exit. |
| Performance | Test throttled mobile capture, image loading and reverse-scroll continuity. Check layout stability, long frames, missing assets and sticky release on the live dev server. Run `tsc --noEmit` and a Version 01 smoke check after approved implementation. |

**Phase boundary.** The storyboard is ready for review. Production editing begins after approval.

