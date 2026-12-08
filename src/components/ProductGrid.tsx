import { AlertCircle, RefreshCw, SearchX } from 'lucide-react';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onViewDetails: (product: Product) => void;
  onResetFilters: () => void;
}

function ProductSkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col animate-pulse"
    >
      <div className="aspect-[4/3] w-full bg-slate-100" />
      <div className="p-5 space-y-4">
        <div className="flex justify-between">
          <div className="h-3 w-20 bg-slate-200 rounded" />
          <div className="h-3 w-12 bg-slate-200 rounded" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full bg-slate-200 rounded" />
          <div className="h-4 w-2/3 bg-slate-200 rounded" />
        </div>
        <div className="h-5 w-24 bg-slate-200 rounded pt-1" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-10 bg-slate-100 rounded-xl" />
          <div className="h-10 bg-slate-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function ProductGrid({
  products,
  loading,
  error,
  onRetry,
  onViewDetails,
  onResetFilters,
}: ProductGridProps) {
  if (loading) {
    return (
      <div
        aria-label="Loading products"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {Array.from({ length: 8 }).map((_, idx) => (
          <ProductSkeletonCard key={idx} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-rose-200 bg-rose-50/70 p-8 sm:p-12 text-center max-w-xl mx-auto my-8"
      >
        <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-display font-bold text-lg text-slate-950">
          Unable to Load Catalog
        </h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-slate-950 hover:bg-blue-600 text-white text-sm font-medium transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>Retry Connection</span>
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8 sm:p-12 text-center max-w-xl mx-auto my-8">
        <div className="w-12 h-12 rounded-xl bg-slate-200/80 text-slate-600 flex items-center justify-center mx-auto mb-4">
          <SearchX className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-display font-bold text-lg text-slate-950">
          No Matching Products Found
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          We couldn&apos;t find any items matching your current search or
          category selection.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-6 inline-flex items-center justify-center h-10 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
