import {
  ArrowRightIcon,
  ChevronDownIcon,
  FacebookIcon,
  InstagramIcon,
  XIcon,
  YoutubeIcon,
} from '@/components/ui/Icons';

const COLUMNS: { title: string; links: string[] }[] = [
  { title: 'Shop', links: ['Women', 'Men', 'Kids', 'Sale'] },
  { title: 'Help', links: ['Delivery', 'Returns', 'Size guide', 'Contact us'] },
  { title: 'Company', links: ['About us', 'Careers', 'Stores', 'Privacy'] },
];

const SOCIAL = [
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'Facebook', Icon: FacebookIcon },
  { label: 'X', Icon: XIcon },
  { label: 'YouTube', Icon: YoutubeIcon },
];

export function Footer({ brand }: { brand: string }) {
  return (
    <footer className="mt-20 bg-surface">
      <div className="mx-auto max-w-page px-4 pb-8 pt-[72px] lg:px-0">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="flex w-full max-w-[310px] flex-col gap-10">
            <div className="flex flex-col gap-10">
              <span className="font-display text-[22px] font-bold uppercase leading-none tracking-[0.28em] text-ink">
                {brand}
              </span>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center border-b border-ink-soft pb-1"
              >
                <label htmlFor="newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter"
                  type="email"
                  placeholder="Get latest offers to your inbox"
                  className="min-w-0 flex-1 bg-transparent text-base leading-[1.6] text-ink-soft placeholder:text-body focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded p-1 text-ink hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                  aria-label="Subscribe"
                >
                  <ArrowRightIcon size={20} />
                </button>
              </form>
            </div>
            <ul className="flex gap-4">
              {SOCIAL.map(({ label, Icon }) => (
                <li key={label}>
                  <a
                    href="#"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition hover:bg-ink hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-[120px]">
            {COLUMNS.map((column) => (
              <div key={column.title} className="w-[134px]">
                <h2 className="text-base font-semibold leading-[22px] text-ink">{column.title}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-base leading-[22px] text-body hover:text-ink">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line-strong/50 pt-6 sm:flex-row sm:items-center">
          <p className="text-base leading-[22px] text-body">
            &copy; {new Date().getFullYear()} {brand}
          </p>
          <div className="flex items-center gap-8 text-base font-medium text-ink">
            <button type="button" className="flex items-center gap-1">
              English <ChevronDownIcon size={16} />
            </button>
            <button type="button" className="flex items-center gap-1">
              USD <ChevronDownIcon size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
