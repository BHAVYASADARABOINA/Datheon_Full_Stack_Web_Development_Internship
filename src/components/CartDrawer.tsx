import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import {
  formatCurrency,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/cartUtils';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
}

export function CartDrawer({ onProceedToCheckout }: CartDrawerProps) {
  const {
    cartItems,
    totalItems,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    calculateSubtotal,
    calculateTax,
    calculateShipping,
    calculateTotal,
  } = useCart();

  const [failedThumbnails, setFailedThumbnails] = useState<
    Record<number, boolean>
  >({});

  useEffect(() => {
    if (!isCartOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCart();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const subtotal = calculateSubtotal();
  const tax = calculateTax();
  const shipping = calculateShipping();
  const total = calculateTotal();

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal + 0.01
  );
  const freeShippingUnlocked = subtotal > FREE_SHIPPING_THRESHOLD;
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      onClick={closeCart}
    >
      <aside
        className="w-full max-w-md h-full bg-white shadow-2xl border-l border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-slate-950" aria-hidden="true" />
            <h2
              id="cart-drawer-heading"
              className="font-display font-bold text-lg text-slate-950"
            >
              Shopping Bag
            </h2>
            <span className="text-xs font-mono font-medium text-slate-500 tabular-nums">
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
          </div>

          <div className="flex items-center gap-2">
            {cartItems.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-medium text-slate-500 hover:text-rose-600 px-2 py-1 rounded transition-colors cursor-pointer"
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close shopping bag"
              className="w-9 h-9 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-950 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Free Shipping Progress Indicator */}
        {cartItems.length > 0 && (
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200/80">
            <p className="text-xs font-medium text-slate-700">
              {freeShippingUnlocked ? (
                <span className="text-emerald-700 font-semibold">
                  Free shipping unlocked on this order.
                </span>
              ) : (
                <span>
                  Add{' '}
                  <span className="font-mono font-semibold text-slate-950 tabular-nums">
                    {formatCurrency(remainingForFreeShipping)}
                  </span>{' '}
                  more to unlock free shipping.
                </span>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  freeShippingUnlocked ? 'bg-emerald-600' : 'bg-blue-600'
                }`}
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display font-semibold text-lg text-slate-950">
                Your shopping bag is empty
              </h3>
              <p className="mt-2 text-sm text-slate-500 max-w-xs">
                Browse our catalog and add electronics, jewelry, or apparel to
                get started.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-6 h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {cartItems.map((item) => {
                const lineSubtotal = item.price * item.quantity;
                const thumbFailed = failedThumbnails[item.id];

                return (
                  <li key={item.id} className="py-4 flex gap-4">
                    <div className="w-20 h-20 rounded-xl bg-slate-50 border border-slate-200/80 p-2 flex items-center justify-center shrink-0">
                      {!thumbFailed ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedThumbnails((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="max-h-full max-w-full object-contain mix-blend-multiply"
                        />
                      ) : (
                        <Package
                          className="w-6 h-6 text-slate-400"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-950 leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.title} from bag`}
                          className="text-slate-400 hover:text-rose-600 p-1 rounded transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs font-mono text-slate-500 tabular-nums">
                        {formatCurrency(item.price)} each
                      </p>

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="w-8 h-8 flex items-center justify-center text-slate-700 hover:text-slate-950 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-mono font-semibold text-slate-950 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${item.title}`}
                            className="w-8 h-8 flex items-center justify-center text-slate-700 hover:text-slate-950 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-mono font-semibold text-sm text-slate-950 tabular-nums">
                          {formatCurrency(lineSubtotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Calculations & Actions Footer */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50/80 space-y-4">
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <dt>Subtotal</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {formatCurrency(subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <dt>Estimated Tax (8%)</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {formatCurrency(tax)}
                </dd>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <dt>Shipping</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {shipping === 0 ? (
                    <span className="text-emerald-700 font-semibold">Free</span>
                  ) : (
                    formatCurrency(shipping)
                  )}
                </dd>
              </div>
              <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between text-base font-bold text-slate-950">
                <dt className="font-display">Grand Total</dt>
                <dd className="font-mono tabular-nums">
                  {formatCurrency(total)}
                </dd>
              </div>
            </dl>

            <div className="space-y-2">
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="w-full h-12 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={closeCart}
                className="w-full h-10 px-4 rounded-xl border border-slate-300 bg-white hover:border-slate-900 text-slate-800 font-medium text-sm transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
