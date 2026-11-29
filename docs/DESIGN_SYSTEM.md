# Design System Documentation — Cüraa "Blend Beyond Ordinary"

## 1. Brand Concept & Aesthetic Foundation
The Cüraa design system translates culinary precision and commercial kitchen durability into a digital experience inspired by Apple, Dyson, and Beast Health.
- **Editorial Contrast**: Deep Carbon (`#141414`) contrasted against Pure White (`#FFFFFF`) and Warm Ivory (`#F8F6F2`).
- **Strategic Accent**: Cüraa Brand Crimson (`#FF003C`) reserved strictly for high-value actions, ratings, active states, and key mechanical callouts.
- **Tactile Materiality**: Subdued borders (`#E5E5E5`), minimal natural shadows, and sharp-to-subtle radiuses reflecting brushed steel and anodized aluminum.

---

## 2. Color System & Semantic Tokens

### Primitive Colors
| Token | Hex | Role |
| :--- | :--- | :--- |
| `color.primitive.red.500` | `#FF003C` | Primary Cüraa Crimson |
| `color.primitive.red.600` | `#E60036` | Primary Crimson Hover |
| `color.primitive.neutral.carbon` | `#141414` | Primary Deep Text / Dark Surface |
| `color.primitive.neutral.ivory` | `#F8F6F2` | Warm Editorial Background |
| `color.primitive.neutral.white` | `#FFFFFF` | Surface / Card Background |
| `color.primitive.neutral.zinc500` | `#71717A` | Subdued Secondary Text (WCAG AA: 4.6:1) |
| `color.primitive.neutral.zinc200` | `#E4E4E7` | Border & Structural Dividers |
| `color.primitive.feedback.success`| `#16834B` | Stock Status / Delivery Guarantees |

### Semantic Color Bindings
- `--color-brand-primary`: `#FF003C`
- `--color-bg-primary`: `#FFFFFF`
- `--color-bg-secondary`: `#F8F6F2`
- `--color-surface-default`: `#FFFFFF`
- `--color-surface-hover`: `#FAFAFA`
- `--color-text-primary`: `#141414`
- `--color-text-secondary`: `#71717A`
- `--color-border-default`: `#E5E5E5`
- `--color-border-focus`: `#FF003C`

---

## 3. Typography Hierarchy

### Fonts
- **Headings & Display**: `Cabinet Grotesk` (Weights: 400, 500, 700, 800 — Swiss Minimalist Bold Editorial)
- **Body & UI**: `General Sans` (Weights: 400, 500, 600, 700)

### Desktop Scale (1440px)
- **Display XL**: 96px / Line Height: 1.05 / Weight: 600 / Letter-spacing: -0.03em
- **Display**: 80px / Line Height: 1.05 / Weight: 600 / Letter-spacing: -0.025em
- **H1**: 64px / Line Height: 1.10 / Weight: 600 / Letter-spacing: -0.02em
- **H2**: 48px / Line Height: 1.15 / Weight: 600 / Letter-spacing: -0.015em
- **H3**: 32px / Line Height: 1.20 / Weight: 500 / Letter-spacing: -0.01em
- **H4**: 24px / Line Height: 1.30 / Weight: 500 / Letter-spacing: 0em
- **H5**: 20px / Line Height: 1.40 / Weight: 500 / Letter-spacing: 0em
- **Body Large**: 18px / Line Height: 1.60 / Weight: 400
- **Body Regular**: 16px / Line Height: 1.60 / Weight: 400
- **Body Small**: 14px / Line Height: 1.50 / Weight: 400
- **Button**: 16px / Line Height: 1.40 / Weight: 600
- **Navigation**: 14px / Line Height: 1.40 / Weight: 500
- **Label**: 14px / Line Height: 1.40 / Weight: 500
- **Caption**: 12px / Line Height: 1.50 / Weight: 400

---

## 4. Spacing Scale (8-Point Rhythm)
`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`, `96px`, `120px`, `128px`.
- Desktop section padding: `96px–120px`
- Mobile section padding: `48px–64px`
- Component internal padding: `8px`, `12px`, `16px`, `24px`

---

## 5. Border Radius & Elevation
- **None (`0px`)**: Sharp architectural dividers and full-bleed image containers.
- **Small (`4px`)**: Badges, micro tags, tooltips.
- **Medium (`8px`)**: Input controls, buttons, swatch outlines.
- **Large (`12px`)**: Product thumbnails, feature cards, recipe cards.
- **Extra Large (`16px`)**: Bento grid major panels, hero containers.
- **Full (`9999px`)**: Pill badges, floating navigation pills.
- **Shadows**:
  - `subtle`: `0 1px 3px rgba(0, 0, 0, 0.04)`
  - `card`: `0 4px 12px rgba(0, 0, 0, 0.05)`
  - `floating`: `0 12px 32px rgba(0, 0, 0, 0.08)`
