import { memo } from 'react';
import { useCartStore } from '@/store/cartStore';
import type { CartItem } from '@/store/cartStore';
import { capitalize, formatPrice } from '@/lib/format';
import { splitProductName } from '@/lib/text';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { TrashIcon } from '@/components/ui/Icons';

function CartItemRowBase({ item }: { item: CartItem }) {
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const { title } = splitProductName(item.name);
  const optionText = Object.entries(item.options)
    .map(([name, value]) => `${capitalize(name)}: ${capitalize(value)}`)
    .join(' · ');

  return (
    <li className="flex gap-4 py-5">
      <div className="h-[100px] w-[76px] shrink-0 overflow-hidden rounded-lg bg-surface">
        {item.image && (
          <img
            src={item.image}
            alt=""
            width={76}
            height={100}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div>
          <p className="truncate text-lg font-semibold leading-[1.4] tracking-[-0.2px] text-ink-soft">
            {title}
          </p>
          {optionText && <p className="text-base leading-[1.2] text-subtle">{optionText}</p>}
        </div>

        <div className="flex items-center justify-between gap-2">
          <QuantityStepper
            size="sm"
            value={item.quantity}
            max={item.maxQuantity}
            onChange={(value) => setQuantity(item.key, value)}
            label={`${title} ${optionText}`}
          />
          <div className="text-right">
            <p className="text-lg font-semibold leading-none text-ink">
              {formatPrice(item.unitPrice * item.quantity, item.currency)}
            </p>
            {item.originalPrice && (
              <p className="mt-1 text-sm leading-none text-body line-through">
                {formatPrice(item.originalPrice * item.quantity, item.currency)}
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => removeItem(item.key)}
        aria-label={`Remove ${title} ${optionText} from cart`}
        className="h-fit rounded p-1 text-subtle transition hover:bg-surface hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
      >
        <TrashIcon size={18} />
      </button>
    </li>
  );
}

export const CartItemRow = memo(CartItemRowBase);
