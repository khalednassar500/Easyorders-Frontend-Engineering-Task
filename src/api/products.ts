import type { Product } from '@/types/product';

const BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api/v1').replace(/\/$/, '');
const THEME = import.meta.env.VITE_STORE_THEME || 'clear-theme';

export const DEFAULT_SLUG = import.meta.env.VITE_PRODUCT_SLUG || 'Sneakers12';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function normalizeProduct(raw: Partial<Product>): Product {
  return {
    id: raw.id ?? '',
    name: raw.name ?? '',
    slug: raw.slug ?? '',
    price: raw.price ?? 0,
    sale_price: raw.sale_price ?? 0,
    description: raw.description ?? '',
    thumb: raw.thumb ?? '',
    images: raw.images ?? [],
    quantity: raw.quantity ?? 0,
    track_stock: raw.track_stock ?? false,
    disable_orders_for_no_stock: raw.disable_orders_for_no_stock ?? false,
    custom_currency: raw.custom_currency ?? '',
    variations: raw.variations ?? [],
    variants: raw.variants ?? [],
    categories: raw.categories ?? [],
    reviews: raw.reviews ?? [],
  };
}

export async function fetchProduct(slug: string, signal?: AbortSignal): Promise<Product> {
  const url = `${BASE_URL}/products/slug/${THEME}/${encodeURIComponent(slug)}?join=reviews`;
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });

  if (!response.ok) {
    const message =
      response.status === 404
        ? 'This product could not be found.'
        : `The store returned an error (${response.status}).`;
    throw new ApiError(message, response.status);
  }

  const data = (await response.json()) as Partial<Product>;
  if (!data || !data.id) throw new ApiError('The store returned an unexpected response.', 502);
  return normalizeProduct(data);
}
