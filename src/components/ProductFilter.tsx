import React, { useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { BRANDS, StaticBrand } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

interface ProductFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedBrand: string;
  onBrandChange: (value: string) => void;
  brands: StaticBrand[];
  onClearFilters: () => void;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  searchQuery,
  onSearchChange,
  selectedBrand,
  onBrandChange,
  brands,
  onClearFilters,
}) => {
  const [brandMenuOpen, setBrandMenuOpen] = useState(false);
  const selected = BRANDS.find((brand) => brand.slug === selectedBrand);
  const hasActiveFilter = searchQuery.trim() !== '' || selectedBrand !== 'all';

  const selectBrand = (brandSlug: string) => {
    onBrandChange(brandSlug);
    setBrandMenuOpen(false);
  };

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-4 sm:p-5">
      <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12">
        <div className="relative md:col-span-7">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555E6B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by product name, model number, or keyword..."
            aria-label="Search products"
            className="w-full rounded-full border border-[#E5E7EB] bg-white py-2.5 pl-10 pr-9 text-sm text-[#111111] placeholder:text-[#555E6B] focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#555E6B] hover:text-[#111111]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="relative md:col-span-5">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={brandMenuOpen}
            onClick={() => setBrandMenuOpen((open) => !open)}
            className="flex w-full items-center justify-between gap-3 rounded-full border border-[#E5E7EB] bg-white px-4 py-2.5 text-left text-sm text-[#111111] focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/15"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              {selected ? <BrandLogo brandSlug={selected.slug} brandName={selected.name} className="h-5 w-5 shrink-0" /> : null}
              <span className="truncate">{selected?.name ?? 'All Brands'}</span>
            </span>
            <ChevronDown className={`h-4 w-4 shrink-0 text-[#555E6B] transition-transform ${brandMenuOpen ? 'rotate-180' : ''}`} />
          </button>
          {brandMenuOpen && (
            <div role="listbox" aria-label="Choose a brand" className="absolute inset-x-0 top-[calc(100%+8px)] z-30 max-h-64 overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-xl">
              <button
                type="button"
                role="option"
                aria-selected={selectedBrand === 'all'}
                onClick={() => selectBrand('all')}
                className={`flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm hover:bg-[#F7F8FA] ${selectedBrand === 'all' ? 'font-semibold text-[#0B1F3A]' : 'text-[#111111]'}`}
              >
                All Brands
              </button>
              {brands.map((brand) => (
                <button
                  key={brand.slug}
                  type="button"
                  role="option"
                  aria-selected={selectedBrand === brand.slug}
                  onClick={() => selectBrand(brand.slug)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F7F8FA] ${selectedBrand === brand.slug ? 'font-semibold text-[#0B1F3A]' : 'text-[#111111]'}`}
                >
                  <BrandLogo brandSlug={brand.slug} brandName={brand.name} className="h-6 w-6 shrink-0" />
                  {brand.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {hasActiveFilter && (
        <div className="mt-3 flex justify-end">
          <button type="button" onClick={onClearFilters} className="cursor-pointer text-xs font-semibold text-[#0B1F3A] hover:text-[#081529]">
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
};
