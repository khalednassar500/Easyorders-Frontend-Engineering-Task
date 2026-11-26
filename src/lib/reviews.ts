import type { ApiReview, Review, ReviewSummary } from '@/types/product';

// fallback reviews when the API returns none
const BASE_REVIEWS: Review[] = [
  {
    id: 's1',
    rating: 5,
    title: 'This is amazing product I have.',
    body: 'Fits true to size and feels premium.',
    author: 'Darrell Steward',
    likes: 128,
  },
  {
    id: 's2',
    rating: 5,
    title: 'This is amazing product I have.',
    body: 'Comfortable from the first day.',
    author: 'Kristin Watson',
    likes: 82,
  },
  {
    id: 's3',
    rating: 4,
    title: 'This is amazing product I have.',
    body: 'Great quality for the price.',
    author: 'Jacob Jones',
    likes: 9,
  },
  {
    id: 's4',
    rating: 3,
    title: 'This is amazing product I have.',
    body: 'Nice look, delivery was a bit slow.',
    author: 'Marvin McKinney',
    likes: 124,
  },
];

export const REVIEW_TOPICS = [
  'Product Quality',
  'Seller Services',
  'Product Price',
  'Shipment',
  'Match with Description',
] as const;

export const SAMPLE_REVIEWS: Review[] = [...BASE_REVIEWS, ...BASE_REVIEWS].map((review, index) => ({
  ...review,
  id: `s${index + 1}`,
  topics: [REVIEW_TOPICS[index % REVIEW_TOPICS.length]],
}));

export const SAMPLE_SUMMARY: ReviewSummary = {
  average: 4.5,
  total: 1250,
  distribution: { 5: 2823, 4: 38, 3: 4, 2: 0, 1: 0 },
};

export function normalizeReviews(reviews: ApiReview[] | undefined): Review[] {
  if (!reviews?.length) return [];
  return reviews.map((r, index) => ({
    id: r.id ?? `r${index}`,
    rating: Math.min(5, Math.max(1, Math.round(r.rating ?? 5))),
    title: (r.comment ?? r.body ?? r.text ?? '').split('\n')[0].slice(0, 80) || 'Review',
    body: r.comment ?? r.body ?? r.text ?? '',
    author: r.name ?? r.customer_name ?? 'Customer',
    likes: 0,
  }));
}

export function buildSummary(reviews: Review[]): ReviewSummary {
  const distribution: ReviewSummary['distribution'] = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;
  for (const review of reviews) {
    const star = review.rating as 1 | 2 | 3 | 4 | 5;
    distribution[star] += 1;
    sum += review.rating;
  }
  return {
    average: reviews.length ? Math.round((sum / reviews.length) * 10) / 10 : 0,
    total: reviews.length,
    distribution,
  };
}

export function formatReviewCount(total: number): string {
  if (total >= 1000)
    return `${(total / 1000)
      .toFixed(2)
      .replace(/\.?0+$/, '')
      .replace('.', ',')}k`;
  return String(total);
}
