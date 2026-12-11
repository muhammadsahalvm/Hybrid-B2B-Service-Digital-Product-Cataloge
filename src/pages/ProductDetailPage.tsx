import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { BrandLogo } from '../components/BrandLogo';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#111111]">Product Not Found</h1>
        <p className="mt-2 text-sm text-[#555E6B]">The requested product could not be located.</p>
        <div className="mt-6">
          <Button to="/products" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4" />
            Back to Catalogue
          </Button>
        </div>
      </div>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.category_slug === product.category_slug && p.id !== product.id
  ).slice(0, 3);

  return (
    <div className="bg-white py-10 lg:py-14">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="mb-6 text-xs text-[#555E6B] flex items-center gap-2">
          <Link to="/products" className="hover:text-[#0B1F3A] inline-flex items-center gap-1 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" />
            Products &amp; Services
          </Link>
          <span>/</span>
          <Link to={`/products?category=${product.category_slug}`} className="hover:text-[#0B1F3A]">
            {product.category_name}
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">{product.model_number}</span>
        </nav>

        <div className="bg-[#F7F8FA] border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] bg-white rounded-2xl overflow-hidden border border-[#E5E7EB] p-4 flex items-center justify-center">
              <img src={product.image} alt={product.name} className="max-h-full w-auto object-contain" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="px-3 py-1 rounded-full bg-white border border-[#E5E7EB] text-[#111111]">
                {product.category_name}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#0B1F3A]">
                <BrandLogo brandSlug={product.brand_slug} brandName={product.brand_name} className="h-5 w-5" />
                {product.brand_name}
              </span>
              <span className="font-mono text-[#555E6B]">Model: {product.model_number}</span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#111111]">
              {product.name}
            </h1>

            {product.manufacturer_url && (
              <a
                href={product.manufacturer_url}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] hover:text-[#081529]"
              >
                Manufacturer specifications <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            <p className="mt-4 text-sm sm:text-base text-[#555E6B] leading-relaxed">
              {product.detailed_description}
            </p>

            {product.typical_applications && (
              <div className="mt-5 p-4 rounded-xl bg-white border border-[#E5E7EB]">
                <div className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                  Typical Applications
                </div>
                <p className="mt-1 text-sm text-[#555E6B]">{product.typical_applications}</p>
              </div>
            )}

            {product.features.length > 0 && (
              <div className="mt-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#111111] mb-3">
                  Key Features
                </h2>
                <ul className="space-y-2">
                  {product.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#111111]">
                      <CheckCircle2 className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.specifications.length > 0 && (
              <div className="mt-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#111111] mb-3">
                  Technical Specifications
                </h2>
                <div className="border border-[#E5E7EB] rounded-xl overflow-hidden divide-y divide-[#E5E7EB]">
                  {product.specifications.map((spec, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 text-sm bg-white odd:bg-[#F7F8FA]"
                    >
                      <dt className="sm:col-span-5 font-medium text-[#555E6B]">{spec.label}</dt>
                      <dd className="sm:col-span-7 font-medium text-[#111111]">{spec.value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-[#E5E7EB]">
              <Button to="/contact" state={{ product }} variant="primary" size="lg">
                Enquire on WhatsApp
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold text-[#111111] mb-5">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
