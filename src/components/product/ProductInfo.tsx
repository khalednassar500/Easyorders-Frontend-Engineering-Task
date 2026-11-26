import { useState } from 'react';
import type { Product, Selection, Variant } from '@/types/product';
import { formatCompact, formatPrice } from '@/lib/format';
import { getPricing, getStockStatus } from '@/lib/variants';
import { sanitizeHtml, splitProductName } from '@/lib/text';
import { StarIcon } from '@/components/ui/Icons';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { InfoDialog } from '@/components/ui/InfoDialog';
import { Description } from './Description';
import { VariationSelector } from './VariationSelector';

interface ProductInfoProps {
  product: Product;
  selection: Selection;
  variant?: Variant;
  quantity: number;
  maxQuantity: number;
  rating: number;
  sold: number;
  invalid: string[];
  formError: string | null;
  onSelect: (variationName: string, optionName: string) => void;
  onQuantityChange: (value: number) => void;
  onAddToCart: () => void;
  onCheckout: () => void;
}

const stockColors = {
  in: 'bg-emerald-500',
  low: 'bg-amber-500',
  out: 'bg-red-500',
} as const;

export function ProductInfo({
  product,
  selection,
  variant,
  quantity,
  maxQuantity,
  rating,
  sold,
  invalid,
  formError,
  onSelect,
  onQuantityChange,
  onAddToCart,
  onCheckout,
}: ProductInfoProps) {
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const { brand, title } = splitProductName(product.name);
  const { current, original } = getPricing(product, variant);
  const stock = getStockStatus(product, variant);
  const currency = product.custom_currency || undefined;
  const soldOut = stock.tone === 'out';

  return (
    <div className="flex w-full flex-col gap-[38px] lg:max-w-[520px]">
      <div className="flex flex-col gap-14">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                {brand && (
                  <p className="text-base font-medium leading-[1.2] tracking-[0.16px] text-muted">
                    {brand}
                  </p>
                )}
                <h1 className="text-[28px] font-semibold leading-[1.2] tracking-[-0.18px] text-ink-soft sm:text-4xl">
                  {title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <div className="flex items-center gap-4">
                  {original !== null && (
                    <span className="text-lg font-medium leading-[1.2] text-body line-through">
                      <span className="sr-only">Original price </span>
                      {formatPrice(original, currency)}
                    </span>
                  )}
                  <span className="text-[28px] font-semibold leading-[1.2] text-ink">
                    <span className="sr-only">Current price </span>
                    {formatPrice(current, currency)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xl leading-none text-body">
                  <span>{formatCompact(sold)} Sold</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-line-strong" aria-hidden="true" />
                  <span className="flex items-center gap-1 text-2xl font-semibold text-ink">
                    <StarIcon size={24} className="text-star" />
                    {rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
            <hr className="border-0 border-t border-dashed border-line-strong" />
          </div>

          <div className="flex flex-col gap-10">
            <Description html={product.description} />
            <VariationSelector
              product={product}
              selection={selection}
              onSelect={onSelect}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
              invalid={invalid}
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-xl font-medium text-muted">Qty:</span>
              <QuantityStepper
                value={quantity}
                max={maxQuantity}
                onChange={onQuantityChange}
                label={title}
              />
            </div>
            <p className="flex items-center gap-2 text-base font-medium text-text-2">
              <span
                className={`h-2 w-2 rounded-full ${stockColors[stock.tone]}`}
                aria-hidden="true"
              />
              {stock.label}
            </p>
          </div>

          {formError && (
            <p role="alert" className="-mb-2 text-sm font-medium text-red-600">
              {formError}
            </p>
          )}

          <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
            <button
              type="button"
              onClick={onAddToCart}
              disabled={soldOut}
              className="h-[58px] rounded-lg bg-ink text-xl font-semibold text-white transition hover:bg-ink-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-line-strong sm:w-[296px]"
            >
              Add To Cart
            </button>
            <button
              type="button"
              onClick={onCheckout}
              disabled={soldOut}
              className="h-[58px] rounded-lg border border-line-strong bg-white text-xl font-medium text-text-3 transition hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:text-line-strong sm:w-[200px]"
            >
              Checkout Now
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={() => setDeliveryOpen(true)}
          className="self-start text-base font-medium leading-[1.2] text-subtle underline hover:text-ink"
        >
          Delivery T&amp;C
        </button>

        {product.categories.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Categories">
            {Array.from(new Map(product.categories.map((c) => [c.slug, c])).values()).map((c) => (
              <li
                key={c.slug}
                className="rounded-full border border-line px-3 py-1 text-sm text-body"
              >
                {c.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      <InfoDialog open={deliveryOpen} onClose={() => setDeliveryOpen(false)} title="Delivery T&C">
        <div
          className="text-base leading-[1.4] text-body [&_a]:underline [&_li]:mb-1 [&_p]:mb-2 [&_strong]:font-semibold [&_strong]:text-ink-soft [&_ul]:list-disc [&_ul]:pl-5"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.description) }}
        />
      </InfoDialog>

      <InfoDialog open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} title="Size guide">
        <p className="text-base leading-[1.4] text-body">
          Sizes are listed in the store&apos;s own sizing. If you are between two sizes, we suggest
          choosing the larger one. Contact the store through the channels listed in the delivery
          terms for exact measurements.
        </p>
      </InfoDialog>
    </div>
  );
}
