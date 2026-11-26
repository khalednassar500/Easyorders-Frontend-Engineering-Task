import DOMPurify from 'dompurify';

export function sanitizeHtml(html: string): string {
  const clean = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'b', 'em', 'i', 'u', 'ul', 'ol', 'li', 'a', 'span'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
  });
  const template = document.createElement('template');
  template.innerHTML = clean;
  template.content.querySelectorAll('a').forEach((a) => {
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  });
  return template.innerHTML;
}

export function htmlToText(html: string): string {
  const template = document.createElement('template');
  template.innerHTML = sanitizeHtml(html);
  template.content.querySelectorAll('li, p').forEach((el) => {
    const text = el.textContent?.trim() ?? '';
    el.append(/[.!?:]$/.test(text) || !text ? ' ' : '. ');
  });
  return (template.content.textContent ?? '')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text
    .slice(0, max)
    .replace(/\s+\S*$/, '')
    .trim();
}

export function splitProductName(name: string): { brand: string; title: string } {
  const idx = name.indexOf(' - ');
  if (idx === -1) return { brand: '', title: name };
  return { brand: name.slice(0, idx), title: name.slice(idx + 3) };
}
