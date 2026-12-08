import { ArrowUpDown, Search, X } from 'lucide-react';
import type { SortOption } from '../types';
import { formatCategoryLabel } from '../utils/cartUtils';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  filteredCount: number;
  totalCount: number;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  filteredCount,
  totalCount,
}: CategoryFilterProps) {
  const filterTabs = ['all', ...categories];

  return (
    <div className="space-y-5 mb-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-blue-600">
            Storefront Catalog
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950 tracking-tight mt-1">
            {formatCategoryLabel(selectedCategory)}
          </h2>
        </div>
        <p className="text-sm text-slate-500 tabular-nums">
          Showing <span className="font-semibold text-slate-900">{filteredCount}</span>{' '}
          of <span className="font-semibold text-slate-900">{totalCount}</span>{' '}
          products
        </p>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        {/* Category Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full"
        >
          {filterTabs.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {formatCategoryLabel(category)}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <div className="relative flex-1 sm:w-60">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by product name..."
              aria-label="Filter products by name"
              className="w-full h-10 pl-9 pr-8 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear catalog search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative flex items-center">
            <ArrowUpDown
              aria-hidden="true"
              className="w-4 h-4 text-slate-500 absolute left-3 pointer-events-none"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-10 pl-9 pr-8 text-sm font-medium bg-white border border-slate-200 rounded-xl text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer w-full sm:w-auto"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: Top Rated</option>
              <option value="title-asc">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
