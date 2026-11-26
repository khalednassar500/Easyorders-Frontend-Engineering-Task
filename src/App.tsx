import { DEFAULT_SLUG } from '@/api/products';
import { useProduct } from '@/api/useProduct';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { ProductPage } from '@/components/product/ProductPage';
import { ErrorState, ProductSkeleton } from '@/components/ui/StateScreens';
import { Toast } from '@/components/ui/Toast';
import { splitProductName } from '@/lib/text';

export default function App() {
  const { data: product, isPending, isError, error, refetch } = useProduct(DEFAULT_SLUG);

  const brand = product ? splitProductName(product.name).brand || 'Store' : 'Store';

  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <AnnouncementBar />
      <div className="pt-[31px]">
        <Header brand={brand} />
      </div>

      <div id="main">
        {isPending && <ProductSkeleton />}
        {isError && (
          <ErrorState
            message={error instanceof Error ? error.message : 'Something went wrong.'}
            onRetry={() => void refetch()}
          />
        )}
        {product && <ProductPage key={product.id} product={product} />}
      </div>

      <Footer brand={brand} />
      <CartDrawer />
      <Toast />
    </div>
  );
}
