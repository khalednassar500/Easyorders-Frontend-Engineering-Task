# Product Detail Page

Responsive e-commerce product detail page built with React 18, TypeScript, Tailwind CSS, Zustand + Immer, and TanStack Query against the EasyOrders product API.

## Getting Started

Requires Node 20+.

```bash
npm install
cp .env.example .env
npm run dev
```

App runs at `http://localhost:5173`. Vite proxies `/api` to `https://api.easy-orders.net` in development so there are no CORS issues locally.

### Scripts

- `npm run dev` - start dev server
- `npm run build` - type-check and build `dist/`
- `npm run preview` - preview production build
- `npm run typecheck` - run `tsc --noEmit`
- `npm run lint` - run ESLint
- `npm run format` - format `src/` with Prettier

### Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `/api/v1` | API base URL (set to `https://api.easy-orders.net/api/v1` for production builds) |
| `VITE_STORE_THEME` | `clear-theme` | Store theme segment in `/products/slug/:theme/:slug` |
| `VITE_PRODUCT_SLUG` | `Sneakers12` | Default product slug |
| `VITE_CURRENCY` | `EGP` | Fallback currency code when `product.custom_currency` is empty |

## Project Structure

```
src/
  api/          fetchProduct client & useProduct React Query hook
  store/        cartStore (persisted) and uiStore (drawer, toast, wishlist)
  lib/          variant matching, pricing/stock helpers, formatting, html sanitizing
  types/        Product, variation, variant, and review TypeScript types
  components/
    layout/     AnnouncementBar, Header, Breadcrumbs, Footer
    product/    ProductPage, ImageGallery, ProductInfo, VariationSelector, Description
    cart/       CartButton, CartDrawer, CartItemRow
    sections/   RelatedProducts, ReviewsSection, ReviewSummaryCard
    ui/         Icons, QuantityStepper, Rating, InfoDialog, Toast, StateScreens
```

## Architecture Notes

### State Management

`src/store/cartStore.ts` uses Zustand with `persist` and `immer`:

- Cart lines are keyed by `variant.id` (falling back to `product.id` when a product has no variants).
- Adding an existing line increments its quantity (clamped to `maxQuantity`) and refreshes pricing/stock info.
- Only `items` is persisted to `localStorage` under `product-page-cart` (version `1`).
- Computed selectors (`selectItemCount`, `selectSubtotal`, `selectSavings`, `selectQuantityForKey`) are exported as pure functions.

`src/store/uiStore.ts` handles transient UI state (cart drawer visibility, toast notifications, wishlist toggle) without persistence.

### Variants & Pricing

Variant selection logic lives in `src/lib/variants.ts`:

- `isOptionAvailable` checks whether an option forms at least one orderable combination with the rest of the current selection.
- `selectOption` updates a single option and clears incompatible selections in other variations.
- `getPricing` prefers `variant.sale_price` when > 0, and falls back to `product.sale_price` when the variant matches the base price.

### API Integration

`fetchProduct` hits `GET {base}/products/slug/{theme}/{slug}?join=reviews` and normalizes optional arrays so components receive predictable shapes. Rich-text product descriptions are sanitized with DOMPurify before rendering.

Since the EasyOrders product endpoint doesn't return related products (and `reviews` may be empty depending on the product), `ReviewsSection` falls back to sample reviews when `product.reviews` is empty and `RelatedProducts` renders placeholder cards using available product/category images.

## Build & Deploy

```bash
VITE_API_BASE_URL=https://api.easy-orders.net/api/v1 npm run build
```

Deploy the generated `dist/` directory to any static host (Vercel, Netlify, Cloudflare Pages, etc.). If you keep `VITE_API_BASE_URL=/api/v1`, configure a host rewrite from `/api/*` to `https://api.easy-orders.net/api/*`.
