import { CartButton } from '@/components/cart/CartButton';
import { useUiStore } from '@/store/uiStore';
import { ChevronDownIcon, HeartIcon, SearchIcon, UserIcon } from '@/components/ui/Icons';

const iconButton =
  'rounded p-1 text-ink transition hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink';

export function Header({ brand }: { brand: string }) {
  const wishlisted = useUiStore((s) => s.wishlisted);

  return (
    <header className="mx-auto max-w-page px-4 lg:px-0">
      <div className="flex items-center justify-between border-b border-line pb-[31px]">
        <a
          href="/"
          className="font-display text-[22px] font-bold uppercase leading-none tracking-[0.28em] text-ink"
          aria-label={`${brand} home`}
        >
          {brand}
        </a>

        <nav className="flex items-center gap-4 sm:gap-8" aria-label="Primary">
          <button type="button" className={iconButton} aria-label="Search">
            <SearchIcon size={20} />
          </button>
          <button
            type="button"
            className="hidden items-center gap-1 text-base font-medium leading-[1.6] text-ink hover:opacity-70 sm:flex"
          >
            Categories
            <ChevronDownIcon size={20} />
          </button>
          <button
            type="button"
            className="hidden items-center gap-1 text-base font-medium leading-[1.6] text-ink hover:opacity-70 md:flex"
          >
            <UserIcon size={20} />
            Sign in
          </button>
          <button type="button" className={iconButton} aria-label="Wishlist">
            <HeartIcon size={20} filled={wishlisted} />
          </button>
          <CartButton />
        </nav>
      </div>
    </header>
  );
}
