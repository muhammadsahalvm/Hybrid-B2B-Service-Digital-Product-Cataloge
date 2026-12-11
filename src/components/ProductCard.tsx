import React from 'react';
import { Link } from 'react-router-dom';
import {
  Cable,
  Camera,
  CheckCircle2,
  Eye,
  Fingerprint,
  HardDrive,
  Layers,
  MessageCircle,
  Monitor,
  Moon,
  ShieldCheck,
  Sun,
  Volume2,
  Wifi,
  Zap,
} from 'lucide-react';
import { StaticProduct } from '../data/catalog';
import { Button } from './Button';
import { BrandLogo } from './BrandLogo';

const getFeatureIcon = (feature: string) => {
  const text = feature.toLowerCase();
  if (/megapixel|resolution|sensor|lens|camera|image|video/.test(text)) return Camera;
  if (/night|infrared|\bir\b/.test(text)) return Moon;
  if (/wdr|light|illumination/.test(text)) return Sun;
  if (/compression|h\.265|h\.264/.test(text)) return Layers;
  if (/weather|protection|\bip\d|\bik\d|rated/.test(text)) return ShieldCheck;
  if (/wifi|wi-fi|wireless|roaming|mbps|network|poe|ethernet|rj45/.test(text)) return Wifi;
  if (/storage|microsd|micro sd|logs|record/.test(text)) return HardDrive;
  if (/power|voltage|watt|consumption/.test(text)) return Zap;
  if (/finger|face|biometric|recognition/.test(text)) return Fingerprint;
  if (/display|screen|touch|inch/.test(text)) return Monitor;
  if (/audio|speaker|microphone|two-way|intercom|voice/.test(text)) return Volume2;
  if (/cable|cat6|fiber|length|awg/.test(text)) return Cable;
  return CheckCircle2;
};

interface ProductCardProps {
  product: StaticProduct;
  onViewDetails?: (product: StaticProduct) => void;
  showFeatures?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, showFeatures = false }) => {
  return (
    <article className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:border-[#0B1F3A] hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-[4/3] bg-[#F7F8FA] overflow-hidden border-b border-[#E5E7EB] block"
      >
        <img
          src={product.image}
          alt={`${product.brand_name} ${product.name}`}
          loading="lazy"
          className={`w-full h-full transition-transform duration-500 ${
            showFeatures
              ? 'object-contain p-5 group-hover:scale-[1.01]'
              : product.manufacturer_url
                ? 'object-contain p-4 group-hover:scale-[1.03]'
                : 'object-cover group-hover:scale-[1.03]'
          }`}
        />
        {!showFeatures && <span className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-white/95 border border-[#E5E7EB] text-[#111111] text-[11px] font-semibold">
          {product.category_name}
        </span>}
      </Link>

      <div className={`flex flex-1 flex-col ${showFeatures ? 'p-4' : 'p-5'}`}>
        {showFeatures ? (
          <>
            <div className="flex items-start justify-between gap-2">
              <h3 className="min-w-0 flex-1 text-sm font-bold leading-snug text-[#111111] line-clamp-2 sm:text-base">
                <Link to={`/products/${product.slug}`} className="transition-colors hover:text-[#0B1F3A]">{product.name}</Link>
              </h3>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2.5 text-xs">
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate font-semibold text-[#0B1F3A]">
                <BrandLogo brandSlug={product.brand_slug} brandName={product.brand_name} className="h-5 w-5" />
                {product.brand_name}
              </span>
              <span className="shrink-0 font-mono text-[10px] text-[#667085]">{product.model_number}</span>
            </div>
          </>
        ) : (
          <>
            <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-[#555E6B]">
              <span className="inline-flex items-center gap-1.5 truncate font-semibold text-[#0B1F3A]">
                <BrandLogo brandSlug={product.brand_slug} brandName={product.brand_name} className="h-5 w-5" />
                {product.brand_name}
              </span>
              <span className="shrink-0 font-mono text-[11px] text-[#555E6B]">{product.model_number}</span>
            </div>
            <h3 className="text-base font-bold leading-snug text-[#111111] line-clamp-2">
              <Link to={`/products/${product.slug}`} className="transition-colors hover:text-[#0B1F3A]">{product.name}</Link>
            </h3>
          </>
        )}

        {!showFeatures && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[#555E6B] line-clamp-2">
            {product.short_description}
          </p>
        )}

        {showFeatures && (
          <ul className="mt-3 space-y-1.5">
            {product.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-[11px] leading-snug text-[#555E6B]">
                {React.createElement(getFeatureIcon(feature), { className: 'mt-px h-3.5 w-3.5 shrink-0 text-[#0B1F3A]' })}
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 pt-4 border-t border-[#E5E7EB] grid grid-cols-2 gap-2.5">
          {onViewDetails ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(product)}
              className="w-full"
            >
              <Eye className="w-3.5 h-3.5" />
              Details
            </Button>
          ) : (
            <Button to={`/products/${product.slug}`} variant="outline" size="sm" className="w-full">
              <Eye className="w-3.5 h-3.5" />
              Details
            </Button>
          )}
          <Button
            to="/contact"
            state={{ product }}
            variant="primary"
            size="sm"
            className="w-full"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Enquire
          </Button>
        </div>
      </div>
    </article>
  );
};
