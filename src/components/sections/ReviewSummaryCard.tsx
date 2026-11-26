import type { ReviewSummary } from '@/types/product';
import { formatCompact } from '@/lib/format';
import { formatReviewCount } from '@/lib/reviews';
import { StarIcon } from '@/components/ui/Icons';
import { StarRow } from '@/components/ui/Rating';

const RADIUS = 39;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function RatingRing({ value }: { value: number }) {
  const progress = Math.min(Math.max(value / 5, 0), 1);
  return (
    <div className="relative h-[84px] w-[84px] shrink-0">
      <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="42" cy="42" r={RADIUS} fill="none" stroke="#e4e9ee" strokeWidth="6" />
        <circle
          cx="42"
          cy="42"
          r={RADIUS}
          fill="none"
          stroke="#ffa439"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${CIRCUMFERENCE * progress} ${CIRCUMFERENCE}`}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xl font-semibold leading-[1.4] text-ink-black">
        {value.toFixed(1)}
      </span>
    </div>
  );
}

export function ReviewSummaryCard({ summary }: { summary: ReviewSummary }) {
  const stars = [5, 4, 3, 2, 1] as const;
  const max = Math.max(...stars.map((s) => summary.distribution[s]), 1);

  return (
    <section aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="mb-6 text-[28px] font-semibold leading-[1.2] text-ink">
        Product Reviews
      </h2>

      <div className="flex flex-col gap-8 rounded-lg border-[0.8px] border-dashed border-line-strong p-6 lg:flex-row lg:gap-[120px]">
        <div className="flex items-center gap-4 self-start lg:self-start">
          <RatingRing value={summary.average} />
          <div className="flex flex-col gap-2">
            <StarRow value={summary.average} />
            <p className="text-base leading-[1.6] text-text-2">
              from {formatReviewCount(summary.total)} reviews
            </p>
          </div>
        </div>

        <ul className="flex flex-1 flex-col gap-3" aria-label="Rating breakdown">
          {stars.map((star) => {
            const count = summary.distribution[star];
            return (
              <li
                key={star}
                className="flex items-center gap-4 text-base font-medium leading-[1.6] text-ink-black"
              >
                <span className="flex w-[49px] shrink-0 items-center gap-1">
                  {star}.0
                  <StarIcon size={20} className="text-star" />
                </span>
                <div
                  className="h-2 flex-1 overflow-hidden rounded-lg bg-track"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={max}
                  aria-valuenow={count}
                  aria-label={`${star} star reviews`}
                >
                  <div
                    className="h-full rounded-lg bg-ink-soft"
                    style={{ width: `${(count / max) * 100}%` }}
                  />
                </div>
                <span className="w-[39px] shrink-0 text-right tabular-nums">
                  {formatCompact(count)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
