import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface FooterProps {
  onSelectCategory: (category: string) => void;
  onOpenCheckout: () => void;
}

const DEPARTMENT_LINKS = [
  { label: 'All Products', value: 'all' },
  { label: 'Electronics', value: 'electronics' },
  { label: 'Jewelry', value: 'jewelery' },
  { label: "Men's Clothing", value: "men's clothing" },
  { label: "Women's Clothing", value: "women's clothing" },
];

export function Footer({ onSelectCategory, onOpenCheckout }: FooterProps) {
  const { openCart, showToast } = useCart();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleCategoryLink = (category: string) => {
    onSelectCategory(category);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to ShopSphere seasonal updates.');
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 text-white font-display font-bold text-xl tracking-tight"
            >
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4.5 h-4.5"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="8" />
                  <path d="M8 12a4 4 0 0 1 8 0" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span>ShopSphere</span>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              A modern, curated e-commerce storefront showcasing live catalog
              discovery, persistent shopping bag state, and accurate order
              calculations.
            </p>
          </div>

          {/* Departments Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-display font-semibold text-sm text-white">
              Departments
            </h3>
            <ul className="space-y-2.5 text-sm">
              {DEPARTMENT_LINKS.map((link) => (
                <li key={link.value}>
                  <button
                    type="button"
                    onClick={() => handleCategoryLink(link.value)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Storefront Actions Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-display font-semibold text-sm text-white">
              Shopping
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#categories"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Featured Categories
                </a>
              </li>
              <li>
                <a
                  href="#catalog"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Browse Catalog
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCart}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Shopping Bag
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCheckout}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Checkout
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-3.5">
            <h3 className="font-display font-semibold text-sm text-white">
              Stay Updated
            </h3>
            <p className="text-sm text-slate-400">
              Subscribe for new catalog drops and seasonal free-shipping
              offers.
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="space-y-2"
            >
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="h-11 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  <span>Join</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {emailError && (
                <p role="alert" className="text-xs text-rose-400">
                  {emailError}
                </p>
              )}
              {subscribed && (
                <p className="text-xs text-emerald-400 inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>You&apos;re subscribed to ShopSphere updates.</span>
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} ShopSphere. All rights reserved.
          </p>
          <p>
            Free shipping on orders over $100 · Product data powered by
            FakeStoreAPI
          </p>
        </div>
      </div>
    </footer>
  );
}
