import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield, Moon, Sun, ArrowUpRight, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenCommand?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Software', path: '/software' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#090C12]/85 backdrop-blur-xl border-b border-slate-900/[0.07] dark:border-white/[0.07] shadow-sm'
          : 'bg-white/55 dark:bg-[#090C12]/55 backdrop-blur-md border-b border-slate-900/[0.04] dark:border-white/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 via-fuchsia-600 to-amber-500 flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
              <span className="text-white font-display font-extrabold text-base tracking-tight">
                S.
              </span>
            </div>
            <span className="font-display font-bold tracking-tight text-[17px] text-slate-900 dark:text-white whitespace-nowrap">
              Shams Khan<span className="text-[#0F6254] dark:text-emerald-400">.</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3.5 py-2 rounded-lg text-[14px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#0F6254] dark:text-emerald-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#0F6254] dark:bg-emerald-400" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                title="Quick Jump (Ctrl+K)"
                className="hidden lg:inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-xs transition-colors"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="font-mono text-[11px]">Ctrl K</span>
              </button>
            )}

            <Link
              to={isAuthenticated ? '/admin' : '/admin/login'}
              title="Admin Portal"
              className="p-2.5 rounded-xl text-slate-400 hover:text-[#0F6254] dark:hover:text-emerald-400 hover:bg-slate-900/5 dark:hover:bg-white/5 transition-colors"
            >
              <Shield className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title={theme === 'light' ? 'Switch to Dark Studio' : 'Switch to Editorial Light'}
              className="w-10 h-10 rounded-xl border border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-slate-900/20 dark:hover:border-white/20 flex items-center justify-center transition-all shadow-xs"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[13.5px] font-semibold text-white bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-all shadow-sm hover:shadow-md whitespace-nowrap"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Quick jump search"
                className="p-2 rounded-xl border border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-600 dark:text-slate-300"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-xl border border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>
            <Link
              to={isAuthenticated ? '/admin' : '/admin/login'}
              title="Admin"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-[#0F6254] dark:hover:text-emerald-400"
            >
              <Shield className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-900/10 dark:border-white/10 bg-white/95 dark:bg-[#090C12]/95 backdrop-blur-xl px-4 pt-2 pb-6 space-y-1.5">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                isActive(link.path)
                  ? 'text-[#0F6254] dark:text-emerald-400 bg-teal-50 dark:bg-emerald-500/10 font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-3">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-[#0F6254] dark:bg-emerald-500 dark:text-slate-950"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
