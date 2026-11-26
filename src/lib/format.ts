const DEFAULT_CURRENCY = import.meta.env.VITE_CURRENCY || 'EGP';

const formatters = new Map<string, Intl.NumberFormat>();

export function formatPrice(value: number, currency?: string): string {
  const code = currency || DEFAULT_CURRENCY;
  let fmt = formatters.get(code);
  if (!fmt) {
    try {
      fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: code });
    } catch {
      fmt = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    formatters.set(code, fmt);
  }
  return fmt.format(value);
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
