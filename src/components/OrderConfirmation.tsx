import { useEffect } from 'react';
import { CheckCircle2, MapPin, Package, Receipt, X } from 'lucide-react';
import type { OrderRecord } from '../types';
import { formatCurrency } from '../utils/cartUtils';

interface OrderConfirmationProps {
  order: OrderRecord | null;
  onContinueShopping: () => void;
}

export function OrderConfirmation({
  order,
  onContinueShopping,
}: OrderConfirmationProps) {
  useEffect(() => {
    if (!order) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onContinueShopping();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [order, onContinueShopping]);

  if (!order) return null;

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(order.createdAt));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-confirmation-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <button
          type="button"
          onClick={onContinueShopping}
          aria-label="Close order confirmation"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-950 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Confirmation Header */}
        <div className="text-center space-y-3 pt-2">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Order Confirmed
          </p>
          <h2
            id="order-confirmation-heading"
            className="font-display font-bold text-2xl sm:text-3xl text-slate-950"
          >
            Thank you for your order, {order.customer.fullName.split(' ')[0]}!
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Your simulated order has been received and a confirmation summary
            is ready below.
          </p>
        </div>

        {/* Order Metadata Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 rounded-xl border border-slate-200 p-4 text-sm">
          <div className="flex items-center gap-3">
            <Receipt className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-slate-500">Order ID</p>
              <p className="font-mono font-semibold text-slate-950 tabular-nums">
                {order.orderId}
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500">Order Date</p>
            <p className="font-medium text-slate-900">{formattedDate}</p>
          </div>
        </div>

        {/* Customer Shipping Information */}
        <div className="rounded-xl border border-slate-200 p-4 sm:p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
            <span>Customer & Shipping Details</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 pt-1">
            <div>
              <p className="font-semibold text-slate-950">
                {order.customer.fullName}
              </p>
              <p>{order.customer.email}</p>
              <p className="font-mono text-xs text-slate-600 mt-0.5">
                {order.customer.phone}
              </p>
            </div>
            <div>
              <p>{order.customer.address}</p>
              <p>
                {order.customer.city}, {order.customer.postalCode}
              </p>
            </div>
          </div>
        </div>

        {/* Purchased Items */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Package className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
            <span>Purchased Items ({order.items.length})</span>
          </div>
          <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {order.items.map((item) => (
              <li
                key={item.id}
                className="p-3.5 flex items-center justify-between gap-4 bg-white text-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-lg bg-slate-50 border border-slate-200/80 p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-slate-950 line-clamp-1">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums">
                      Qty {item.quantity} × {formatCurrency(item.price)}
                    </p>
                  </div>
                </div>
                <span className="font-mono font-semibold text-slate-950 tabular-nums shrink-0">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Order Financial Summary */}
        <dl className="bg-slate-50 rounded-xl border border-slate-200 p-4 sm:p-5 space-y-2 text-sm">
          <div className="flex justify-between text-slate-600">
            <dt>Subtotal</dt>
            <dd className="font-mono font-medium text-slate-900 tabular-nums">
              {formatCurrency(order.subtotal)}
            </dd>
          </div>
          <div className="flex justify-between text-slate-600">
            <dt>Tax (8%)</dt>
            <dd className="font-mono font-medium text-slate-900 tabular-nums">
              {formatCurrency(order.tax)}
            </dd>
          </div>
          <div className="flex justify-between text-slate-600">
            <dt>Shipping</dt>
            <dd className="font-mono font-medium text-slate-900 tabular-nums">
              {order.shipping === 0 ? 'Free' : formatCurrency(order.shipping)}
            </dd>
          </div>
          <div className="pt-2.5 border-t border-slate-200 flex justify-between text-base font-bold text-slate-950">
            <dt className="font-display">Total Paid (Simulated)</dt>
            <dd className="font-mono tabular-nums">
              {formatCurrency(order.total)}
            </dd>
          </div>
        </dl>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={onContinueShopping}
            className="h-12 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
