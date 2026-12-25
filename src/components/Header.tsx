import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Parks', to: '/parks' },
  { label: 'Safaris', to: '/safaris' },
  { label: 'When to go', to: '/when-to-go' },
  { label: 'How we drive', to: '/how-we-drive' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isHome
          ? 'bg-obsidian/80 backdrop-blur-md border-b border-white/10'
          : 'bg-obsidian/95 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-display font-extrabold text-2xl tracking-[-0.04em] text-white hover:text-amber-diviya transition-colors"
        >
          Diviya
        </Link>

        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/80 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-diviya" />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <Link
            to="/safaris/yala-first-light"
            className="ml-2 px-4 py-2 rounded-md bg-amber-diviya hover:bg-amber-deep text-obsidian font-semibold text-sm transition-colors"
          >
            Book a jeep
          </Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 text-white hover:text-amber-diviya"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-obsidian border-t border-white/10 px-6 py-5 space-y-4">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block text-base font-medium ${
                  isActive ? 'text-amber-diviya' : 'text-white/85'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/safaris/yala-first-light"
            onClick={() => setOpen(false)}
            className="block text-center mt-3 px-4 py-3 rounded-md bg-amber-diviya text-obsidian font-semibold text-sm"
          >
            Book a jeep
          </Link>
        </div>
      )}
    </header>
  );
};
