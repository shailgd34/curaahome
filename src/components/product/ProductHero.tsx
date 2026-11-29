import React, { useState } from 'react';
import { PRODUCT_DATA, ProductVariant } from '@/data/product';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductPurchaseInfo } from '@/components/product/ProductPurchaseInfo';
import { MobilePurchaseBar } from '@/components/product/MobilePurchaseBar';
import { cn } from '@/utils/cn';

export interface ProductHeroProps {
  className?: string;
}

export const ProductHero: React.FC<ProductHeroProps> = ({ className }) => {
  // Variant management shared between Gallery and Purchase Info
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    PRODUCT_DATA.variants[0]
  );

  const handleVariantChange = (variant: ProductVariant) => {
    setSelectedVariant(variant);
  };

  return (
    <div className={cn('w-full bg-[#F7F5F1] py-8 lg:py-12 border-b border-[#E0DDD8]', className)}>
      {/* Product Hero 2-Column Desktop Layout (1440px, 12-Column Grid, 58:42 Split) */}
      <section
        id="purchase"
        aria-label="Product Showcase & Purchase"
        className="w-full"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 xl:px-[70px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-start">
            {/* Left Column: Product Gallery (~58% Desktop width, Sticky on Desktop) */}
            <div className="lg:col-span-7 w-full lg:sticky lg:top-24">
              <ProductGallery
                selectedVariantId={selectedVariant.id}
                className="w-full"
              />
            </div>

            {/* Right Column: Product Purchase Info (~42% Desktop width) */}
            <div className="lg:col-span-5 w-full">
              <ProductPurchaseInfo
                selectedVariant={selectedVariant}
                onVariantChange={handleVariantChange}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Floating Bottom Mobile Purchase Bar when scrolled */}
      <MobilePurchaseBar
        price={PRODUCT_DATA.price}
        originalPrice={PRODUCT_DATA.originalPrice}
        onBuyNow={() => {
          alert(`Proceeding to checkout for ${selectedVariant.name}`);
        }}
      />
    </div>
  );
};

export default ProductHero;
