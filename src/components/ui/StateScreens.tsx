function Block({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-surface ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>
  );
}

export function ProductSkeleton() {
  return (
    <div
      className="mx-auto grid w-full max-w-page gap-10 px-4 pb-20 lg:grid-cols-[545px_520px] lg:justify-between lg:px-0"
      aria-busy="true"
      aria-label="Loading product"
    >
      <div className="space-y-6">
        <Block className="aspect-[458/610] w-full max-w-[458px]" />
        <div className="flex gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Block key={i} className="h-[100px] w-[76px]" />
          ))}
        </div>
      </div>
      <div className="space-y-6">
        <Block className="h-4 w-40" />
        <Block className="h-12 w-full" />
        <Block className="h-8 w-56" />
        <Block className="h-24 w-full" />
        <Block className="h-10 w-80" />
        <Block className="h-10 w-full" />
        <Block className="h-14 w-full" />
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-page flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-[28px] font-semibold text-ink">We couldn&apos;t load this product</h1>
      <p className="max-w-md text-base text-body">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 rounded-lg bg-ink px-8 py-4 text-xl font-semibold text-white transition hover:bg-ink-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Try again
      </button>
    </div>
  );
}
