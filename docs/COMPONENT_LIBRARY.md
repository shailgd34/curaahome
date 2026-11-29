# Component Library Documentation — Cüraa Design System

This document specifies the reusable component architecture implemented in React (`src/components/`) and mirrored in Figma (`figma/component-mapping.json`).

---

## 1. Layout Components (`src/components/layout/`)

### Container
- **Purpose**: Enforces maximum content boundary and responsive horizontal padding.
- **Props**: `maxWidth?: 'content' | 'narrow' | 'full'`, `className?: string`, `children: React.ReactNode`
- **Default Constraints**: Desktop `max-w-[1320px] px-6 lg:px-12`, Tablet `px-6`, Mobile `px-5`.

### Section
- **Purpose**: Semantic `<section>` wrapper maintaining vertical rhythm.
- **Props**: `id?: string`, `spacing?: 'sm' | 'md' | 'lg' | 'none'`, `background?: 'white' | 'ivory' | 'carbon'`, `children: React.ReactNode`
- **Vertical Spacing Tokens**: Desktop `96px–120px`, Mobile `48px–64px`.

### Stack
- **Purpose**: Flexbox directional alignment with consistent spacing gaps.
- **Props**: `direction?: 'row' | 'col'`, `gap?: 4 | 8 | 12 | 16 | 24 | 32 | 48`, `align?: 'start' | 'center' | 'end'`, `justify?: 'start' | 'center' | 'between' | 'end'`

### Grid
- **Purpose**: Standardized CSS grid layout adhering to 12-col desktop / 4-col mobile rules.
- **Props**: `cols?: 1 | 2 | 3 | 4 | 6 | 12`, `gap?: 16 | 24 | 32`, `children: React.ReactNode`

### Typography
- **Purpose**: Polymorphic text renderer strictly enforcing Clash Display and General Sans scale.
- **Props**: `variant: 'displayXL' | 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'bodyLarge' | 'body' | 'small' | 'caption'`, `as?: React.ElementType`, `color?: 'primary' | 'secondary' | 'brand' | 'inverse'`, `children: React.ReactNode`

---

## 2. Basic UI Components (`src/components/ui/`)

### Button
- **Variants**: `primary` (Solid Crimson), `secondary` (Carbon Black), `outline` (Subtle 1px border), `ghost` (Transparent).
- **Sizes**: `sm` (36px height, 14px font), `md` (44px height, 16px font), `lg` (54px height, 16px font).
- **States**: `default`, `hover`, `pressed`, `focus`, `disabled`, `loading`.
- **Props**: `variant`, `size`, `isLoading`, `leadingIcon`, `trailingIcon`, `fullWidth`.

### Badge
- **Variants**: `brand` (Crimson tint), `neutral` (Ivory/Zinc), `success` (Emerald green), `outline`.
- **Use Cases**: Discount percentage, stock availability, Chef signature badge.

### Input, Checkbox, Radio, Select
- **Focus Rings**: Standardized 2px Crimson outline (`focus:ring-2 focus:ring-brand`).
- **Touch Ergonomics**: Minimum 44px tap area on mobile viewports.

---

## 3. Product Components (`src/components/product/`)

### ColorSwatch
- **Props**: `variant: ProductVariant`, `isSelected: boolean`, `onSelect: () => void`
- **Visuals**: 36px circular swatch with inner ring and high-contrast outline on selection.

### PriceDisplay
- **Props**: `price: number`, `originalPrice?: number`, `currency?: string`, `size?: 'sm' | 'md' | 'lg'`
- **Visuals**: Bold current price in General Sans, strike-through MRP, and automatic savings pill.

### Rating
- **Props**: `rating: number`, `reviewCount?: number`, `showCount?: boolean`
- **Visuals**: SVG stars with filled/half states, numeric score, and clickable anchor to reviews.

### ProductCard
- **Props**: `title: string`, `price: number`, `imageSrc: string`, `badgeText?: string`, `onAddToCart?: () => void`

---

## 4. Interactive Components (`src/components/shared/`)

### Accordion
- **Features**: Accessible ARIA expanded states, smooth Framer Motion height animation, keyboard tab navigation.

### Tabs
- **Features**: Animated active pill background, smooth tab content cross-fade.

### Modal & Drawer
- **Features**: Portal rendering, backdrop blur, Escape key dismissal, body scroll lock, focus trap.

---

## 6. Video Gallery Components (`src/components/video/`)

### ProductVideoSection
- **Purpose**: Section container for the Phase 05 "See It in Action" YouTube Shorts gallery (`#videos`).
- **Features**: Mounts `ShortsCarousel` and manages `VideoPlayerModal` state.

### ShortsCarousel
- **Purpose**: Horizontally scrollable carousel displaying portrait 9:16 video cards.
- **Features**: Custom left/right chevron navigation, auto-disabling at boundaries, touch/swipe support.

### ShortsThumbnail
- **Purpose**: Individual video thumbnail card with 9:16 aspect ratio.
- **Features**: Authentic thumbnail, center play button overlay, tactile hover scale, keyboard accessible.

### VideoPlayerModal
- **Purpose**: Accessible modal overlay for focused YouTube Shorts playback.
- **Features**: YouTube embed with autoplay, prev/next video navigation, counter ("1 / 7"), Escape key closure, backdrop click-to-close.

---

## 7. Brand Marquee & Footer Components (`src/components/footer/`)

### Footer
- **Purpose**: Full-bleed master footer on approved Cüraa primary red background (`bg-brand` / `#FF003C`).
- **Features**: Combines `BrandMarquee`, `FooterNavigation`, `FooterAccordion`, `FooterFounderInfo`, oversized white brand logo, and copyright bottom bar.

### BrandMarquee
- **Purpose**: Top infinite animated text ticker on brand red.
- **Features**: Continuous 28s CSS keyframe animation, authentic sparkle dividers (`✦`), pause on hover, accessible screen-reader toggle.

### FooterNavigation
- **Purpose**: 4-column desktop navigation layout with brand intro, contact details, social links, Quick Links, Policies, and Other links.

### FooterAccordion
- **Purpose**: Clean, collapsible accordion navigation for mobile viewports (390px).

### FooterFounderInfo
- **Purpose**: Chef Sanjyot Keer co-creation story, founder title, and mission statement.


### ProductSectionNavigation
- **Purpose**: Compact sticky navigation bar tracking scroll progress across product storytelling sections (`#overview`, `#performance`, `#features`, `#collaboration`, `#uses`, `#specifications`, `#reviews`, `#faqs`).
- **Features**: Active section red indicator, smooth anchor scrolling, desktop 70px side padding, mobile horizontally swipeable list.

### ProductStorytelling
- **Purpose**: Master container for the Phase 04 Approved Compact Editorial Image Grid (Direction A).
- **Features**: Mounts `StoryImageGrid` inside a 1320px maximum width container on the approved warm neutral background (`#F8F6F2`). Aligns with the sticky section navigation and purchase hero.

### StoryImageGrid
- **Purpose**: 12-column CSS Grid implementing Rows 01 through 06 of the editorial catalogue.
- **Features**:
  - Row 01: Product Introduction (`sliderThird.webp`, 12 cols).
  - Row 02: Performance (`slider3-1.webp` 1200W Beast Motor & `slider3-2.webp` 6-Leaf Blades, 6 cols each).
  - Row 03: Technical Features (4-item single desktop row: Coupler, Safety Lock, Smart Vents, Bottom Vent, 3 cols each).
  - Row 04: Lifestyle & Collaboration (Blend Faster & Chef Sanjyot Keer, 6 cols each).
  - Row 05: Product Use Cases (What Will You Blend Today?, 12 cols).
  - Row 06: Support & Care (`lastSlider.webp`, 12 cols).
  - Keyboard-accessible Lightbox trigger on click.

### StoryImage
- **Purpose**: High-performance responsive image component respecting natural asset aspect ratios without distortion.
- **Constraints**: 0–4px border radius (`rounded-[2px]`), zero card wrappers, zero artificial gradients, zero drop shadows. Click-to-enlarge cursor.

### ImageLightbox
- **Purpose**: Accessible modal image viewer with full keyboard navigation.
- **Features**: `Escape` key close, `ArrowLeft` / `ArrowRight` image hopping, body scroll lock, backdrop blur, screen reader ARIA dialog support.



