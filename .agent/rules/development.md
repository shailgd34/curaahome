# Development & Code Quality Rules

- Environment: React 18, Vite, TypeScript 5 (Strict Mode), Tailwind CSS 3.
- Icons: Lucide React with standardized stroke width (1.5–2px) and semantic sizes.
- Interactions: Framer Motion / Motion for deliberate micro-interactions, layout transitions, and accordion/tab state changes.
- Component Organization:
  - `src/components/ui/`: Atomic elements (Button, Badge, Input, Radio, Checkbox, Tooltip, Skeleton).
  - `src/components/layout/`: Spatial structures (Container, Section, Stack, Grid, Divider, Typography).
  - `src/components/product/`: Domain-specific components (ColorSwatch, QuantitySelector, Rating, PriceDisplay, ProductBadge, ProductCard).
  - `src/components/shared/`: Composite UI (Accordion, Tabs, Modal, Drawer, Carousel).
- Accessibility: Valid ARIA attributes, keyboard tab index, escape key handlers for modals/drawers, WCAG AA color contrast.
- Verification: Always run `npm run build` (`tsc && vite build`) before ending turn.
