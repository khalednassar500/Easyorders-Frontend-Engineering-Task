import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { selectItemCount, selectSavings, selectSubtotal, useCartStore } from '@/store/cartStore';
import { useUiStore } from '@/store/uiStore';
import { formatPrice } from '@/lib/format';
import { BagIcon, CloseIcon } from '@/components/ui/Icons';
import { CartItemRow } from './CartItemRow';

export function CartDrawer() {
  const open = useUiStore((s) => s.cartOpen);
  const close = useUiStore((s) => s.closeCart);
  const showToast = useUiStore((s) => s.showToast);

  const items = useCartStore((s) => s.items);
  const count = useCartStore(selectItemCount);
  const subtotal = useCartStore(selectSubtotal);
  const savings = useCartStore(selectSavings);
  const clear = useCartStore((s) => s.clear);

  const currency = items[0]?.currency;

  return (
    <Dialog open={open} onClose={close} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-ink/50 transition-opacity duration-300 data-[closed]:opacity-0"
      />
      <div className="fixed inset-0 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 flex max-w-full">
          <DialogPanel
            transition
            className="pointer-events-auto flex h-full w-screen max-w-[440px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out data-[closed]:translate-x-full"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <DialogTitle className="text-2xl font-semibold text-ink">
                Your cart{count > 0 && <span className="ml-2 text-body">({count})</span>}
              </DialogTitle>
              <button
                type="button"
                onClick={close}
                aria-label="Close cart"
                className="rounded p-1 text-ink hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
              >
                <CloseIcon size={22} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-surface text-ink">
                  <BagIcon size={32} />
                </span>
                <p className="text-xl font-semibold text-ink">Your cart is empty</p>
                <p className="max-w-xs text-base text-body">
                  Pick a size and color, then tap Add To Cart to see it here.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-2 h-12 rounded-lg bg-ink px-8 text-lg font-semibold text-white hover:bg-ink-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {items.map((item) => (
                    <CartItemRow key={item.key} item={item} />
                  ))}
                </ul>

                <div className="flex flex-col gap-4 border-t border-line px-6 py-5">
                  {savings > 0 && (
                    <div className="flex items-center justify-between text-base text-body">
                      <span>You save</span>
                      <span className="font-medium text-emerald-600">
                        {formatPrice(savings, currency)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-medium text-ink-soft">Subtotal</span>
                    <span className="text-[28px] font-semibold leading-none text-ink">
                      {formatPrice(subtotal, currency)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast('Checkout is not wired up yet')}
                    className="h-[58px] rounded-lg bg-ink text-xl font-semibold text-white transition hover:bg-ink-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    Checkout Now
                  </button>
                  <button
                    type="button"
                    onClick={clear}
                    className="self-center text-base font-medium text-subtle underline hover:text-ink"
                  >
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
