import { MinusIcon, PlusIcon } from './Icons';

interface QuantityStepperProps {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
  size?: 'md' | 'sm';
}

export function QuantityStepper({
  value,
  min = 1,
  max,
  onChange,
  label,
  size = 'md',
}: QuantityStepperProps) {
  const box = size === 'md' ? 'h-10 w-10' : 'h-8 w-8';
  const button = `${box} flex items-center justify-center text-ink transition hover:bg-chip disabled:cursor-not-allowed disabled:text-line-strong disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink`;

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center overflow-hidden rounded-lg border border-line"
    >
      <button
        type="button"
        className={button}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
      >
        <MinusIcon size={16} />
      </button>
      <span
        className={`${size === 'md' ? 'w-10 text-xl' : 'w-8 text-base'} text-center font-semibold tabular-nums text-ink`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={button}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase quantity of ${label}`}
      >
        <PlusIcon size={16} />
      </button>
    </div>
  );
}
