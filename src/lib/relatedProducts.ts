import type { Product } from '@/types/product';

export interface RelatedItem {
  id: string;
  brand: string;
  price: number;
  description: string;
  rating: number;
  sold: number;
  image: string;
}

const TEMPLATES: Omit<RelatedItem, 'image' | 'id'>[] = [
  {
    brand: 'Whistle',
    price: 26,
    description: 'Wide Leg Cropped Jeans, Denim',
    rating: 4.8,
    sold: 1238,
  },
  {
    brand: 'John Lewis ANYDAY',
    price: 26,
    description: 'Long Sleeve Utility Shirt, Navy, 6',
    rating: 4.8,
    sold: 1238,
  },
  {
    brand: 'John Lewis ANYDAY',
    price: 32,
    description: 'Stripe Curved Hem Shirt, Blue',
    rating: 4.5,
    sold: 620,
  },
  {
    brand: 'John Lewis ANYDAY',
    price: 40,
    description: 'Denim Overshirt, Mid Wash',
    rating: 4.6,
    sold: 238,
  },
  { brand: 'John Lewis', price: 79, description: 'Linen Blazer, Navy', rating: 4.8, sold: 1238 },
];

// placeholder items since the API has no related-products endpoint
export function buildRelatedItems(product: Product, offset = 0): RelatedItem[] {
  const pool = [...product.categories.map((c) => c.thumb), product.thumb, ...product.images].filter(
    Boolean,
  );

  return TEMPLATES.map((template, index) => ({
    ...template,
    id: `related-${offset}-${index}`,
    image: pool.length ? pool[(index + offset) % pool.length] : '',
  }));
}
