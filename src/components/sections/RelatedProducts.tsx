import { memo, useMemo } from 'react';
import type { Product } from '@/types/product';
import { buildRelatedItems } from '@/lib/relatedProducts';
import type { RelatedItem } from '@/lib/relatedProducts';
import { formatCompact, formatPrice } from '@/lib/format';
import { StarIcon } from '@/components/ui/Icons';

const ProductCard = memo(function ProductCard({ item }: { item: RelatedItem }) {
  return (
    <article className="flex flex-col gap-4">
      <div className="aspect-[212/284] w-full overflow-hidden rounded-lg bg-surface">
        {item.image && (
          <img
            src={item.image}
            alt={item.description}
            width={212}
            height={284}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-[6px]">
          <h3 className="text-lg font-semibold leading-[1.4] tracking-[-0.2px] text-ink-soft">
            {item.brand}
          </h3>
          <p className="text-xl font-semibold leading-[1.4] tracking-[-0.2px] text-ink">
            {formatPrice(item.price)}
          </p>
          <p className="text-base leading-[1.2] text-subtle">{item.description}</p>
        </div>
        <div className="flex items-center gap-2 text-base leading-[1.6]">
          <StarIcon size={24} className="text-star" />
          <span className="text-ink-black">{item.rating.toFixed(1).replace('.', ',')}</span>
          <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden="true" />
          <span className="text-body">{formatCompact(item.sold)} Sold</span>
        </div>
      </div>
    </article>
  );
});

interface RelatedProductsProps {
  product: Product;
  title: string;
  offset?: number;
}

export function RelatedProducts({ product, title, offset = 0 }: RelatedProductsProps) {
  const items = useMemo(() => buildRelatedItems(product, offset), [product, offset]);
  const headingId = `section-${title.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <section aria-labelledby={headingId} className="mx-auto w-full max-w-page px-4 lg:px-0">
      <div className="mb-6 flex items-end justify-between">
        <h2 id={headingId} className="text-[28px] font-semibold leading-[1.2] text-ink">
          {title}
        </h2>
        <a
          href="#"
          className="text-base font-medium leading-[1.2] text-text-2 underline hover:text-ink"
        >
          View All
        </a>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-[35px]">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
