import { useState } from 'react';
import { Check, Eye, Package, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { formatCategoryLabel, formatCurrency } from '../utils/cartUtils';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { addToCart } = useCart();
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const highlightLabel =
    product.rating.rate >= 4.5
      ? 'Top Rated'
      : product.rating.count >= 300
        ? 'Popular'
        : null;

  const handleAddToCart = () => {
    addToCart(product, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      {/* Product Image Pedestal */}
      <div className="relative aspect-[4/3] w-full bg-slate-50/90 border-b border-slate-100 p-5 flex items-center justify-center overflow-hidden">
        {highlightLabel && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-white/95 border border-slate-200/80 text-[11px] font-semibold tracking-wide text-slate-900 shadow-2xs">
            {highlightLabel}
          </span>
        )}

        <button
          type="button"
          onClick={() => onViewDetails(product)}
          aria-label={`View details for ${product.title}`}
          className="w-full h-full flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 rounded-lg"
        >
          {!imgError ? (
            <img
              src={product.image}
              alt={product.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
              <Package className="w-8 h-8" aria-hidden="true" />
              <span className="text-xs font-medium text-slate-500">
                Image unavailable
              </span>
            </div>
          )}
        </button>
      </div>

      {/* Product Metadata & Actions */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="uppercase tracking-wider font-medium text-slate-500 truncate">
              {formatCategoryLabel(product.category)}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-700 font-medium tabular-nums shrink-0">
              <Star
                className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
              <span>{product.rating.rate.toFixed(1)}</span>
              <span className="text-slate-400">({product.rating.count})</span>
            </span>
          </div>

          <h3 className="font-display font-semibold text-[15px] text-slate-950 leading-snug line-clamp-2 min-h-[2.625rem]">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="text-left hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
            >
              {product.title}
            </button>
          </h3>
        </div>

        <div className="space-y-3 pt-1">
          <p className="font-mono font-semibold text-lg text-slate-950 tabular-nums">
            {formatCurrency(product.price)}
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl border border-slate-200 hover:border-slate-900 text-slate-800 hover:text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Details</span>
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              className={`inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-950 hover:bg-blue-600 text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingCart
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
