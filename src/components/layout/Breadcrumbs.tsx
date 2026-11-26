import { ChevronRightIcon } from '@/components/ui/Icons';

export function Breadcrumbs({ trail, current }: { trail: string[]; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto w-full max-w-page px-4 pt-[31px] lg:px-0">
      <ol className="flex flex-wrap items-center gap-2 text-base font-medium leading-[1.6]">
        {trail.map((label) => (
          <li key={label} className="flex items-center gap-2 text-muted">
            <a href="#" className="hover:text-ink-soft">
              {label}
            </a>
            <ChevronRightIcon size={12} aria-hidden="true" />
          </li>
        ))}
        <li aria-current="page" className="text-ink-soft">
          {current}
        </li>
      </ol>
    </nav>
  );
}
