import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CTASectionProps {
  eyebrow?: string;
  headline: string;
  description?: string;
  buttonLabel: string;
  buttonTo?: string;
  image?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  eyebrow = 'Enquiries & Quotations',
  headline,
  description,
  buttonLabel,
  buttonTo = '/contact',
  image,
}) => {
  return (
    <section className="bg-white border-t border-[#E5E7EB]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className={`relative isolate overflow-hidden rounded-2xl bg-[#081529] ${image ? 'min-h-[250px] sm:min-h-[280px]' : 'p-8 sm:p-12'}`}>
          {image && <img src={image} alt="Modern building with integrated security and technology systems" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />}
          {image && <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061326]/95 via-[#061326]/80 to-[#061326]/20" />}
          <div className={`flex h-full flex-col gap-8 ${image ? 'min-h-[250px] justify-center p-7 sm:min-h-[280px] sm:p-10 lg:flex-row lg:items-center lg:justify-between' : 'lg:flex-row lg:items-center lg:justify-between'}`}>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-white" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                {eyebrow}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {headline}
            </h2>
            {description && (
              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <div className="shrink-0">
            <Link
              to={buttonTo}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#0B1F3A] text-sm font-semibold hover:bg-[#E9EDF2] transition-colors"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
