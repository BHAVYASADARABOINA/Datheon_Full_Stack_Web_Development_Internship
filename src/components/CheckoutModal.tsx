import { useEffect, useState, type FormEvent } from 'react';
import { Lock, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { CheckoutFormData, OrderRecord } from '../types';
import { formatCurrency, generateOrderId } from '../utils/cartUtils';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderComplete: (order: OrderRecord) => void;
}

const INITIAL_FORM: CheckoutFormData = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
};

type FormErrors = Partial<Record<keyof CheckoutFormData, string>>;

export function CheckoutModal({
  isOpen,
  onClose,
  onOrderComplete,
}: CheckoutModalProps) {
  const {
    cartItems,
    calculateSubtotal,
    calculateTax,
    calculateShipping,
    calculateTotal,
    clearCart,
    showToast,
  } = useCart();

  const [formData, setFormData] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = calculateSubtotal();
  const tax = calculateTax();
  const shipping = calculateShipping();
  const total = calculateTotal();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (formData.address.trim().length < 5) {
      nextErrors.address = 'Please enter your street shipping address.';
    }
    if (formData.city.trim().length < 2) {
      nextErrors.city = 'Please enter your city.';
    }
    if (formData.postalCode.trim().length < 3) {
      nextErrors.postalCode = 'Please enter a valid postal code.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof CheckoutFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      showToast('Your shopping bag is empty.', 'error');
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newOrder: OrderRecord = {
      orderId: generateOrderId(),
      createdAt: new Date().toISOString(),
      customer: {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        postalCode: formData.postalCode.trim(),
      },
      items: cartItems.map((item) => ({ ...item })),
      subtotal,
      tax,
      shipping,
      total,
    };

    clearCart();
    setFormData(INITIAL_FORM);
    setErrors({});
    showToast(`Order ${newOrder.orderId} confirmed!`);
    onOrderComplete(newOrder);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2
              id="checkout-modal-title"
              className="font-display font-bold text-xl text-slate-950"
            >
              Simulated Checkout
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Demo order flow — no real payment details are collected or
              processed.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-950 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display font-semibold text-lg text-slate-950">
              Your bag is empty
            </h3>
            <p className="text-sm text-slate-500">
              Add at least one item to your bag before proceeding to checkout.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8"
          >
            {/* Customer & Shipping Form */}
            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-display font-semibold text-base text-slate-950 border-b border-slate-200 pb-2.5">
                Shipping Details
              </h3>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full h-11 px-3.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors ${
                      errors.fullName
                        ? 'border-rose-500 bg-rose-50/40'
                        : 'border-slate-200 focus:border-blue-600'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Email Address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="alex@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full h-11 px-3.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-rose-500 bg-rose-50/40'
                          : 'border-slate-200 focus:border-blue-600'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Phone Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="(555) 234-5678"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full h-11 px-3.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors ${
                        errors.phone
                          ? 'border-rose-500 bg-rose-50/40'
                          : 'border-slate-200 focus:border-blue-600'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Shipping Address <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    placeholder="742 Evergreen Terrace, Apt 4B"
                    aria-invalid={Boolean(errors.address)}
                    className={`w-full h-11 px-3.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors ${
                      errors.address
                        ? 'border-rose-500 bg-rose-50/40'
                        : 'border-slate-200 focus:border-blue-600'
                    }`}
                  />
                  {errors.address && (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      City <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      placeholder="San Francisco"
                      aria-invalid={Boolean(errors.city)}
                      className={`w-full h-11 px-3.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors ${
                        errors.city
                          ? 'border-rose-500 bg-rose-50/40'
                          : 'border-slate-200 focus:border-blue-600'
                      }`}
                    />
                    {errors.city && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Postal Code <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      required
                      value={formData.postalCode}
                      onChange={(e) => handleChange('postalCode', e.target.value)}
                      placeholder="94107"
                      aria-invalid={Boolean(errors.postalCode)}
                      className={`w-full h-11 px-3.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors ${
                        errors.postalCode
                          ? 'border-rose-500 bg-rose-50/40'
                          : 'border-slate-200 focus:border-blue-600'
                      }`}
                    />
                    {errors.postalCode && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {errors.postalCode}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary Column */}
            <div className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-base text-slate-950 border-b border-slate-200 pb-2.5">
                  Order Summary
                </h3>

                <ul className="divide-y divide-slate-200/80 max-h-56 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <li
                      key={item.id}
                      className="py-2.5 flex items-start justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 line-clamp-1">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                          Qty {item.quantity} × {formatCurrency(item.price)}
                        </p>
                      </div>
                      <span className="font-mono font-medium text-slate-900 tabular-nums shrink-0">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="space-y-2 pt-3 border-t border-slate-200 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <dt>Subtotal</dt>
                    <dd className="font-mono font-medium text-slate-900 tabular-nums">
                      {formatCurrency(subtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <dt>Tax (8%)</dt>
                    <dd className="font-mono font-medium text-slate-900 tabular-nums">
                      {formatCurrency(tax)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <dt>Shipping</dt>
                    <dd className="font-mono font-medium text-slate-900 tabular-nums">
                      {shipping === 0 ? (
                        <span className="text-emerald-700 font-semibold">
                          Free
                        </span>
                      ) : (
                        formatCurrency(shipping)
                      )}
                    </dd>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-slate-200 text-base font-bold text-slate-950">
                    <dt className="font-display">Grand Total</dt>
                    <dd className="font-mono tabular-nums">
                      {formatCurrency(total)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  className="w-full h-12 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>Place Simulated Order · {formatCurrency(total)}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full h-10 px-4 rounded-xl border border-slate-300 bg-white hover:border-slate-900 text-slate-700 font-medium text-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
