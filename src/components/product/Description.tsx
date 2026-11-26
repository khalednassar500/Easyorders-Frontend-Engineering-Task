import { useMemo, useState } from 'react';
import { htmlToText, sanitizeHtml, truncate } from '@/lib/text';

const COLLAPSED_CHARS = 230;

export function Description({ html }: { html: string }) {
  const [expanded, setExpanded] = useState(false);
  const text = useMemo(() => htmlToText(html), [html]);
  const clean = useMemo(() => sanitizeHtml(html), [html]);

  if (!text) return null;
  const needsToggle = text.length > COLLAPSED_CHARS;

  return (
    <section className="flex flex-col gap-[10px]" aria-labelledby="description-heading">
      <h2
        id="description-heading"
        className="font-display text-xl font-bold leading-[1.2] text-ink-soft"
      >
        Description:
      </h2>

      {expanded ? (
        <div
          className="text-base leading-[1.3] text-body [&_a]:underline [&_li]:mb-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_strong]:font-semibold [&_strong]:text-ink-soft [&_ul]:list-disc [&_ul]:pl-5"
          dangerouslySetInnerHTML={{ __html: clean }}
        />
      ) : (
        <p className="text-base leading-[1.3] text-body">
          {needsToggle ? truncate(text, COLLAPSED_CHARS) : text}
          {needsToggle && '...'}
        </p>
      )}

      {needsToggle && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="self-start text-base font-medium leading-[1.3] text-black hover:underline"
        >
          {expanded ? 'See Less' : 'See More....'}
        </button>
      )}
    </section>
  );
}
