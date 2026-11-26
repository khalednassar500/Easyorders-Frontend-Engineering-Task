import { useCallback, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { useUiStore } from '@/store/uiStore';
import { ChevronLeftIcon, ChevronRightIcon, HeartIcon, ShareIcon } from '@/components/ui/Icons';

interface ImageGalleryProps {
  images: string[];
  alt: string;
  activeIndex: number;
  onChange: (index: number) => void;
}

const sideButton =
  'flex h-11 w-11 items-center justify-center rounded-lg bg-surface/90 text-ink backdrop-blur transition hover:bg-chip sm:h-[52px] sm:w-[52px] sm:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-40';

export function ImageGallery({ images, alt, activeIndex, onChange }: ImageGalleryProps) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const frame = useRef<HTMLDivElement>(null);

  const wishlisted = useUiStore((s) => s.wishlisted);
  const toggleWishlist = useUiStore((s) => s.toggleWishlist);
  const showToast = useUiStore((s) => s.showToast);

  const count = images.length;
  const go = useCallback(
    (delta: number) => {
      if (count < 2) return;
      onChange((activeIndex + delta + count) % count);
      setZoomed(false);
    },
    [activeIndex, count, onChange],
  );

  const moveOrigin = (e: PointerEvent<HTMLDivElement>) => {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'Escape') setZoomed(false);
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: alt, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast('Link copied to clipboard');
      }
    } catch {
      // ignore cancelled share
    }
  };

  const active = images[activeIndex];

  return (
    <div className="flex w-full flex-col gap-6 sm:max-w-[545px]" onKeyDown={onKeyDown}>
      <div className="relative flex gap-[35px]">
        <div
          ref={frame}
          className="relative aspect-[458/610] w-full overflow-hidden rounded-lg bg-surface sm:w-[458px] sm:flex-none"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setZoomed(true)}
          onPointerLeave={() => setZoomed(false)}
          onPointerMove={(e) => zoomed && moveOrigin(e)}
          onPointerDown={(e) => {
            if (e.pointerType === 'mouse') return;
            moveOrigin(e);
            setZoomed((z) => !z);
          }}
          role="button"
          tabIndex={0}
          aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
          onKeyUp={(e) => (e.key === 'Enter' || e.key === ' ') && setZoomed((z) => !z)}
        >
          {active && (
            <img
              key={active}
              src={active}
              alt={alt}
              width={458}
              height={610}
              decoding="async"
              fetchPriority="high"
              draggable={false}
              className={`h-full w-full animate-[fade_300ms_ease-out] object-cover transition-transform duration-300 ease-out ${
                zoomed ? 'scale-[2] cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              style={{ transformOrigin: origin }}
            />
          )}
        </div>

        <div className="absolute inset-y-3 right-3 z-10 flex flex-col justify-between sm:static sm:inset-auto sm:w-[52px]">
          <div className="flex flex-col gap-2 sm:gap-5">
            <button type="button" className={sideButton} onClick={share} aria-label="Share product">
              <ShareIcon size={20} />
            </button>
            <button
              type="button"
              className={sideButton}
              onClick={toggleWishlist}
              aria-pressed={wishlisted}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <HeartIcon size={20} filled={wishlisted} />
            </button>
          </div>
          <div className="flex flex-col gap-2 sm:gap-5">
            <button
              type="button"
              className={sideButton}
              onClick={() => go(-1)}
              disabled={count < 2}
              aria-label="Previous image"
            >
              <ChevronLeftIcon size={20} />
            </button>
            <button
              type="button"
              className={sideButton}
              onClick={() => go(1)}
              disabled={count < 2}
              aria-label="Next image"
            >
              <ChevronRightIcon size={20} />
            </button>
          </div>
        </div>
      </div>

      {count > 1 && (
        <ul
          className="-mx-4 flex gap-5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
          aria-label="Product images"
        >
          {images.map((src, index) => {
            const selected = index === activeIndex;
            return (
              <li key={src} className="flex-none">
                <button
                  type="button"
                  onClick={() => {
                    onChange(index);
                    setZoomed(false);
                  }}
                  aria-label={`Show image ${index + 1} of ${count}`}
                  aria-current={selected}
                  className={`block h-[100px] w-[76px] overflow-hidden rounded-lg bg-surface transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    selected ? 'ring-2 ring-ink ring-offset-2' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    width={76}
                    height={100}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
