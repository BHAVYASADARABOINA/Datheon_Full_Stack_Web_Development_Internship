import { useEffect, useState } from 'react';
import { Minus, Package, Plus, ShoppingCart, Star, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { formatCategoryLabel, formatCurrency } from '../utils/cartUtils';

interface ProductDetailsProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetails({ product, onClose }: ProductDetailsProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setImgError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-white/90 hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 p-6 sm:p-8">
          {/* Product Gallery Pedestal */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200/70 p-8 flex items-center justify-center aspect-square">
            {!imgError ? (
              <img
                src={product.image}
                alt={product.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="max-h-full max-w-full object-contain mix-blend-multiply"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-400 gap-2">
                <Package className="w-12 h-12" aria-hidden="true" />
                <span className="text-sm font-medium text-slate-500">
                  Product preview unavailable
                </span>
              </div>
            )}
          </div>

          {/* Contiguous Purchase Details Module */}
          <div className="flex flex-col justify-between gap-6 py-1">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="uppercase tracking-wider text-blue-600 font-semibold">
                  {formatCategoryLabel(product.category)}
                </span>
                <span aria-hidden="true">·</span>
                <span>In Stock</span>
              </div>

              <h2
                id="product-detail-title"
                className="font-display font-bold text-xl sm:text-2xl text-slate-950 leading-snug pr-8"
              >
                {product.title}
              </h2>

              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 tabular-nums">
                  <Star
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{product.rating.rate.toFixed(1)}</span>
                </div>
                <span className="text-slate-300" aria-hidden="true">
                  |
                </span>
                <span className="text-sm text-slate-500 tabular-nums">
                  {product.rating.count} verified reviews
                </span>
              </div>

              <div className="pt-1">
                <p className="font-mono font-bold text-2xl sm:text-3xl text-slate-950 tabular-nums">
                  {formatCurrency(product.price)}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Free shipping on orders over $100 · 8% estimated tax at checkout
                </p>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Product Description
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-slate-700">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-slate-200 rounded-xl bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 flex items-center justify-center text-slate-700 hover:text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-mono text-sm font-semibold text-slate-950 tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-10 flex items-center justify-center text-slate-700 hover:text-slate-950 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Add to Cart · {formatCurrency(product.price * quantity)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-12 px-5 rounded-xl border border-slate-300 hover:border-slate-900 text-slate-800 font-medium text-sm transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
