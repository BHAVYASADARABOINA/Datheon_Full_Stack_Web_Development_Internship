import { useState } from 'react';
import { ArrowRight, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import {
  formatCategoryLabel,
  getCategoryShowcaseImage,
} from '../utils/cartUtils';

interface HeroProps {
  categories: string[];
  categoryCounts: Record<string, number>;
  onShopNow: () => void;
  onSelectCategory: (category: string) => void;
}

export function Hero({
  categories,
  categoryCounts,
  onShopNow,
  onSelectCategory,
}: HeroProps) {
  const [heroImageError, setHeroImageError] = useState(false);
  const [failedCatImages, setFailedCatImages] = useState<
    Record<string, boolean>
  >({});

  const handleCategoryCardClick = (category: string) => {
    onSelectCategory(category);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="bg-white">
      {/* Main Storefront Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-blue-600 mb-4">
                Curated Essentials · Season Collection
              </p>

              <h1 className="font-display font-bold text-slate-950 tracking-tight leading-[1.08] text-4xl sm:text-5xl lg:text-[3.25rem] [text-wrap:balance] max-w-xl">
                Discover Products You&apos;ll Love
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
                Thoughtfully selected electronics, fine jewelry, and modern
                apparel built for everyday life. Transparent pricing, instant
                filtering, and complimentary shipping over $100.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onShopNow}
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm sm:text-base shadow-xs transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#categories"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl border border-slate-300 hover:border-slate-900 text-slate-800 hover:text-slate-950 font-medium text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                  Browse Categories
                </a>
              </div>
            </div>

            {/* Adjacent Value Proposition Strip */}
            <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <div className="flex items-center gap-1.5 text-slate-950 font-semibold text-sm">
                  <Truck className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                  <span>Free Shipping</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  On orders above $100
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-slate-950 font-semibold text-sm">
                  <PackageCheck className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                  <span>Live Catalog</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Verified store items
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-slate-950 font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                  <span>Easy Returns</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  30-day guarantee
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
              {!heroImageError ? (
                <img
                  src="/src/assets/images/hero_curated_collection_1796738295193.jpg"
                  alt="Curated ShopSphere collection featuring slate headphones, tailored wool coat, watch, and gold ring"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 text-center">
                  <span className="font-display font-semibold text-lg text-slate-900">
                    ShopSphere Seasonal Edit
                  </span>
                  <span className="text-sm text-slate-500 mt-1">
                    Electronics · Jewelry · Menswear · Womenswear
                  </span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-200">
                    Seasonal Offer
                  </p>
                  <p className="text-white font-display font-semibold text-lg sm:text-xl mt-0.5">
                    Complimentary Delivery Over $100
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onShopNow}
                  className="px-4 py-2 rounded-lg bg-white text-slate-950 hover:bg-blue-50 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore All
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories Strip */}
      <section
        id="categories"
        aria-labelledby="featured-categories-heading"
        className="border-y border-slate-200/80 bg-slate-50/70 py-12 lg:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-blue-600">
                Shop by Department
              </p>
              <h2
                id="featured-categories-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-slate-950 tracking-tight mt-1"
              >
                Featured Categories
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Select a department to filter the live catalog and explore curated
              items tailored to your everyday essentials.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {categories.map((category) => {
              const label = formatCategoryLabel(category);
              const count = categoryCounts[category] ?? 0;
              const imgSrc = getCategoryShowcaseImage(category);
              const hasFailed = failedCatImages[category];

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryCardClick(category)}
                  className="group text-left bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                    {!hasFailed ? (
                      <img
                        src={imgSrc}
                        alt={`${label} department showcase`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCatImages((prev) => ({
                            ...prev,
                            [category]: true,
                          }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-600 font-display font-medium text-sm">
                        {label}
                      </div>
                    )}
                  </div>
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display font-semibold text-base text-slate-950 group-hover:text-blue-600 transition-colors">
                        {label}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                        {count > 0 ? `${count} products` : 'Explore department'}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-600 text-slate-700 group-hover:text-white flex items-center justify-center transition-colors shrink-0"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
