import React, { useEffect, useState } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Product } from '../data/products';
import { Button } from './Button';

interface ProductDetailsProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product, onClose }) => {
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    if (product) {
      setActiveImage(product.gallery[0] || product.image);
    }
  }, [product]);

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14171C]/65 backdrop-blur-xs animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-2xl border border-[#E2E8F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F95715]">
            <span>{product.categoryName}</span>
            <span className="text-[#CBD5E1]">•</span>
            <span className="font-mono text-[#5F6672]">{product.modelNumber}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="p-2 rounded-md text-[#5F6672] hover:text-[#14171C] hover:bg-[#ECEEF0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Image Gallery */}
          <div className="lg:col-span-5 space-y-3">
            <div className="aspect-[4/3] bg-[#ECEEF0] rounded-lg overflow-hidden border border-[#E2E8F0]">
              <img
                src={activeImage || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-2.5">
                {product.gallery.map((imgUrl, idx) => {
                  const isSelected = (activeImage || product.image) === imgUrl;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      className={`aspect-[4/3] rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#F95715] ring-2 ring-[#F95715]/20'
                          : 'border-[#E2E8F0] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            <div className="p-3.5 rounded-md bg-[#ECEEF0] border border-[#E2E8F0] text-xs text-[#5F6672] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F95715] shrink-0 mt-0.5" />
              <span>
                B2B enquiry item. Specifications shown are fictional demo data for catalogue presentation.
              </span>
            </div>
          </div>

          {/* Product Details & Specs */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="text-xs font-semibold text-[#F95715] mb-1">
              {product.brand}
            </div>
            <h2
              id="product-modal-title"
              className="text-2xl font-bold text-[#14171C] leading-tight"
            >
              {product.name}
            </h2>
            <p className="mt-1 text-xs font-mono text-[#5F6672]">
              Model Number: {product.modelNumber}
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#181B20] leading-relaxed">
              {product.fullDescription}
            </p>

            {/* Technical Specifications */}
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#14171C] mb-3">
                Technical Specifications
              </h3>
              <div className="border border-[#E2E8F0] rounded-lg overflow-hidden divide-y divide-[#E2E8F0]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 text-sm bg-white odd:bg-[#F9FAFB]"
                  >
                    <dt className="sm:col-span-5 font-medium text-[#5F6672]">{spec.label}</dt>
                    <dd className="sm:col-span-7 font-medium text-[#181B20] mt-0.5 sm:mt-0">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Footer */}
            <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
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
                Request a Quote for This Product
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
