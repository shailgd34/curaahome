# Responsive Design Guidelines — Cüraa BlendLabPro 2.0

## 1. Breakpoint Grid System

| Breakpoint | Target Viewport | Max Content Width | Columns | Gutter | Outer Margin |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `390px` (iPhone 14/15/16 baseline) | 100% | 4 | 16px | 20px |
| **Tablet** | `768px` (iPad mini / tablet baseline) | 720px | 8 | 16px | 24px |
| **Desktop** | `1440px` (MacBook / Desktop reference) | 1320px | 12 | 24px | 60px |
| **Ultra-Wide** | `1920px`+ | 1320px (Centered) | 12 | 24px | Auto |

---

## 2. Responsive Adaptations by Element

### Typography Clamping
- Display XL: `clamp(3rem, 7vw, 6rem)` (48px mobile -> 96px desktop)
- H1: `clamp(2.25rem, 5vw, 4rem)` (36px mobile -> 64px desktop)
- H2: `clamp(2rem, 3.5vw, 3rem)` (32px mobile -> 48px desktop)

### Navigation & Header
- **Desktop**: Full horizontal menu with inline guarantee pill and cart action.
- **Mobile**: Sticky compact header with hamburger drawer and quick purchase button.

### Purchase Module
- **Desktop**: 2-column layout (7-column sticky product gallery + 5-column purchase configuration).
- **Mobile**: Full-width swipeable gallery stacked vertically above color swatches, price, and sticky bottom buy bar.

### Bento Grids & Recipe Explorer
- **Desktop**: 3-column / 4-column asymmetric Bento layout.
- **Mobile**: 1-column vertically stacked cards with horizontal scroll for recipes.
