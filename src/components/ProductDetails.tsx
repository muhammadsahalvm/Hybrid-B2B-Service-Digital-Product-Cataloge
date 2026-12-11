import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { PRODUCTS, StaticProduct } from '../data/catalog';
import { Button } from './Button';
import { BrandLogo } from './BrandLogo';

interface ProductDetailsProps {
  product: StaticProduct | null;
  onClose: () => void;
  onSelectRelated?: (product: StaticProduct) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  onClose,
  onSelectRelated,
}) => {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const related = PRODUCTS.filter(
    (p) => p.category_slug === product.category_slug && p.id !== product.id
  ).slice(0, 2);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-xs animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#E5E7EB]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1F3A]">
            <span>{product.category_name}</span>
            <span className="text-[#E5E7EB]">•</span>
            <span className="font-mono text-[#555E6B]">{product.model_number}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to={`/products/${product.slug}`}
              onClick={onClose}
              className="text-xs font-semibold text-[#0B1F3A] hover:text-[#081529] inline-flex items-center gap-1 mr-2"
            >
              Full Page
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="p-2 rounded-full text-[#555E6B] hover:text-[#111111] hover:bg-[#F7F8FA] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-[4/3] bg-[#F7F8FA] rounded-xl overflow-hidden border border-[#E5E7EB]">
              <img
                src={product.image}
                alt={product.name}
                className={`w-full h-full ${product.manufacturer_url ? 'object-contain p-4' : 'object-cover'}`}
              />
            </div>

            {product.typical_applications && (
              <div className="p-4 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs text-[#555E6B]">
                <div className="font-semibold text-[#111111] mb-1">Typical Applications</div>
                <p>{product.typical_applications}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="text-xs font-semibold text-[#0B1F3A] mb-1 inline-flex items-center gap-2">
              <BrandLogo brandSlug={product.brand_slug} brandName={product.brand_name} className="h-6 w-6" />
              {product.brand_name}
            </div>
            <h2 id="product-modal-title" className="text-2xl font-extrabold text-[#111111] leading-tight">
              {product.name}
            </h2>
            <p className="mt-1 text-xs font-mono text-[#555E6B]">
              Model Number: {product.model_number}
            </p>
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

            <p className="mt-4 text-sm sm:text-base text-[#111111] leading-relaxed">
              {product.detailed_description}
            </p>

            {product.features.length > 0 && (
              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#111111] mb-2.5">
                  Key Features
                </h3>
                <ul className="space-y-1.5">
                  {product.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[#111111]">
                      <CheckCircle2 className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.specifications.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#111111] mb-3">
                  Technical Specifications
                </h3>
                <div className="border border-[#E5E7EB] rounded-xl overflow-hidden divide-y divide-[#E5E7EB]">
                  {product.specifications.map((spec, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 text-sm bg-white odd:bg-[#F7F8FA]"
                    >
                      <dt className="sm:col-span-5 font-medium text-[#555E6B]">{spec.label}</dt>
                      <dd className="sm:col-span-7 font-medium text-[#111111] mt-0.5 sm:mt-0">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {related.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#111111] mb-3">
                  Related Products
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {related.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectRelated && onSelectRelated(rel)}
                      className="text-left p-3 rounded-xl border border-[#E5E7EB] hover:border-[#0B1F3A] transition-colors cursor-pointer"
                    >
                      <div className="text-[11px] font-semibold text-[#0B1F3A]">{rel.brand_name}</div>
                      <div className="text-xs font-bold text-[#111111] line-clamp-1">{rel.name}</div>
                      <div className="text-[11px] font-mono text-[#555E6B]">{rel.model_number}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7 pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
              <Button type="button" variant="outline" size="md" onClick={onClose}>
                Close
              </Button>
              <Button
                to="/contact"
                state={{ product }}
                onClick={onClose}
                variant="primary"
                size="lg"
              >
                Enquire on WhatsApp
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
