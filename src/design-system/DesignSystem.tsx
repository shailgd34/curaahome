import React, { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Stack } from '@/components/layout/Stack';
import { Grid } from '@/components/layout/Grid';
import { Divider } from '@/components/layout/Divider';
import { Typography } from '@/components/layout/Typography';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { Radio } from '@/components/ui/Radio';
import { Select } from '@/components/ui/Select';
import { Tooltip } from '@/components/ui/Tooltip';
import { Skeleton } from '@/components/ui/Skeleton';
import { ColorSwatch } from '@/components/product/ColorSwatch';
import { QuantitySelector } from '@/components/product/QuantitySelector';
import { Rating } from '@/components/product/Rating';
import { PriceDisplay } from '@/components/product/PriceDisplay';
import { ProductBadge } from '@/components/product/ProductBadge';
import { ProductThumbnail } from '@/components/product/ProductThumbnail';
import { ProductCard } from '@/components/product/ProductCard';
import { Accordion } from '@/components/shared/Accordion';
import { Tabs } from '@/components/shared/Tabs';
import { Modal } from '@/components/shared/Modal';
import { Drawer } from '@/components/shared/Drawer';
import { PRODUCT_DATA, ProductVariant } from '@/data/product';
import { ASSET_CATALOG } from '@/data/assets';
import {
  Sparkles,
  Zap,
  Layers,
  Palette,
  Type,
  Box,
  Image as ImageIcon,
  CheckCircle2,
  ArrowRight,
  Heart,
} from 'lucide-react';

export const DesignSystem: React.FC = () => {
  // Interactive component states for showcase
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    PRODUCT_DATA.variants[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [checkboxChecked, setCheckboxChecked] = useState(true);
  const [radioSelected, setRadioSelected] = useState('option1');
  const [selectValue, setSelectValue] = useState('1000ml');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeAssetCategory, setActiveAssetCategory] = useState<string>('all');
  const [motionTrigger, setMotionTrigger] = useState(false);

  const categories = [
    'all',
    'brand',
    'variants',
    'features',
    'lifestyle',
    'chef',
    'accessories',
    'icons',
  ];

  const filteredAssets =
    activeAssetCategory === 'all'
      ? ASSET_CATALOG
      : ASSET_CATALOG.filter((a) => a.category === activeAssetCategory);

  return (
    <div className="min-h-screen bg-surface text-carbon pb-24">
      {/* Top Phase Header / Banner */}
      <div className="border-b border-border bg-white/60">
        <Container maxWidth="content">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/assets/brand/logo.webp"
                alt="Cüraa Logo"
                className="h-6 w-auto object-contain"
              />
              <span className="h-4 w-px bg-neutral-300" />
              <span className="font-body text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Design System & Architecture
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="brand">PHASE 01 — FOUNDATION ACTIVE</Badge>
              <Badge variant="neutral">Figma MCP Connected</Badge>
            </div>
          </div>
        </Container>
      </div>

      {/* Hero Intro */}
      <Section spacing="md" background="ivory">
        <Container maxWidth="content">
          <div className="max-w-3xl">
            <Badge variant="brand" className="mb-4">
              Internal Architecture Showcase
            </Badge>
            <Typography variant="display" as="h1" className="mb-4 text-carbon">
              Blend Beyond Ordinary.
            </Typography>
            <Typography variant="bodyLarge" color="secondary" className="mb-6">
              Complete production foundation for the Cüraa BlendLabPro 2.0 product page
              redesign. Standardized on Clash Display and General Sans, canonical design tokens,
              8-point layout grids, and a production-ready reusable component library.
            </Typography>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button
                variant="primary"
                onClick={() => setIsModalOpen(true)}
                leadingIcon={<Layers className="h-4 w-4" />}
              >
                Inspect Token Spec Modal
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsDrawerOpen(true)}
                leadingIcon={<Box className="h-4 w-4" />}
              >
                Open Architecture Drawer
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Main Content Sections */}
      <Container maxWidth="content" className="mt-12">
        <Stack gap={48}>
          {/* 1. Color Palette */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Palette className="h-5 w-5 text-brand" />
              <Typography variant="h3">01. Color Foundations & Semantic Tokens</Typography>
            </div>
            <Typography variant="body" color="secondary" className="mb-6">
              High-contrast editorial foundation with deep Carbon, Warm Ivory, and Cüraa Brand Crimson (#FF003C) reserved for primary actions.
            </Typography>

            <Grid cols={4} gap={16}>
              <div className="p-4 rounded-xl border border-border bg-white shadow-subtle">
                <div className="h-16 w-full rounded-md bg-[#FF003C] mb-3 flex items-end p-2 text-white font-body text-xs font-bold">
                  #FF003C
                </div>
                <div className="font-heading font-semibold text-sm">Brand Primary</div>
                <div className="font-body text-xs text-neutral-500">color.brand.primary</div>
              </div>

              <div className="p-4 rounded-xl border border-border bg-white shadow-subtle">
                <div className="h-16 w-full rounded-md bg-[#141414] mb-3 flex items-end p-2 text-white font-body text-xs font-bold">
                  #141414
                </div>
                <div className="font-heading font-semibold text-sm">Carbon Black</div>
                <div className="font-body text-xs text-neutral-500">color.text.primary / inverse</div>
              </div>

              <div className="p-4 rounded-xl border border-border bg-white shadow-subtle">
                <div className="h-16 w-full rounded-md bg-[#F8F6F2] mb-3 flex items-end p-2 text-carbon font-body text-xs font-bold border border-neutral-200">
                  #F8F6F2
                </div>
                <div className="font-heading font-semibold text-sm">Warm Ivory</div>
                <div className="font-body text-xs text-neutral-500">color.background.secondary</div>
              </div>

              <div className="p-4 rounded-xl border border-border bg-white shadow-subtle">
                <div className="h-16 w-full rounded-md bg-[#16834B] mb-3 flex items-end p-2 text-white font-body text-xs font-bold">
                  #16834B
                </div>
                <div className="font-heading font-semibold text-sm">Success Emerald</div>
                <div className="font-body text-xs text-neutral-500">color.status.success</div>
              </div>
            </Grid>
          </div>

          <Divider />

          {/* 2. Typography Specimens */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Type className="h-5 w-5 text-brand" />
              <Typography variant="h3">02. Official Typography Hierarchy</Typography>
            </div>
            <Typography variant="body" color="secondary" className="mb-6">
              Official Clash Display (Headings) and General Sans (Body & Controls) loaded locally via WOFF2.
            </Typography>

            <div className="space-y-6 rounded-xl border border-border bg-white p-8">
              <div className="border-b border-border pb-6">
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Display XL / 96px — Clash Display Semibold
                </span>
                <Typography variant="displayXL" className="text-carbon mt-1">
                  1200W Commercial Torque
                </Typography>
              </div>

              <div className="border-b border-border pb-6">
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  H1 / 64px — Clash Display Semibold
                </span>
                <Typography variant="h1" className="text-carbon mt-1">
                  Blend Beyond Ordinary
                </Typography>
              </div>

              <div className="border-b border-border pb-6">
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  H2 / 48px — Clash Display Semibold
                </span>
                <Typography variant="h2" className="text-carbon mt-1">
                  Engineered with Chef Sanjyot Keer
                </Typography>
              </div>

              <div className="border-b border-border pb-6">
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  H3 / 32px — Clash Display Medium
                </span>
                <Typography variant="h3" className="text-carbon mt-1">
                  SUS304 Stainless Steel 6-Leaf Vortex Blades
                </Typography>
              </div>

              <div className="border-b border-border pb-6">
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Body Large / 18px — General Sans Regular
                </span>
                <Typography variant="bodyLarge" color="secondary" className="mt-1">
                  Aerodynamic dual-channel cooling chambers channel ambient airflow through the 100% pure copper winding, keeping internal motor core temperatures 30% lower under continuous grinding loads.
                </Typography>
              </div>

              <div>
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Body Regular / 16px — General Sans Regular
                </span>
                <Typography variant="body" color="secondary" className="mt-1">
                  Includes 1000ml Tritan™ high-capacity blending jar and 700ml precision grinding jar with ergonomic leakproof Sip & Seal lids.
                </Typography>
              </div>
            </div>
          </div>

          <Divider />

          {/* 3. Reusable UI Components */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Box className="h-5 w-5 text-brand" />
              <Typography variant="h3">03. Buttons & Interactive Controls</Typography>
            </div>
            <Typography variant="body" color="secondary" className="mb-6">
              Accessible, tactile buttons with micro-interactions, typed sizes, states, and icon support.
            </Typography>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Button Variants */}
              <div className="rounded-xl border border-border bg-white p-6">
                <h4 className="font-heading font-semibold text-base mb-4">Button Variants</h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">Primary Red</Button>
                  <Button variant="secondary">Secondary Black</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>

                <h4 className="font-heading font-semibold text-base mt-6 mb-4">Button Sizes</h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small (36px)</Button>
                  <Button size="md">Medium (44px)</Button>
                  <Button size="lg">Large (54px)</Button>
                </div>

                <h4 className="font-heading font-semibold text-base mt-6 mb-4">Button States & Icon Buttons</h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button isLoading>Processing</Button>
                  <Button disabled>Disabled</Button>
                  <Button trailingIcon={<ArrowRight className="h-4 w-4" />}>
                    With Icon
                  </Button>
                  <Tooltip content="Add to wishlist" position="top">
                    <IconButton label="Add to wishlist" variant="outline">
                      <Heart className="h-4 w-4 text-brand" />
                    </IconButton>
                  </Tooltip>
                </div>
              </div>

              {/* Form Controls */}
              <div className="rounded-xl border border-border bg-white p-6 space-y-4">
                <h4 className="font-heading font-semibold text-base mb-2">Form Elements</h4>
                <Input
                  label="Pincode Check"
                  placeholder="Enter 6-digit delivery pincode..."
                  defaultValue="400001"
                  helperText="Express 2-day delivery available in Mumbai"
                />

                <Select
                  label="Jar Configuration"
                  options={[
                    { value: '1000ml', label: '1000ml Blending + 700ml Grinding (Standard)' },
                    { value: 'bundle', label: 'Complete Ecosystem + ChopLab Neo (+₹790)' },
                  ]}
                  value={selectValue}
                  onChange={setSelectValue}
                />

                <div className="flex flex-wrap gap-6 pt-2">
                  <Checkbox
                    label="Include 1-Year Extended Warranty"
                    checked={checkboxChecked}
                    onChange={(e) => setCheckboxChecked(e.target.checked)}
                  />
                  <Radio
                    label="Prepaid UPI (Fast Shipping)"
                    checked={radioSelected === 'option1'}
                    onChange={() => setRadioSelected('option1')}
                  />
                </div>
              </div>
            </div>
          </div>

          <Divider />

          {/* 4. Domain Product Components */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-brand" />
              <Typography variant="h3">04. Product & Purchase Components</Typography>
            </div>
            <Typography variant="body" color="secondary" className="mb-6">
              Domain-specific components for variant switching, live pricing, badges, and rating displays.
            </Typography>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Live Variant Selector & Pricing Box */}
              <div className="rounded-xl border border-border bg-white p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <ProductBadge type="bestseller" />
                    <Rating rating={4.9} reviewCount={1428} size="sm" />
                  </div>

                  <h4 className="font-heading font-semibold text-lg text-carbon mb-2">
                    {PRODUCT_DATA.name}
                  </h4>

                  <PriceDisplay
                    price={PRODUCT_DATA.price}
                    originalPrice={PRODUCT_DATA.originalPrice}
                    size="lg"
                    className="mb-4"
                  />

                  <div className="space-y-2 mb-6">
                    <span className="font-body text-xs font-medium uppercase tracking-wider text-neutral-500">
                      Color: <strong className="text-carbon">{selectedVariant.colorName}</strong>
                    </span>
                    <div className="flex items-center gap-3">
                      {PRODUCT_DATA.variants.map((v) => (
                        <ColorSwatch
                          key={v.id}
                          variant={v}
                          isSelected={selectedVariant.id === v.id}
                          onSelect={setSelectedVariant}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <span className="font-body text-xs font-medium uppercase tracking-wider text-neutral-500">
                      Product Angles (Thumbnails):
                    </span>
                    <div className="flex items-center gap-2">
                      <ProductThumbnail
                        src="/assets/variants/imgi_293_blp2-red-web-24324f387528b4c8.webp"
                        alt="Hero Red"
                        size="sm"
                        isSelected={selectedVariant.id === 'crimson-red'}
                        onClick={() => setSelectedVariant(PRODUCT_DATA.variants[0])}
                      />
                      <ProductThumbnail
                        src="/assets/variants/imgi_256_blp-grey-customized-b43745e442c9ea28.webp"
                        alt="Slate Grey"
                        size="sm"
                        isSelected={selectedVariant.id === 'slate-grey'}
                        onClick={() => setSelectedVariant(PRODUCT_DATA.variants[1])}
                      />
                      <ProductThumbnail
                        src="/assets/products/imgi_92_image.webp"
                        alt="High Angle"
                        size="sm"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-body text-xs font-medium uppercase tracking-wider text-neutral-500">
                      Quantity:
                    </span>
                    <QuantitySelector value={quantity} onChange={setQuantity} />
                  </div>
                </div>

                <Button fullWidth size="lg">
                  Order Now • ₹{(PRODUCT_DATA.price * quantity).toLocaleString('en-IN')}
                </Button>
              </div>

              {/* Product Badges & Trust */}
              <div className="rounded-xl border border-border bg-white p-6 space-y-4">
                <h4 className="font-heading font-semibold text-base mb-4">Brand & Trust Badges</h4>
                <div className="flex flex-col gap-3">
                  <ProductBadge type="warranty" />
                  <ProductBadge type="power" />
                  <ProductBadge type="chef" />
                  <ProductBadge type="bestseller" />
                </div>

                <div className="pt-4 border-t border-border">
                  <h5 className="font-heading font-semibold text-sm mb-3">Skeleton States</h5>
                  <div className="space-y-2">
                    <Skeleton height={20} width="60%" />
                    <Skeleton height={14} width="100%" />
                    <Skeleton height={14} width="85%" />
                  </div>
                </div>
              </div>

              {/* Product Card Foundation */}
              <div>
                <ProductCard
                  id="bundle-card"
                  title="BlendLabPro + ChopLab Ecosystem"
                  subtitle="Complete Culinary Prep Station with 2-in-1 Chopper"
                  price={6489}
                  originalPrice={10299}
                  rating={4.9}
                  reviewCount={310}
                  imageSrc="/assets/accessories/imgi_312_customisation-products-09-1a283cf1f3e92075.webp"
                  badge="Chef Choice"
                />
              </div>
            </div>
          </div>

          <Divider />

          {/* 5. Interactive Composite Components */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Layers className="h-5 w-5 text-brand" />
              <Typography variant="h3">05. Interactive Accordion & Tabs</Typography>
            </div>
            <Typography variant="body" color="secondary" className="mb-6">
              Accessible keyboard-friendly containers animated with Framer Motion.
            </Typography>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Accordion Demo */}
              <div className="rounded-xl border border-border bg-white p-6">
                <h4 className="font-heading font-semibold text-base mb-4">
                  Interactive Specifications Accordion
                </h4>
                <Accordion
                  items={[
                    {
                      id: 'motor',
                      title: '1200W Copper Induction Motor Specifications',
                      content:
                        'Custom engineered 100% pure copper motor operating at up to 22,000 RPM. Features dual-channel aerodynamic thermal exhaust channels to sustain continuous heavy batter grinding without overheating.',
                    },
                    {
                      id: 'warranty',
                      title: '1-Year Doorstep Replacement Guarantee',
                      content:
                        'Cüraa provides complete doorstep support. If any manufacturing defect arises within 365 days, a certified technician will replace your unit at your doorstep with zero shipping fees.',
                    },
                    {
                      id: 'cleaning',
                      title: 'Dishwasher Safe Tritan™ Jars & Vortex Blades',
                      content:
                        'Both 1000ml and 700ml jars are molded from impact-resistant, BPA-free Eastman Tritan™. All blades and lids can be detached in 5 seconds and are 100% dishwasher safe.',
                    },
                  ]}
                  defaultExpanded={['motor']}
                />
              </div>

              {/* Tabs Demo */}
              <div className="rounded-xl border border-border bg-white p-6">
                <h4 className="font-heading font-semibold text-base mb-4">
                  Culinary Recipe Tabs (Sanjyot Keer)
                </h4>
                <Tabs
                  tabs={[
                    {
                      id: 'smoothie',
                      label: 'Silk Berry Smoothie',
                      content: (
                        <div className="space-y-3">
                          <p className="font-body text-sm text-neutral-600">
                            Frozen blueberries, Greek yogurt, chia seeds, and almond milk liquefied in exactly 18 seconds via the SUS304 6-leaf vortex blades.
                          </p>
                          <Badge variant="brand">18 Seconds Liquefaction</Badge>
                        </div>
                      ),
                    },
                    {
                      id: 'batter',
                      label: 'Crisp Dosa Batter',
                      content: (
                        <div className="space-y-3">
                          <p className="font-body text-sm text-neutral-600">
                            Soaked urad dal and parboiled rice pulverized without water pooling or motor stall, maintaining optimal fermentation temperature.
                          </p>
                          <Badge variant="neutral">Heavy Grain Torque</Badge>
                        </div>
                      ),
                    },
                    {
                      id: 'chutney',
                      label: 'Roasted Coconut Chutney',
                      content: (
                        <div className="space-y-3">
                          <p className="font-body text-sm text-neutral-600">
                            Fresh coconut chunks, roasted chana dal, ginger, and green chilies ground to velvet consistency in the 700ml precision jar.
                          </p>
                          <Badge variant="success">Velvet Texture</Badge>
                        </div>
                      ),
                    },
                  ]}
                />
              </div>
            </div>
          </div>

          <Divider />

          {/* 6. Motion Demonstration */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-5 w-5 text-brand" />
              <Typography variant="h3">06. Motion System Tokens</Typography>
            </div>
            <Typography variant="body" color="secondary" className="mb-6">
              Standardized transition tokens adhering to prefers-reduced-motion. Click the button to test easing curves.
            </Typography>

            <div className="rounded-xl border border-border bg-white p-8">
              <Button
                variant="outline"
                onClick={() => setMotionTrigger((prev) => !prev)}
                className="mb-8"
              >
                Trigger Motion Demonstration
              </Button>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-4 rounded-lg bg-ivory border border-neutral-200">
                  <div className="font-heading font-semibold text-sm mb-1">Instant (100ms)</div>
                  <div className="font-body text-xs text-neutral-500 mb-4">Active tap feedback</div>
                  <div
                    className="h-8 w-8 rounded-md bg-brand transition-all duration-100 ease-out"
                    style={{ transform: motionTrigger ? 'translateX(80px) rotate(45deg)' : 'none' }}
                  />
                </div>

                <div className="p-4 rounded-lg bg-ivory border border-neutral-200">
                  <div className="font-heading font-semibold text-sm mb-1">Standard (250ms)</div>
                  <div className="font-body text-xs text-neutral-500 mb-4">Drawer & Accordion expand</div>
                  <div
                    className="h-8 w-8 rounded-md bg-carbon transition-all duration-200"
                    style={{ transform: motionTrigger ? 'translateX(80px) scale(1.2)' : 'none' }}
                  />
                </div>

                <div className="p-4 rounded-lg bg-ivory border border-neutral-200">
                  <div className="font-heading font-semibold text-sm mb-1">Cinematic (700ms)</div>
                  <div className="font-body text-xs text-neutral-500 mb-4">Hero storytelling reveal</div>
                  <div
                    className="h-8 w-8 rounded-md bg-brand transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ transform: motionTrigger ? 'translateX(80px) scale(1.1)' : 'none' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <Divider />

          {/* 7. Centralized Asset Inventory Preview */}
          <div>
            <div className="flex items-center justify-between flex-wrap gap-4 mb-2">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-brand" />
                <Typography variant="h3">07. Verified Asset Catalog Preview</Typography>
              </div>
              <Badge variant="neutral">53 Verified Brand Assets</Badge>
            </div>
            <Typography variant="body" color="secondary" className="mb-6">
              All 53 downloaded master images categorized and indexed in src/data/assets.ts and docs/ASSET_INVENTORY.md.
            </Typography>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveAssetCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-body font-semibold uppercase tracking-wider transition-colors ${
                    activeAssetCategory === cat
                      ? 'bg-carbon text-white'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {cat} ({cat === 'all' ? ASSET_CATALOG.length : ASSET_CATALOG.filter((a) => a.category === cat).length})
                </button>
              ))}
            </div>

            {/* Assets Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredAssets.slice(0, 18).map((asset) => (
                <div
                  key={asset.id}
                  className="group rounded-lg border border-border bg-white p-2 text-center transition-all hover:border-brand hover:shadow-card"
                >
                  <div className="aspect-square w-full rounded bg-ivory/50 p-2 flex items-center justify-center overflow-hidden mb-2">
                    <img
                      src={asset.path}
                      alt={asset.title}
                      className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="font-body text-[11px] font-semibold text-carbon truncate">
                    {asset.id}
                  </div>
                  <div className="font-body text-[10px] text-neutral-400">
                    {asset.width}×{asset.height} • {asset.sizeKb}KB
                  </div>
                </div>
              ))}
            </div>
            {filteredAssets.length > 18 && (
              <p className="text-center font-body text-xs text-neutral-500 mt-4">
                Showing 18 of {filteredAssets.length} assets in this view. Full inventory in docs/ASSET_INVENTORY.md.
              </p>
            )}
          </div>
        </Stack>
      </Container>

      {/* Modal Demo */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Design Token & Variable Manifest"
      >
        <div className="space-y-4">
          <p className="font-body text-sm text-neutral-600">
            Canonical tokens synchronized from <code className="bg-neutral-100 px-1 py-0.5 rounded text-xs">src/design-system/tokens.json</code> to CSS variables and Figma token collections.
          </p>
          <div className="rounded-lg bg-neutral-900 p-4 text-xs font-mono text-emerald-400 overflow-x-auto max-h-60">
            <pre>
{`{
  "color.brand.primary": "#FF003C",
  "color.text.primary": "#141414",
  "color.bg.secondary": "#F8F6F2",
  "typography.fontFamily.heading": "'Clash Display'",
  "typography.fontFamily.body": "'General Sans'",
  "layout.desktop.maxWidth": "1320px",
  "layout.desktop.columns": 12,
  "spacing.8point": [4, 8, 12, 16, 24, 32, 48, 64, 96, 120]
}`}
            </pre>
          </div>
          <div className="flex justify-end pt-2">
            <Button size="sm" onClick={() => setIsModalOpen(false)}>
              Close Inspector
            </Button>
          </div>
        </div>
      </Modal>

      {/* Drawer Demo */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Phase 01 Technical Verification"
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <h4 className="font-heading font-semibold text-sm text-carbon">Verification Checklist</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-body text-neutral-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>53 Assets Cataloged & Classified</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-body text-neutral-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Official Clash Display & General Sans WOFF2 Local Hosting</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-body text-neutral-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>10 Project Documentation Specs Created in docs/</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-body text-neutral-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Reusable UI, Layout & Product React Components Tested</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-body text-neutral-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Figma Variables & Mapping Manifest Prepared</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <h4 className="font-heading font-semibold text-sm text-carbon mb-2">Next Phase</h4>
            <p className="font-body text-xs text-neutral-600 mb-4">
              Phase 02 will focus exclusively on Section 01 (Announcement Bar & Header) and Section 02 (Product Hero & Interactive Purchase Experience).
            </p>
            <Button fullWidth size="sm" onClick={() => setIsDrawerOpen(false)}>
              Close Panel
            </Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export default DesignSystem;
