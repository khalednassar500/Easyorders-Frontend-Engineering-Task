import { memo } from 'react';
import type { Product, Selection, Variation } from '@/types/product';
import { capitalize } from '@/lib/format';
import { isOptionAvailable } from '@/lib/variants';

interface VariationSelectorProps {
  product: Product;
  selection: Selection;
  onSelect: (variationName: string, optionName: string) => void;
  onOpenSizeGuide: () => void;
  invalid: string[];
}

function VariationGroup({
  product,
  variation,
  selection,
  onSelect,
  onOpenSizeGuide,
  invalid,
}: VariationSelectorProps & { variation: Variation }) {
  const chosen = selection[variation.name];
  const isImage = variation.type === 'image';
  const isSize = variation.name.toLowerCase() === 'size';
  const labelId = `variation-${variation.id}`;

  return (
    <div className="flex flex-col gap-[18px]">
      <div className="flex items-center justify-between">
        <p id={labelId} className="font-display text-xl font-semibold leading-[1.2] text-muted">
          <span className="font-sans font-medium">{capitalize(variation.name)}: </span>
          <span className="font-sans font-semibold text-ink-soft">
            {chosen ? capitalize(chosen) : 'Select'}
          </span>
        </p>
        {isSize && (
          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="text-base font-medium leading-[1.2] text-text-2 underline hover:text-ink"
          >
            View Size Chart
          </button>
        )}
      </div>

      <div
        role="radiogroup"
        aria-labelledby={labelId}
        className="flex flex-wrap gap-x-[14px] gap-y-3"
      >
        {variation.props.map((option) => {
          const selected = chosen === option.name;
          const available = isOptionAvailable(product, selection, variation.name, option.name);

          const base =
            'relative h-10 w-[75px] shrink-0 rounded-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed';
          const unavailable = !available
            ? "opacity-40 after:absolute after:inset-0 after:content-[''] after:bg-[linear-gradient(to_top_right,transparent_48%,#8f8f8f_49%,#8f8f8f_51%,transparent_52%)]"
            : '';

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${capitalize(variation.name)} ${capitalize(option.name)}${
                available ? '' : ' (unavailable)'
              }`}
              disabled={!available}
              onClick={() => onSelect(variation.name, option.name)}
              className={`${base} ${unavailable} ${
                isImage
                  ? selected
                    ? 'border border-ink bg-white'
                    : 'overflow-hidden bg-chip hover:ring-1 hover:ring-line-strong'
                  : selected
                    ? 'border border-text-3 bg-chip text-xl font-semibold text-ink'
                    : 'border border-line bg-white text-xl font-semibold text-text-2 hover:border-line-strong'
              }`}
            >
              {isImage ? (
                <span
                  className={`absolute bg-chip bg-cover bg-center ${
                    selected
                      ? 'left-1/2 top-1/2 h-7 w-[63px] -translate-x-1/2 -translate-y-1/2 rounded-md'
                      : 'inset-0'
                  }`}
                  style={option.value ? { backgroundImage: `url("${option.value}")` } : undefined}
                />
              ) : (
                option.name
              )}
            </button>
          );
        })}
      </div>

      {invalid.includes(variation.name) && (
        <p role="alert" className="-mt-2 text-sm font-medium text-red-600">
          Please select a {variation.name.toLowerCase()}.
        </p>
      )}
    </div>
  );
}

function VariationSelectorBase(props: VariationSelectorProps) {
  return (
    <div className="flex flex-col gap-10">
      {props.product.variations.map((variation) => (
        <VariationGroup key={variation.id} {...props} variation={variation} />
      ))}
    </div>
  );
}

export const VariationSelector = memo(VariationSelectorBase);
