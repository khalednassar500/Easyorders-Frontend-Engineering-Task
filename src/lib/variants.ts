import type { Product, Selection, Variant } from '@/types/product';

const DEFAULT_MAX_QTY = 10;

export function variantOptions(variant: Variant): Selection {
  return Object.fromEntries(variant.variation_props.map((p) => [p.variation, p.variation_prop]));
}

function matches(variant: Variant, selection: Selection): boolean {
  const options = variantOptions(variant);
  return Object.entries(selection).every(([name, option]) => options[name] === option);
}

export function isSelectionComplete(product: Product, selection: Selection): boolean {
  return product.variations.every((v) => Boolean(selection[v.name]));
}

export function findVariant(product: Product, selection: Selection): Variant | undefined {
  if (!isSelectionComplete(product, selection)) return undefined;
  return product.variants.find((variant) => matches(variant, selection));
}

export function canOrder(product: Product, variant: Variant): boolean {
  if (!(product.track_stock && product.disable_orders_for_no_stock)) return true;
  return variant.quantity > 0;
}

export function isOptionAvailable(
  product: Product,
  selection: Selection,
  variationName: string,
  optionName: string,
): boolean {
  const others = Object.fromEntries(
    Object.entries(selection).filter(([name]) => name !== variationName),
  );
  const candidate = { ...others, [variationName]: optionName };
  return product.variants.some(
    (variant) => matches(variant, candidate) && canOrder(product, variant),
  );
}

export function getDefaultSelection(product: Product): Selection {
  const first = product.variants.find((variant) => canOrder(product, variant));
  return first ? variantOptions(first) : {};
}

export function selectOption(
  product: Product,
  selection: Selection,
  variationName: string,
  optionName: string,
): Selection {
  const next: Selection = { ...selection, [variationName]: optionName };
  for (const variation of product.variations) {
    if (variation.name === variationName) continue;
    const chosen = next[variation.name];
    if (chosen && !isOptionAvailable(product, next, variation.name, chosen)) {
      delete next[variation.name];
    }
  }
  return next;
}

export interface Pricing {
  current: number;
  original: number | null;
}

export function getPricing(product: Product, variant?: Variant): Pricing {
  const listPrice = variant?.price ?? product.price;
  let current = listPrice;

  if (variant && variant.sale_price > 0) {
    current = variant.sale_price;
  } else if (product.sale_price > 0 && listPrice === product.price) {
    current = product.sale_price;
  }

  return { current, original: current < listPrice ? listPrice : null };
}

export function getMaxQuantity(product: Product, variant?: Variant): number {
  if (product.track_stock && variant && variant.quantity > 0) return variant.quantity;
  return DEFAULT_MAX_QTY;
}

export interface StockStatus {
  label: string;
  tone: 'in' | 'low' | 'out';
}

export function getStockStatus(product: Product, variant?: Variant): StockStatus {
  if (!product.track_stock) return { label: 'In stock', tone: 'in' };
  const quantity = variant?.quantity ?? product.quantity;
  if (quantity <= 0) {
    return product.disable_orders_for_no_stock
      ? { label: 'Out of stock', tone: 'out' }
      : { label: 'Available on backorder', tone: 'low' };
  }
  if (quantity <= 5) return { label: `Only ${quantity} left`, tone: 'low' };
  return { label: 'In stock', tone: 'in' };
}

export function getGalleryImages(product: Product): string[] {
  const colorImages = product.variations
    .filter((v) => v.type === 'image')
    .flatMap((v) => v.props.map((p) => p.value))
    .filter((v): v is string => Boolean(v));

  return Array.from(new Set([...product.images, product.thumb, ...colorImages].filter(Boolean)));
}

export function getSelectionImage(product: Product, selection: Selection): string {
  for (const variation of product.variations) {
    if (variation.type !== 'image') continue;
    const prop = variation.props.find((p) => p.name === selection[variation.name]);
    if (prop?.value) return prop.value;
  }
  return product.thumb || product.images[0] || '';
}
