# Interaction Guidelines — Cüraa "Blend Beyond Ordinary"

## 1. Core Motion Principles
- **Deliberate & Purposeful**: Animations must illuminate mechanical function (motor power, vortex suction, thermal cooling) rather than serve as gratuitous decoration.
- **Tactile & Snappy**: Micro-interactions must feel physical, like operating precision stainless steel cookware.
- **Zero Scroll-Hijacking**: The user maintains total control over page scrolling at all times.

---

## 2. Motion Tokens & Easing Curves

| Token | Duration | Cubic-Bezier Curve | Application |
| :--- | :--- | :--- | :--- |
| `duration.instant` | 100ms | `cubic-bezier(0.2, 0.0, 0.2, 1)` | Active tap feedback, swatch click ring |
| `duration.fast` | 150ms | `cubic-bezier(0.2, 0.0, 0.2, 1)` | Tooltip hover, button background color shift |
| `duration.standard` | 250ms | `cubic-bezier(0.2, 0.0, 0.2, 1)` | Dropdown collapse, accordion open/close |
| `duration.moderate` | 400ms | `cubic-bezier(0.0, 0.0, 0.2, 1)` | Tab pane transition, modal / drawer entrance |
| `duration.cinematic` | 700ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero image reveal, section title entrance |

---

## 3. Interactive Component Behaviors
1. **Button Hover**: Subtle translateY(-1px) + box shadow elevation.
2. **Color Swatch**: Border scale pulse and smooth image cross-fade (200ms).
3. **Accordion**: Height expansion using Framer Motion `AnimatePresence` with smooth opacity fade.
4. **Recipe Tab Switching**: Horizontal sliding pill marker and synchronized card fade-in.
5. **Reduced Motion**: Full compliance with `@media (prefers-reduced-motion: reduce)`.
