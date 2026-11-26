import { useCountdown } from '@/hooks/useCountdown';

const START_SECONDS = 20 * 60 + 40;

export function AnnouncementBar() {
  const time = useCountdown(START_SECONDS);

  return (
    <div className="bg-ink px-4 py-3">
      <div className="mx-auto flex max-w-page items-center justify-center gap-4 text-sm font-medium leading-[1.2] text-white">
        <p className="text-center">
          New season coming! Discount 10% for all product!{' '}
          <span className="underline-offset-2 hover:underline">Checkout Now!</span>
        </p>
        <span
          className="flex h-[18px] min-w-[49px] shrink-0 items-center justify-center rounded-full bg-bar-dark px-2 text-xs tabular-nums"
          aria-label={`Offer ends in ${time}`}
        >
          {time}
        </span>
      </div>
    </div>
  );
}
