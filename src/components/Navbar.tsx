import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products & Services', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            aria-label="Nova Technologies and Trading Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] rounded"
          >
            <Logo variant="light" />
          </Link>

          {/* Desktop Navigation — Clean white editorial bar matching reference */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-2 text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? 'text-[#0B1F3A] font-semibold'
                          : 'text-[#111111] hover:text-[#0B1F3A]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#081529] transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-full border border-[#E5E7EB] bg-[#F7F8FA] text-[#111111] hover:border-[#0B1F3A]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB] bg-white shadow-lg">
          <nav className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4 space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-[#F7F8FA] text-[#0B1F3A] font-semibold'
                      : 'text-[#111111] hover:bg-[#F7F8FA]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E5E7EB]">
              <Link
                to="/contact"
                className="block w-full text-center px-5 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#081529]"
              >
                Enquire Now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
