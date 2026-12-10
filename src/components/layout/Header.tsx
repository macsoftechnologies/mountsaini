import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Heart, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { primaryNavigation } from '../../data/navigation';
import { Button } from '../common/Button';
import { MobileMenu } from './MobileMenu';
import churchLogo from '../../assets/images/church-logo.jpg';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  const isHome = location.pathname === '/';
  // On internal pages, or when scrolled on home, use the light/solid glass header
  const isLight = isScrolled || !isHome;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setActiveDropdown(null);
  }, [location.pathname, location.hash]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-nav-dropdown]')) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleMouseEnter = (title: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(title);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  const toggleDropdown = (title: string) => {
    setActiveDropdown((prev) => (prev === title ? null : title));
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isLight
            ? 'glass-header py-3.5 shadow-soft border-b border-church-cream-warm'
            : 'bg-gradient-to-b from-church-navy-950/85 via-church-navy-950/50 to-transparent py-5 backdrop-blur-[2px]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo & Church Name */}
            <Link
              to="/"
              className="flex items-center space-x-3 group focus:outline-none"
              aria-label="Mount Sinai Church of God Home"
            >
              <div
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center overflow-hidden shadow-soft group-hover:scale-105 transition-all p-1 bg-white border flex-shrink-0 ${
                  isLight ? 'border-church-gold/30' : 'border-white/40'
                }`}
              >
                <img
                  src={churchLogo}
                  alt="Mount Sinai Church of God Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-serif font-bold text-lg sm:text-xl tracking-tight leading-none transition-colors ${
                    isLight
                      ? 'text-church-navy group-hover:text-church-navy-700'
                      : 'text-white drop-shadow-sm group-hover:text-church-gold'
                  }`}
                >
                  Mount Sinai
                </span>
                <span
                  className={`text-[11px] sm:text-xs font-semibold tracking-wider uppercase mt-1 transition-colors ${
                    isLight ? 'text-church-slate' : 'text-church-gold drop-shadow-sm'
                  }`}
                >
                  Church of God
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links with Dropdowns */}
            <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
              {primaryNavigation.map((item, idx) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isOpen = activeDropdown === item.title;

                if (!hasChildren) {
                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      className={({ isActive }) =>
                        `px-3.5 py-2 rounded-full text-sm font-medium transition-all relative ${
                          isLight
                            ? isActive
                              ? 'text-church-navy font-semibold bg-church-navy/5'
                              : 'text-church-navy-900/80 hover:text-church-navy hover:bg-church-navy/5'
                            : isActive
                            ? 'text-white font-semibold bg-white/20 backdrop-blur-md shadow-sm'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.title}</span>
                          {isActive && (
                            <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-church-gold" />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                }

                return (
                  <div
                    key={item.title}
                    data-nav-dropdown
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.title)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="flex items-center">
                      <NavLink
                        to={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className={({ isActive }) =>
                          `pl-3.5 pr-1 py-2 rounded-l-full text-sm font-medium transition-all relative flex items-center space-x-1 ${
                            isLight
                              ? isActive || isOpen
                                ? 'text-church-navy font-semibold bg-church-navy/5'
                                : 'text-church-navy-900/80 hover:text-church-navy hover:bg-church-navy/5'
                              : isActive || isOpen
                              ? 'text-white font-semibold bg-white/20 backdrop-blur-md shadow-sm'
                              : 'text-white/90 hover:text-white hover:bg-white/10'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span>{item.title}</span>
                            {isActive && (
                              <span className="absolute bottom-1 left-3.5 right-2 h-0.5 rounded-full bg-church-gold" />
                            )}
                          </>
                        )}
                      </NavLink>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleDropdown(item.title);
                        }}
                        aria-expanded={isOpen}
                        aria-label={`Toggle ${item.title} submenu`}
                        className={`pr-2.5 pl-0.5 py-2.5 rounded-r-full transition-all focus:outline-none ${
                          isLight
                            ? isOpen
                              ? 'bg-church-navy/5 text-church-gold'
                              : 'text-church-navy-700 hover:text-church-gold hover:bg-church-navy/5'
                            : isOpen
                            ? 'bg-white/20 text-church-gold'
                            : 'text-white/80 hover:text-church-gold hover:bg-white/10'
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-church-gold' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {/* Animated Dropdown Menu with 100% Solid Background & High Contrast */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.15, ease: 'easeOut' }}
                          className={`absolute top-full pt-2.5 z-50 min-w-[320px] max-w-sm ${
                            idx >= 4 ? 'right-0' : 'left-0'
                          }`}
                        >
                          <div 
                            style={{ backgroundColor: '#ffffff', color: '#0A192F' }}
                            className="bg-white rounded-2xl p-2.5 shadow-2xl border-2 border-church-gold/40 ring-1 ring-black/10 overflow-hidden"
                          >
                            <div 
                              style={{ backgroundColor: '#FDFBF7' }}
                              className="px-3.5 py-2 border-b border-church-cream-warm mb-1.5 flex items-center justify-between rounded-xl"
                            >
                              <span className="text-[11px] font-bold uppercase tracking-wider text-church-gold-700">
                                {item.title}
                              </span>
                              <Link
                                to={item.href}
                                onClick={() => setActiveDropdown(null)}
                                className="text-[11px] font-bold text-church-navy hover:text-church-gold transition-colors"
                              >
                                View Page →
                              </Link>
                            </div>

                            <div className="space-y-1">
                              {item.children?.map((child) => (
                                <Link
                                  key={child.title}
                                  to={child.href}
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex flex-col px-3.5 py-2 rounded-xl hover:bg-church-cream-warm/80 transition-all group"
                                >
                                  <span className="text-xs font-serif font-bold text-church-navy group-hover:text-church-gold-700 transition-colors">
                                    {child.title}
                                  </span>
                                  {child.description && (
                                    <span className="text-[11px] text-church-slate-600 mt-0.5 line-clamp-1 leading-snug font-sans font-normal">
                                      {child.description}
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Desktop CTA & Mobile Toggle */}
            <div className="flex items-center space-x-3">
              <Button
                to="/donate"
                variant="gold"
                size="sm"
                className="hidden sm:inline-flex shadow-sm hover:shadow-gold font-semibold"
                icon={<Heart className="w-3.5 h-3.5 fill-church-navy/20" />}
              >
                Donate Now
              </Button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className={`p-2.5 rounded-xl transition-colors lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-church-gold ${
                  isLight
                    ? 'text-church-navy hover:bg-church-cream-warm'
                    : 'text-white hover:bg-white/15 bg-white/10 backdrop-blur-sm'
                }`}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
};
