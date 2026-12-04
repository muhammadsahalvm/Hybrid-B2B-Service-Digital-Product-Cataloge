import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageSearch, RotateCcw } from 'lucide-react';
import { PRODUCTS, Product } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { ProductFilter } from '../components/ProductFilter';
import { ProductCard } from '../components/ProductCard';
import { ProductDetails } from '../components/ProductDetails';
import { CTASection } from '../components/CTASection';
import { Button } from '../components/Button';

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : 'all'
  );
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    if (paramCat === 'all' || CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: categoryId }, { replace: true });
    }
  };

  const brands = useMemo(() => {
    return Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.categoryId === selectedCategory;
      const matchesBrand =
        selectedBrand === 'all' || product.brand === selectedBrand;
      const matchesQuery =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.modelNumber.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.categoryName.toLowerCase().includes(query);
      return matchesCategory && matchesBrand && matchesQuery;
    });
  }, [searchQuery, selectedCategory, selectedBrand]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedBrand('all');
    handleCategoryChange('all');
  };

  return (
    <div>
      {/* PAGE HERO */}
      <section className="bg-[#14171C] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl animate-fade-up">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-[2px] w-5 bg-[#F95715]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715]">
                B2B Product Enquiry Catalogue
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Explore Our Product Catalogue
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#C6D3E3] leading-relaxed">
              Discover electronics and low-voltage products designed to support modern
              infrastructure and connectivity.
            </p>
          </div>
        </div>
      </section>

      {/* CATALOGUE WORKSPACE */}
      <section className="py-12 lg:py-16 bg-[#ECEEF0] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            selectedBrand={selectedBrand}
            onBrandChange={setSelectedBrand}
            brands={brands}
            totalCount={PRODUCTS.length}
            filteredCount={filteredProducts.length}
            onClearFilters={handleClearFilters}
          />

          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={(p) => setActiveProduct(p)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 bg-white border border-[#E2E8F0] rounded-lg p-12 text-center max-w-xl mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#ECEEF0] text-[#F95715] flex items-center justify-center mx-auto mb-4">
                <PackageSearch className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-bold text-[#14171C]">No Matching Products Found</h2>
              <p className="mt-2 text-sm text-[#5F6672] leading-relaxed">
                No products matched your current search or filter selection. Try adjusting your
                keywords or clearing the active filters.
              </p>
              <div className="mt-6">
                <Button type="button" variant="primary" size="md" onClick={handleClearFilters}>
                  <RotateCcw className="w-4 h-4" />
                  Clear All Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection
        eyebrow="Custom Sourcing & BOQ Support"
        headline="Need a Specific Model or Bulk Quotation?"
        description="Send us your project specifications or bill of quantities and our team will prepare a tailored commercial quote."
        buttonLabel="Request a Quote"
        buttonTo="/contact"
      />

      {/* Product Details Modal */}
      <ProductDetails product={activeProduct} onClose={() => setActiveProduct(null)} />
    </div>
  );
};
