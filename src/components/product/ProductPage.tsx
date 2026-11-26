import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Product, Selection } from '@/types/product';
import { useCartStore } from '@/store/cartStore';
import { useUiStore } from '@/store/uiStore';
import {
  findVariant,
  getDefaultSelection,
  getGalleryImages,
  getMaxQuantity,
  getPricing,
  getSelectionImage,
  isSelectionComplete,
  selectOption,
} from '@/lib/variants';
import { splitProductName } from '@/lib/text';
import { SAMPLE_REVIEWS, SAMPLE_SUMMARY, buildSummary, normalizeReviews } from '@/lib/reviews';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { RelatedProducts } from '@/components/sections/RelatedProducts';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { ImageGallery } from './ImageGallery';
import { ProductInfo } from './ProductInfo';

const SOLD_COUNT = 1238;

function Divider() {
  return <hr className="mx-auto my-20 w-full max-w-page border-0 border-t border-line" />;
}

export function ProductPage({ product }: { product: Product }) {
  const [selection, setSelection] = useState<Selection>(() => getDefaultSelection(product));
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [invalid, setInvalid] = useState<string[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useUiStore((s) => s.openCart);
  const showToast = useUiStore((s) => s.showToast);

  const images = useMemo(() => getGalleryImages(product), [product]);
  const variant = useMemo(() => findVariant(product, selection), [product, selection]);
  const maxQuantity = getMaxQuantity(product, variant);
  const currency = product.custom_currency || undefined;
  const { title } = splitProductName(product.name);

  const reviews = useMemo(() => {
    const real = normalizeReviews(product.reviews);
    return real.length ? real : SAMPLE_REVIEWS;
  }, [product.reviews]);
  const summary = useMemo(
    () => (product.reviews?.length ? buildSummary(reviews) : SAMPLE_SUMMARY),
    [product.reviews, reviews],
  );

  useEffect(() => {
    setQuantity((q) => Math.min(Math.max(q, 1), maxQuantity));
  }, [maxQuantity]);

  const handleSelect = useCallback(
    (variationName: string, optionName: string) => {
      setSelection((current) => selectOption(product, current, variationName, optionName));
      setInvalid((list) => list.filter((name) => name !== variationName));
      setFormError(null);

      const variation = product.variations.find((v) => v.name === variationName);
      const image =
        variation?.type === 'image'
          ? variation.props.find((p) => p.name === optionName)?.value
          : undefined;
      const index = image ? images.indexOf(image) : -1;
      if (index >= 0) setActiveImage(index);
    },
    [product, images],
  );

  const addToCart = useCallback((): boolean => {
    if (!isSelectionComplete(product, selection)) {
      const missing = product.variations.filter((v) => !selection[v.name]).map((v) => v.name);
      setInvalid(missing);
      setFormError(null);
      showToast(`Please select ${missing.join(' and ')}`, 'error');
      return false;
    }

    const match = findVariant(product, selection);
    if (product.variants.length > 0 && !match) {
      setFormError('This combination is not available. Please choose another option.');
      return false;
    }

    const pricing = getPricing(product, match);
    addItem(
      {
        key: match?.id ?? product.id,
        productId: product.id,
        name: product.name,
        image: getSelectionImage(product, selection),
        options: selection,
        unitPrice: pricing.current,
        originalPrice: pricing.original,
        maxQuantity: getMaxQuantity(product, match),
        currency,
      },
      quantity,
    );
    setInvalid([]);
    setFormError(null);
    showToast(`${title} added to cart`);
    return true;
  }, [product, selection, quantity, addItem, showToast, currency, title]);

  const checkout = useCallback(() => {
    if (addToCart()) openCart();
  }, [addToCart, openCart]);

  return (
    <>
      <Breadcrumbs trail={['Homepage', ...categoryTrail(product)]} current={title} />

      <main className="pt-[31px]">
        <div className="mx-auto flex w-full max-w-page flex-col gap-10 px-4 lg:flex-row lg:justify-between lg:px-0">
          <ImageGallery
            images={images}
            alt={product.name}
            activeIndex={activeImage}
            onChange={setActiveImage}
          />
          <ProductInfo
            product={product}
            selection={selection}
            variant={variant}
            quantity={quantity}
            maxQuantity={maxQuantity}
            rating={summary.average}
            sold={SOLD_COUNT}
            invalid={invalid}
            formError={formError}
            onSelect={handleSelect}
            onQuantityChange={setQuantity}
            onAddToCart={addToCart}
            onCheckout={checkout}
          />
        </div>

        <Divider />
        <RelatedProducts product={product} title="Related Product" />
        <Divider />
        <ReviewsSection reviews={reviews} summary={summary} />
        <Divider />
        <RelatedProducts product={product} title="Popular this week" offset={2} />
      </main>
    </>
  );
}

function categoryTrail(product: Product): string[] {
  const names = Array.from(new Set(product.categories.map((c) => c.name)));
  return names.slice(0, 2);
}
