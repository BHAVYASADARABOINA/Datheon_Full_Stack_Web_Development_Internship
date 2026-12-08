import { useMemo, useState } from 'react';
import { BackToTop } from '../components/BackToTop';
import { CartDrawer } from '../components/CartDrawer';
import { CategoryFilter } from '../components/CategoryFilter';
import { CheckoutModal } from '../components/CheckoutModal';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { OrderConfirmation } from '../components/OrderConfirmation';
import { ProductDetails } from '../components/ProductDetails';
import { ProductGrid } from '../components/ProductGrid';
import { Toast } from '../components/Toast';
import { useCart } from '../context/CartContext';
import { useProducts } from '../hooks/useProducts';
import type { OrderRecord, Product, SortOption } from '../types';

export function Home() {
  const { products, categories, loading, error, refetch } = useProducts();
  const { cartItems, closeCart, openCart, showToast } = useCart();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(
    null
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const product of products) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch =
        normalizedQuery === '' ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      case 'title-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'featured':
      default:
        break;
    }

    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleShopNow = () => {
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigateHome = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      showToast('Add an item to your bag before checking out.', 'info');
      openCart();
      return;
    }
    closeCart();
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = (order: OrderRecord) => {
    setIsCheckoutOpen(false);
    setConfirmedOrder(order);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigateHome={handleNavigateHome}
      />

      <main className="flex-1">
        <Hero
          categories={categories}
          categoryCounts={categoryCounts}
          onShopNow={handleShopNow}
          onSelectCategory={setSelectedCategory}
        />

        <section
          id="catalog"
          aria-label="Product catalog"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
        >
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            filteredCount={filteredProducts.length}
            totalCount={products.length}
          />

          <ProductGrid
            products={filteredProducts}
            loading={loading}
            error={error}
            onRetry={refetch}
            onViewDetails={setActiveProduct}
            onResetFilters={handleResetFilters}
          />
        </section>
      </main>

      <Footer
        onSelectCategory={setSelectedCategory}
        onOpenCheckout={handleProceedToCheckout}
      />

      <ProductDetails
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />

      <CartDrawer onProceedToCheckout={handleProceedToCheckout} />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
      />

      <OrderConfirmation
        order={confirmedOrder}
        onContinueShopping={() => setConfirmedOrder(null)}
      />

      <BackToTop />
      <Toast />
    </div>
  );
}
