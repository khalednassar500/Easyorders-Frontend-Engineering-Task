import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Review, ReviewSummary } from '@/types/product';
import { REVIEW_TOPICS } from '@/lib/reviews';
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  StarIcon,
  ThumbsUpIcon,
} from '@/components/ui/Icons';
import { StarRow } from '@/components/ui/Rating';
import { ReviewSummaryCard } from './ReviewSummaryCard';

const PAGE_SIZE = 4;

type Sort = 'newest' | 'helpful' | 'highest';
const SORTS: { id: Sort; label: string }[] = [
  { id: 'newest', label: 'Newest' },
  { id: 'helpful', label: 'Most Helpful' },
  { id: 'highest', label: 'Highest Rated' },
];

function Checkbox({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-base leading-[1.6] text-ink-black">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="flex h-5 w-5 items-center justify-center rounded border border-line-strong bg-white text-white transition peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
        {checked && <CheckIcon size={14} />}
      </span>
      {children}
    </label>
  );
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

interface ReviewsSectionProps {
  reviews: Review[];
  summary: ReviewSummary;
}

export function ReviewsSection({ reviews, summary }: ReviewsSectionProps) {
  const [ratings, setRatings] = useState<number[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>('newest');
  const [page, setPage] = useState(1);
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const hasTopics = reviews.some((r) => r.topics?.length);

  const visible = useMemo(() => {
    const filtered = reviews.filter(
      (r) =>
        (ratings.length === 0 || ratings.includes(r.rating)) &&
        (topics.length === 0 || r.topics?.some((t) => topics.includes(t))),
    );
    if (sort === 'helpful') return [...filtered].sort((a, b) => b.likes - a.likes);
    if (sort === 'highest') return [...filtered].sort((a, b) => b.rating - a.rating);
    return filtered;
  }, [reviews, ratings, topics, sort]);

  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const resetPage = () => setPage(1);

  return (
    <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-4 lg:px-0">
      <ReviewSummaryCard summary={summary} />

      <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
        <aside
          aria-label="Reviews filter"
          className="h-fit w-full shrink-0 rounded-lg border border-line p-6 lg:w-[278px]"
        >
          <h3 className="text-xl font-semibold leading-[1.4] text-ink-black">Reviews Filter</h3>
          <hr className="my-4 border-line" />

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-base font-semibold leading-[1.4] text-ink-black">
              Rating
            </legend>
            {[5, 4, 3, 2, 1].map((star) => (
              <Checkbox
                key={star}
                checked={ratings.includes(star)}
                onChange={() => {
                  setRatings((r) => toggle(r, star));
                  resetPage();
                }}
              >
                <StarIcon size={18} className="text-star" />
                {star}
              </Checkbox>
            ))}
          </fieldset>

          {hasTopics && (
            <>
              <hr className="my-6 border-line" />
              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-base font-semibold leading-[1.4] text-ink-black">
                  Review Topics
                </legend>
                {REVIEW_TOPICS.map((topic) => (
                  <Checkbox
                    key={topic}
                    checked={topics.includes(topic)}
                    onChange={() => {
                      setTopics((t) => toggle(t, topic));
                      resetPage();
                    }}
                  >
                    {topic}
                  </Checkbox>
                ))}
              </fieldset>
            </>
          )}
        </aside>

        <section aria-labelledby="review-list-heading" className="min-w-0 flex-1">
          <div className="flex flex-col gap-4">
            <h3
              id="review-list-heading"
              className="text-xl font-semibold leading-[1.4] text-ink-black"
            >
              Review Lists
            </h3>
            <div role="radiogroup" aria-label="Sort reviews" className="flex flex-wrap gap-3">
              {SORTS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={sort === option.id}
                  onClick={() => {
                    setSort(option.id);
                    resetPage();
                  }}
                  className={`h-[42px] rounded-lg border px-4 text-base font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    sort === option.id
                      ? 'border-ink bg-ink text-white'
                      : 'border-line text-text-2 hover:border-line-strong'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {pageItems.length === 0 ? (
            <p className="mt-10 text-base text-body">No reviews match the selected filters.</p>
          ) : (
            <ul className="mt-8 divide-y divide-line">
              {pageItems.map((review) => {
                const isLiked = liked.has(review.id);
                return (
                  <li
                    key={review.id}
                    className="flex flex-col justify-between gap-6 py-8 first:pt-0 sm:flex-row"
                  >
                    <div className="flex max-w-[420px] flex-col gap-4">
                      <StarRow value={review.rating} />
                      <div className="flex flex-col gap-1">
                        <p className="text-base font-semibold leading-[1.6] text-ink-black">
                          {review.title}
                        </p>
                        <p className="text-base leading-[1.6] text-body">{review.body}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-chip text-sm font-semibold text-text-2"
                          aria-hidden="true"
                        >
                          {review.author.charAt(0)}
                        </span>
                        <span className="text-base font-medium leading-[1.6] text-ink-black">
                          {review.author}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setLiked((set) => {
                          const next = new Set(set);
                          if (next.has(review.id)) next.delete(review.id);
                          else next.add(review.id);
                          return next;
                        })
                      }
                      aria-pressed={isLiked}
                      aria-label={`Mark review by ${review.author} as helpful`}
                      className={`flex h-[50px] items-center gap-2 self-start rounded-lg border px-4 text-base font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:self-end ${
                        isLiked
                          ? 'border-ink bg-chip text-ink'
                          : 'border-line text-text-2 hover:border-line-strong'
                      }`}
                    >
                      <ThumbsUpIcon size={22} />
                      {review.likes + (isLiked ? 1 : 0)}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {pageCount > 1 && (
            <nav
              aria-label="Reviews pagination"
              className="mt-6 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink disabled:opacity-40"
              >
                <ChevronLeftIcon size={18} />
              </button>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  aria-current={n === currentPage ? 'page' : undefined}
                  className={`h-11 w-11 rounded-lg border text-base font-medium ${
                    n === currentPage
                      ? 'border-ink bg-ink text-white'
                      : 'border-line text-text-2 hover:border-line-strong'
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === pageCount}
                aria-label="Next page"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink disabled:opacity-40"
              >
                <ChevronRightIcon size={18} />
              </button>
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
