import { selectItemCount, useCartStore } from '@/store/cartStore';
import { useUiStore } from '@/store/uiStore';
import { BagIcon } from '@/components/ui/Icons';

export function CartButton() {
  const count = useCartStore(selectItemCount);
  const openCart = useUiStore((s) => s.openCart);

  return (
    <button
      type="button"
      onClick={openCart}
      className="relative rounded p-1 text-ink transition hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
    >
      <BagIcon size={20} />
      {count > 0 && (
        <span
          className="absolute -right-0.5 -top-0.5 flex h-[13px] min-w-[13px] items-center justify-center rounded-full bg-ink px-[3px] text-[8px] font-medium leading-none text-white"
          aria-hidden="true"
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}
