import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { PackageSearch, RotateCcw, ArrowRight } from 'lucide-react';
import {
  BRANDS,
  CATEGORIES,
  PRODUCTS,
  SERVICES,
  StaticProduct,
} from '../data/catalog';
import { ProductFilter } from '../components/ProductFilter';
import { ProductCard } from '../components/ProductCard';
import { ProductDetails } from '../components/ProductDetails';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { Button } from '../components/Button';
import { BrandLogo } from '../components/BrandLogo';

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('category') || 'all'
  );
  const [selectedBrand, setSelectedBrand] = useState<string>(
    searchParams.get('brand') || 'all'
  );
  const [activeProduct, setActiveProduct] = useState<StaticProduct | null>(null);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSelectedBrand(searchParams.get('brand') || 'all');
  }, [searchParams]);

  const updateUrlParams = (cat: string, brand: string) => {
    const next = new URLSearchParams();
    if (cat !== 'all') next.set('category', cat);
    if (brand !== 'all') next.set('brand', brand);
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (catSlug: string) => {
    setSelectedCategory(catSlug);
    updateUrlParams(catSlug, selectedBrand);
  };

  const handleBrandChange = (brandSlug: string) => {
    setSelectedBrand(brandSlug);
    updateUrlParams(selectedCategory, brandSlug);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSearchParams({}, { replace: true });
  };

  const visibleBrands = useMemo(() => {
    if (selectedCategory === 'all') return BRANDS;
    return BRANDS.filter((b) => b.categories.includes(selectedCategory));
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catOk = selectedCategory === 'all' || p.category_slug === selectedCategory;
      const brandOk = selectedBrand === 'all' || p.brand_slug === selectedBrand;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.model_number.toLowerCase().includes(q) ||
        p.brand_name.toLowerCase().includes(q) ||
        p.category_name.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q);
      return catOk && brandOk && searchOk;
    });
  }, [searchQuery, selectedCategory, selectedBrand]);

  return (
    <div className="bg-white text-[#111111]">
      {/* PAGE HEADER */}
      <section className="bg-[#F7F8FA] border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl font-extrabold leading-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Products &amp; Services
            </h1>
            <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-4 text-left sm:grid-cols-2">
              <a
                href="#products"
                className="group relative isolate flex min-h-[190px] items-end overflow-hidden rounded-2xl bg-[#0B1F3A] p-5 text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3747B8] focus-visible:ring-offset-2 sm:min-h-[220px] sm:p-6"
              >
                <img src="/images/cat-cctv.jpg" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071629]/95 via-[#071629]/45 to-[#071629]/5" />
                <span className="flex w-full items-end justify-between gap-3">
                  <span>
                    <span className="block text-lg font-bold text-white sm:text-xl">Product Catalogue</span>
                    <span className="mt-1 block text-xs text-white/85">Browse {PRODUCTS.length} hardware products</span>
                  </span>
                  <span className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
                </span>
              </a>
              <a
                href="#services"
                className="group relative isolate flex min-h-[190px] items-end overflow-hidden rounded-2xl bg-[#0B1F3A] p-5 text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3747B8] focus-visible:ring-offset-2 sm:min-h-[220px] sm:p-6"
              >
                <img src="/images/hero-infrastructure.jpg" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071629]/95 via-[#071629]/45 to-[#071629]/5" />
                <span className="flex w-full items-end justify-between gap-3">
                  <span>
                    <span className="block text-lg font-bold text-white sm:text-xl">Our Services</span>
                    <span className="mt-1 block text-xs text-white/85">Explore {SERVICES.length} integrated services</span>
                  </span>
                  <span className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION A: PRODUCTS CATALOGUE */}
      <section id="products" className="scroll-mt-24 py-12 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <ProductFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedBrand={selectedBrand}
            onBrandChange={handleBrandChange}
            brands={visibleBrands}
            onClearFilters={handleClearFilters}
          />

          <div className="my-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">Product categories</h2>
            <div className="mt-5 grid grid-cols-3 justify-items-center gap-x-2 gap-y-5 sm:grid-cols-4 sm:gap-x-4 lg:grid-cols-7">
              {[
                { slug: 'all', name: 'All Categories', image: '/images/hero-infrastructure.jpg' },
                ...CATEGORIES.map((category) => ({ slug: category.slug, name: category.short_name, image: category.image })),
              ].map((category) => {
                const active = selectedCategory === category.slug;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleCategoryChange(category.slug)}
                    className="group flex w-full max-w-[132px] flex-col items-center gap-2 rounded-xl px-1 py-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3747B8] focus-visible:ring-offset-2"
                  >
                    <span className={`relative block h-[76px] w-[76px] overflow-hidden rounded-full border-2 bg-[#E9EDF2] transition-all group-hover:scale-105 sm:h-[92px] sm:w-[92px] ${active ? 'border-[#3747B8] ring-4 ring-[#3747B8]/20 shadow-md' : 'border-white shadow-sm group-hover:border-[#B8C2F3]'}`}>
                      <img src={category.image} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
                      <span aria-hidden="true" className={`absolute inset-0 rounded-full transition-colors ${active ? 'bg-[#0B1F3A]/15' : 'bg-[#0B1F3A]/[0.04] group-hover:bg-transparent'}`} />
                    </span>
                    <span className={`text-[11px] font-semibold leading-tight sm:text-xs ${active ? 'text-[#3747B8]' : 'text-[#555E6B] group-hover:text-[#0B1F3A]'}`}>{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showFeatures
                  onViewDetails={(p) => setActiveProduct(p)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 bg-[#F7F8FA] border border-[#E5E7EB] rounded-2xl p-12 text-center max-w-xl mx-auto">
              <div className="w-14 h-14 rounded-full bg-white border border-[#E5E7EB] text-[#0B1F3A] flex items-center justify-center mx-auto mb-4">
                <PackageSearch className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-bold text-[#111111]">No Matching Products Found</h2>
              <p className="mt-2 text-sm text-[#555E6B] leading-relaxed">
                Try adjusting your search or resetting the active category and brand filters.
              </p>
              <div className="mt-6">
                <Button type="button" variant="primary" size="md" onClick={handleClearFilters}>
                  <RotateCcw className="w-4 h-4" />
                  Clear All Filters
                </Button>
              </div>
            </div>
          )}

          {/* Neutral Brands Bar */}
          <div className="mt-14 pt-10 border-t border-[#E5E7EB]">
            <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#555E6B] mb-4">
              Brands in Our Catalogue
            </div>
            <div className="flex flex-wrap gap-2.5">
              {BRANDS.map((brand) => (
                <button
                  key={brand.slug}
                  type="button"
                  onClick={() => handleBrandChange(brand.slug)}
                  className={`px-4 py-2 rounded-full border text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                    selectedBrand === brand.slug
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-[#F7F8FA] text-[#111111] border-[#E5E7EB] hover:border-[#0B1F3A]'
                  }`}
                >
                  <BrandLogo brandSlug={brand.slug} brandName={brand.name} className="h-5 w-5" />
                  <span>{brand.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: SEPARATE SERVICES SECTION */}
      <section id="services" className="scroll-mt-24 py-14 lg:py-18 bg-[#F7F8FA] border-t border-[#E5E7EB]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Integrated Electronic System Services"
            description="Supply, installation, and integration across six core low-voltage disciplines."
          />

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to="/contact"
                state={{ serviceTitle: service.title }}
                className="group relative h-[190px] overflow-hidden rounded-lg bg-[#081529] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:h-[205px]"
              >
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071629] via-[#071629]/35 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                  <h3 className="text-sm font-bold leading-snug text-white">{service.title}</h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/80">
                    {service.short_description}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-white">
                    Learn More <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="WhatsApp Direct Enquiry"
        headline="Need a Product or System Recommendation?"
        description="Send your enquiry directly to our team on WhatsApp."
        buttonLabel="Enquire Now"
        buttonTo="/contact"
        image="/images/ind-commercial.jpg"
      />

      <ProductDetails
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onSelectRelated={(rel) => setActiveProduct(rel)}
      />
    </div>
  );
};
