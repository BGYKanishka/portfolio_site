import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';

export default function Header({ isDark, toggleTheme }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasToggled, setHasToggled] = useState(false);

  const handleToggle = () => {
    setHasToggled(true);
    toggleTheme();
  };

  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Certificates', path: '/certificates' },
    { name: 'Connect', path: '/contact' },
  ];

  return (
    <>
      {typeof document !== 'undefined' && hasToggled && createPortal(
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[100] flex items-center justify-center">
          {isDark ? (
            <Moon
              key="moon"
              size={64}
              strokeWidth={1.5}
              className="absolute text-zinc-200 drop-shadow-[0_0_15px_rgba(228,228,231,0.8)] bg-celestial-arc"
            />
          ) : (
            <Sun
              key="sun"
              size={64}
              strokeWidth={1.5}
              fill="currentColor"
              className="absolute text-yellow-400 drop-shadow-[0_0_25px_rgba(249,115,22,1)] bg-celestial-arc"
            />
          )}
        </div>,
        document.body
      )}

      <header className="fixed top-0 left-0 right-0 w-full z-50 backdrop-blur-md bg-white/90 dark:bg-zinc-950/90 border-b border-zinc-200 dark:border-zinc-800 [transform:translate3d(0,0,0)] will-change-transform">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">

          <Link to="/" className="text-xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 hover:opacity-80 transition-opacity">
            YEHAN K.
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white'}`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <button
              onClick={handleToggle}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 transition-colors"
            >
              {isDark ? <Sun size={18} className="text-zinc-400 hover:text-white" /> : <Moon size={18} className="text-zinc-600 hover:text-black" />}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-4 md:hidden">
            <button
              onClick={handleToggle}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 transition-colors"
            >
              {isDark ? <Sun size={18} className="text-zinc-400" /> : <Moon size={18} className="text-zinc-600" />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="text-zinc-900 dark:text-zinc-50"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
            <nav className="flex flex-col px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
