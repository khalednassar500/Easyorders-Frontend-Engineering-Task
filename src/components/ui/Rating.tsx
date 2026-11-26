import { StarIcon } from './Icons';

export function StarRow({ value, size = 20 }: { value: number; size?: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon
          key={n}
          size={size}
          className={n <= Math.round(value) ? 'text-star' : 'text-track'}
        />
      ))}
    </div>
  );
}
