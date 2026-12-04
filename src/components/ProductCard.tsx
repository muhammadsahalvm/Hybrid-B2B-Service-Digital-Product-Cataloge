import React from 'react';
import { Eye, FileText } from 'lucide-react';
import { Product } from '../data/products';
import { Button } from './Button';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  return (
    <article className="group bg-white border border-black/8 overflow-hidden flex flex-col transition-all duration-200 hover:border-[#F95715]/60 hover:shadow-lg chamfer-br">
      <div className="relative aspect-[4/3] bg-[#ECEEF0] overflow-hidden border-b border-black/8">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 bg-[#14171C]/90 text-white text-[11px] font-semibold uppercase tracking-wider backdrop-blur-xs">
          {product.categoryName}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5F6672] mb-1.5">
          <span className="font-semibold text-[#F95715] truncate">{product.brand}</span>
          <span className="font-mono text-[11px] text-[#5F6672] shrink-0">
            {product.modelNumber}
          </span>
        </div>

        <h3 className="text-base font-bold text-[#181B20] leading-snug line-clamp-2">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-[#5F6672] leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-black/6 grid grid-cols-2 gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(product)}
            className="w-full"
          >
            <Eye className="w-3.5 h-3.5" />
            View Details
          </Button>
          <Button
            to="/contact"
            state={{ product }}
            variant="primary"
            size="sm"
            className="w-full chamfer-br-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            Request Quote
          </Button>
        </div>
      </div>
    </article>
  );
};
