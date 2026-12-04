import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PixelGrid } from './BrandMotifs';

interface CTASectionProps {
  eyebrow?: string;
  headline: string;
  description?: string;
  buttonLabel: string;
  buttonTo?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  eyebrow = 'Project & Product Enquiries',
  headline,
  description,
  buttonLabel,
  buttonTo = '/contact',
}) => {
  return (
    <section className="relative bg-[#14171C] text-white overflow-hidden">
      <PixelGrid tone="dark" className="absolute bottom-0 left-6 opacity-70" />
      <PixelGrid tone="dark" className="absolute top-0 right-6 opacity-70" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#F95715]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                {eyebrow}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase text-white leading-tight">
              {headline}
            </h2>
            {description && (
              <p className="mt-3.5 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <div className="shrink-0">
            <Link to={buttonTo} className="inline-flex items-stretch group">
              <span className="px-6 py-3.5 bg-white text-[#181B20] text-sm font-semibold tracking-wide group-hover:bg-[#F3F4F6] transition-colors">
                {buttonLabel}
              </span>
              <span className="px-4 py-3.5 bg-[#F95715] text-white flex items-center justify-center group-hover:bg-[#E0480B] transition-colors chamfer-br-sm">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
