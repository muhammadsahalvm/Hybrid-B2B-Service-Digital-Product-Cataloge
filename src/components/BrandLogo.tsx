import React from 'react';

interface BrandLogoProps {
  brandSlug: string;
  brandName: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ brandSlug, brandName, className = 'h-8 w-8' }) => (
  <img
    src={`/images/brands/${brandSlug}.png`}
    alt={`${brandName} logo`}
    loading="lazy"
    className={`shrink-0 object-contain ${className}`}
    onError={(event) => {
      event.currentTarget.style.display = 'none';
    }}
  />
);
