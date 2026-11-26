# E-commerce Product Detail Page

A responsive e-commerce product detail page built with **React 18, TypeScript, Tailwind CSS, Zustand, Immer, and TanStack Query**, integrated with the EasyOrders Product API.

The project focuses on a clean component architecture, responsive UI, product variant selection, inventory handling, and cart functionality.

Live demo:- [easyorders-frontend-engineering-tas](https://easyorders-frontend-engineering-tas.vercel.app/)

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
npm install
cp .env.example .env
npm run dev
```

The application will be available at:

[http://localhost:5173](http://localhost:5173)

During development, Vite proxies `/api` requests to `https://api.easy-orders.net` to avoid CORS issues.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build the production bundle |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Run TypeScript checks |
| `npm run lint` | Run ESLint |
| `npm run format` | Format source files with Prettier |

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `/api/v1` | API base URL |
| `VITE_STORE_THEME` | `clear-theme` | Store theme segment |
| `VITE_PRODUCT_SLUG` | `Sneakers12` | Default product slug |
| `VITE_CURRENCY` | `EGP` | Fallback currency when `product.custom_currency` is empty |

For production, set:

```env
VITE_API_BASE_URL=https://api.easy-orders.net/api/v1
```

## Project Structure

```text
src/
├── api/          # API client and React Query hooks
├── store/        # Zustand cart and UI stores
├── lib/          # Shared utilities and business logic
├── types/        # TypeScript interfaces and types
└── components/
    ├── layout/   # Header, footer, breadcrumbs, announcement bar
    ├── product/  # Product details, gallery, variants, description
    ├── cart/     # Cart button, drawer, and cart items
    ├── sections/ # Related products and reviews
    └── ui/       # Reusable UI components
```

## Technical Implementation

### State Management

The application uses Zustand with Immer for predictable and maintainable state management.

**Cart Store (`cartStore.ts`)**
- Persists cart items in `localStorage` using Zustand Persist.
- Uses `variant.id` as the cart item identifier, falling back to `product.id` when no variants exist.
- Increments quantities when adding an existing item.
- Prevents quantities from exceeding available stock.
- Exposes reusable selectors for item count, subtotal, savings, and item quantities.

**UI Store (`uiStore.ts`)**

Manages transient interface state, including:
- Cart drawer visibility.
- Toast notifications.
- Wishlist interactions.

### Product Variants & Pricing

Variant selection logic is centralized in `src/lib/variants.ts`.

- Checks whether individual options are available based on valid product combinations.
- Clears incompatible selections when another option changes.
- Supports variant-specific sale pricing.
- Falls back to product-level pricing when appropriate.

### API Integration

Product data is retrieved through:

```http
GET /products/slug/{theme}/{slug}?join=reviews
```

TanStack Query handles server-state management and caching.

The API client normalizes optional arrays to provide predictable data structures across components.

Product descriptions are sanitized using DOMPurify before rendering.

### Reviews & Related Products

The EasyOrders product endpoint does not provide related products directly, and reviews may be empty depending on the product.

To handle these cases:
- Reviews use sample fallback data when the API returns no reviews.
- Related products display placeholder cards using available product or category images.

## Build & Deployment

Create a production build:

```bash
VITE_API_BASE_URL=https://api.easy-orders.net/api/v1 npm run build
```

The production files will be generated inside:

```text
dist/
```

The application can be deployed to static hosting platforms such as:

- Vercel
- Netlify
- Cloudflare Pages

If using `/api/v1` as the API base URL in production, configure a rewrite from `/api/*` to `https://api.easy-orders.net/api/*`.

## Development Note

Due to the limited time available for this assessment, I wasn't able to implement and polish every requirement to the level I originally intended.

I prioritized the core functionality, application structure, state management, API integration, and maintainability. Some areas, particularly fallback content for reviews and related products, remain simplified and could be extended further.

Thank you for reviewing my work. I would be happy to discuss the implementation, architectural decisions, and potential improvements.
