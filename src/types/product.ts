export interface VariationProp {
  id: string;
  name: string;
  variation_id: string;
  value?: string;
}

export interface Variation {
  id: string;
  name: string;
  product_id: string;
  type: 'image' | 'button' | string;
  props: VariationProp[];
}

export interface VariantProp {
  id: string;
  variation: string;
  variation_prop: string;
  product_variant_id: string;
}

export interface Variant {
  id: string;
  product_id: string;
  price: number;
  sale_price: number; // 0 when no variant sale price is set
  quantity: number;
  variation_props: VariantProp[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  thumb: string;
}

export interface ApiReview {
  id?: string;
  rating?: number;
  comment?: string;
  body?: string;
  text?: string;
  name?: string;
  customer_name?: string;
  created_at?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  sale_price: number;
  description: string;
  thumb: string;
  images: string[];
  quantity: number;
  track_stock: boolean;
  disable_orders_for_no_stock: boolean;
  custom_currency: string;
  variations: Variation[];
  variants: Variant[];
  categories: Category[];
  reviews?: ApiReview[];
}

export type Selection = Record<string, string>;

export interface Review {
  id: string;
  rating: number;
  title: string;
  body: string;
  author: string;
  likes: number;
  topics?: string[];
}

export interface ReviewSummary {
  average: number;
  total: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}
