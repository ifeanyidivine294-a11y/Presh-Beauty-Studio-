import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home', end: true },
    { to: '/services', label: 'Services', end: false },
    { to: '/about', label: 'About', end: false },
    { to: '/portfolio', label: 'Portfolio', end: false },
    { to: '/contact', label: 'Contact', end: false },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-[#350016] border-b border-[#E8BD70]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-6">
        
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8BD70] whitespace-nowrap shrink-0"
        >
          <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#E8BD70] block leading-none">
            Presh
          </span>
          <span className="text-[9px] tracking-[0.26em] text-[#E8BD70]/90 uppercase font-medium block mt-0.5">
            BEAUTY STUDIO
          </span>
        </Link>

        {/* Desktop Text Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8BD70] ${
                  isActive
                    ? 'text-[#E8BD70] border-[#E8BD70]'
                    : 'text-[#FFFFFF] border-transparent hover:text-[#E8BD70]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions: Book Now (Desktop) + Text MENU Toggle (Mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/booking"
            onClick={closeMenu}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#E8BD70] text-[#350016] hover:bg-[#f0cb88] text-xs lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="md:hidden px-4 py-2 min-h-[44px] rounded-full border border-[#E8BD70]/60 text-[#E8BD70] text-xs font-semibold tracking-widest uppercase hover:bg-[#490B29] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8BD70]"
          >
            {mobileMenuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#490B29] border-t border-[#E8BD70]/25 px-4 py-5 space-y-2"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-4 py-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors flex items-center ${
                    isActive
                      ? 'bg-[#350016] text-[#E8BD70] border border-[#E8BD70]/40'
                      : 'text-[#FFFFFF] hover:bg-[#350016]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E8BD70]/20">
            <Link
              to="/booking"
              onClick={closeMenu}
              className="w-full py-3 min-h-[44px] rounded-full bg-[#E8BD70] text-[#350016] font-semibold text-sm flex items-center justify-center transition-colors hover:bg-[#f0cb88]"
            >
              Book Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
