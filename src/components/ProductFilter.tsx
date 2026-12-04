import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

interface ProductFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
  brands: string[];
  totalCount: number;
  filteredCount: number;
  onClearFilters: () => void;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedBrand,
  onBrandChange,
  brands,
  totalCount,
  filteredCount,
  onClearFilters,
}) => {
  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'all' || selectedBrand !== 'all';

  return (
    <div className="space-y-5">
      {/* Search and Brand Bar */}
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 sm:p-5 shadow-2xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <label htmlFor="product-search" className="sr-only">
              Search products by name or model
            </label>
            <Search className="w-4 h-4 text-[#5F6672] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="product-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products by name, model, or keyword..."
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#ECEEF0] border border-[#DCE3EB] rounded-md text-[#181B20] placeholder:text-[#5F6672] focus:outline-none focus:bg-white focus:border-[#F95715] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5F6672] hover:text-[#14171C]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Brand Filter */}
          <div className="md:col-span-4 flex items-center gap-2.5">
            <SlidersHorizontal className="w-4 h-4 text-[#5F6672] shrink-0" />
            <label htmlFor="brand-filter" className="sr-only">
              Filter by brand
            </label>
            <select
              id="brand-filter"
              value={selectedBrand}
              onChange={(e) => onBrandChange(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#ECEEF0] border border-[#DCE3EB] rounded-md text-[#181B20] focus:outline-none focus:bg-white focus:border-[#F95715] transition-colors"
            >
              <option value="all">All Brands (Demo)</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Clear All */}
          <div className="md:col-span-2 flex justify-start md:justify-end">
            <button
              type="button"
              onClick={onClearFilters}
              disabled={!hasActiveFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F95715] hover:text-[#14171C] disabled:text-[#9AA5B4] disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Product Categories">
        <button
          type="button"
          onClick={() => onCategoryChange('all')}
          className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
            selectedCategory === 'all'
              ? 'bg-[#14171C] text-white border-[#14171C]'
              : 'bg-white text-[#181B20] border-[#DCE3EB] hover:border-[#F95715] hover:text-[#F95715]'
          }`}
        >
          All Products
        </button>
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onCategoryChange(category.id)}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                active
                  ? 'bg-[#F95715] text-white border-[#F95715]'
                  : 'bg-white text-[#181B20] border-[#DCE3EB] hover:border-[#F95715] hover:text-[#F95715]'
              }`}
            >
              {category.shortName}
            </button>
          );
        })}
      </div>

      {/* Result Count Bar */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-[#5F6672] pt-1">
        <p>
          Showing <span className="font-semibold text-[#14171C]">{filteredCount}</span> of{' '}
          <span className="font-semibold text-[#14171C]">{totalCount}</span> demo products
        </p>
      </div>
    </div>
  );
};
