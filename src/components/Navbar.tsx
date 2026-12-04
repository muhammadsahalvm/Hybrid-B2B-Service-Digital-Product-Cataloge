import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header
      className={`${
        isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-40 w-full transition-all duration-300 ${
        isScrolled || !isHome
          ? 'bg-[#14171C]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            aria-label="Nova Technologies and Trading Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95715] rounded"
          >
            <Logo variant="dark" />
          </Link>

          {/* Desktop Navigation — Floating White Pill/Chamfer Bar matching reference */}
          <nav className="hidden lg:flex items-center" aria-label="Primary Navigation">
            <div className="flex items-center bg-white p-1.5 pl-5 gap-6 shadow-md chamfer-br-sm">
              <ul className="flex items-center gap-6">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `relative py-1 text-xs font-semibold tracking-wide transition-colors duration-150 ${
                          isActive
                            ? 'text-[#F95715]'
                            : 'text-[#181B20] hover:text-[#F95715]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-4 py-2 bg-[#181B20] text-white text-xs font-semibold tracking-wide hover:bg-[#F95715] transition-colors duration-200 chamfer-br-sm"
              >
                Get in Touch
              </Link>
            </div>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 bg-white text-[#181B20] hover:text-[#F95715] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95715] chamfer-br-sm"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#14171C] shadow-xl">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-3.5 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-white/10 text-[#F95715]'
                      : 'text-white/85 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-3 border-t border-white/10">
              <Link
                to="/contact"
                className="block w-full text-center px-5 py-3 bg-[#F95715] text-white text-sm font-semibold hover:bg-[#E0480B] transition-colors chamfer-br-sm"
              >
                Get in Touch
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
