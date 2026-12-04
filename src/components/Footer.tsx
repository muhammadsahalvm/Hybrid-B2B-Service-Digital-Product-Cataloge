import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Globe, Share2 } from 'lucide-react';
import { Logo } from './Logo';
import { PixelGrid, Starburst } from './BrandMotifs';
import { COMPANY_INFO } from '../data/company';
import { CATEGORIES } from '../data/categories';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#121418] text-white overflow-hidden border-t border-white/10">
      {/* Subtle architectural pixel grid in top-right */}
      <PixelGrid tone="dark" className="absolute top-0 right-12 opacity-80" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* Top Row: Brand, Bordered Navigation Boxes, Social Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <Logo variant="dark" />
            </Link>
            <p className="mt-4 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed max-w-xs">
              {COMPANY_INFO.description}
            </p>
            <div className="mt-5 text-xs text-[#6B7280] space-y-1">
              <p>{COMPANY_INFO.contact.email}</p>
              <p>{COMPANY_INFO.contact.phone}</p>
            </div>
          </div>

          {/* Bordered Box 1: Company */}
          <div className="lg:col-span-3 border border-white/10 bg-white/[0.02] p-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#D1D5DB] hover:text-[#F95715] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#D1D5DB] hover:text-[#F95715] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-[#D1D5DB] hover:text-[#F95715] transition-colors">
                  Product Catalog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#D1D5DB] hover:text-[#F95715] transition-colors">
                  Contact &amp; RFQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Bordered Box 2: Solutions */}
          <div className="lg:col-span-3 border border-white/10 bg-white/[0.02] p-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.slice(0, 4).map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/products?category=${category.id}`}
                    className="text-[#D1D5DB] hover:text-[#F95715] transition-colors"
                  >
                    {category.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="lg:col-span-2 flex lg:justify-end items-center gap-2.5">
            <a
              href="#linkedin-demo"
              onClick={(e) => e.preventDefault()}
              aria-label="LinkedIn (Demo)"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-[#F95715] hover:bg-[#F95715] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#portal-demo"
              onClick={(e) => e.preventDefault()}
              aria-label="Corporate Portal (Demo)"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-[#F95715] hover:bg-[#F95715] transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a
              href="#share-demo"
              onClick={(e) => e.preventDefault()}
              aria-label="Share (Demo)"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-[#F95715] hover:bg-[#F95715] transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Oversized Brand Wordmark + Copyright */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="text-xs text-[#6B7280] space-y-1">
            <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
            <p>Demo corporate frontend — fictional product &amp; contact details.</p>
          </div>

          <div className="relative inline-flex items-baseline select-none">
            <span
              className="font-bold uppercase tracking-[-0.04em] text-5xl sm:text-7xl lg:text-[96px] leading-[0.82] text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              NOVATECH
            </span>
            <Starburst className="w-7 h-7 sm:w-9 sm:h-9 -ml-2 mb-auto -mt-2" />
          </div>
        </div>
      </div>
    </footer>
  );
};
