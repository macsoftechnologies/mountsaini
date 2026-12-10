import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, MapPin, Phone, Mail, ChevronDown } from 'lucide-react';
import { primaryNavigation } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import { Button } from '../common/Button';
import churchLogo from '../../assets/images/church-logo.jpg';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  // ESC key listener & body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-church-navy-950/70 backdrop-blur-sm lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-church-cream shadow-2xl flex flex-col justify-between overflow-y-auto lg:hidden border-l border-church-cream-warm"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            {/* Header / Close */}
            <div className="flex items-center justify-between p-6 border-b border-church-cream-warm">
              <Link to="/" onClick={onClose} className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-soft border border-church-gold/25 p-1 flex-shrink-0 overflow-hidden">
                  <img
                    src={churchLogo}
                    alt="Mount Sinai Church of God Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-base text-church-navy leading-tight">
                    Mount Sinai
                  </span>
                  <span className="text-[11px] font-medium tracking-widest text-church-slate uppercase">
                    Church of God
                  </span>
                </div>
              </Link>

              <button
                onClick={onClose}
                className="p-2 rounded-xl text-church-navy hover:bg-church-cream-warm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-church-gold"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Links with Accordion Dropdowns */}
            <div className="px-6 py-6 space-y-2">
              {primaryNavigation.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isExpanded = Boolean(expandedItems[item.title]);

                if (!hasChildren) {
                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-4 py-3 rounded-xl font-medium text-base transition-all ${
                          isActive
                            ? 'bg-church-navy text-white shadow-sm'
                            : 'text-church-navy hover:bg-church-cream-warm text-opacity-90'
                        }`
                      }
                    >
                      <span>{item.title}</span>
                      <span className="text-xs opacity-50">→</span>
                    </NavLink>
                  );
                }

                return (
                  <div key={item.title} className="rounded-2xl border border-church-cream-warm bg-white shadow-soft overflow-hidden">
                    <div className="flex items-center justify-between px-3.5 py-2.5">
                      <NavLink
                        to={item.href}
                        onClick={onClose}
                        className="font-medium text-base text-church-navy hover:text-church-gold transition-colors flex-grow py-1"
                      >
                        {item.title}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => toggleExpand(item.title)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.title} submenu`}
                        className="p-2 rounded-xl hover:bg-church-cream-warm text-church-navy transition-colors"
                      >
                        <ChevronDown
                          className={`w-4 h-4 text-church-gold transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {/* Accordion Content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="px-3 pb-3 pt-1 space-y-1 bg-church-cream-soft border-t border-church-cream-warm"
                        >
                          {item.children?.map((child) => (
                            <Link
                              key={child.title}
                              to={child.href}
                              onClick={onClose}
                              className="flex flex-col p-2.5 rounded-xl hover:bg-white transition-colors group"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-serif font-bold text-church-navy group-hover:text-church-gold transition-colors">
                                  {child.title}
                                </span>
                                <span className="text-[10px] text-church-gold opacity-60 group-hover:opacity-100">
                                  →
                                </span>
                              </div>
                              {child.description && (
                                <span className="text-[11px] text-church-text-muted mt-0.5 leading-snug">
                                  {child.description}
                                </span>
                              )}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-4">
                <Button
                  to="/donate"
                  variant="gold"
                  size="md"
                  className="w-full justify-center shadow-gold font-semibold"
                  icon={<Heart className="w-4 h-4 fill-church-navy/20" />}
                  onClick={onClose}
                >
                  Donate Now
                </Button>
              </div>
            </div>

            {/* Church Snapshot Footer in Mobile Menu */}
            <div className="p-6 bg-church-cream-soft border-t border-church-cream-warm space-y-3">
              <p className="text-xs font-semibold text-church-navy uppercase tracking-wider">
                Visit & Fellowship
              </p>
              <div className="space-y-2 text-xs text-church-text-muted">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-church-gold shrink-0 mt-0.5" />
                  <span>Sunday Worship: 9:50 AM – 12:00 PM</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-church-gold shrink-0" />
                  <span>{siteConfig.contact.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-church-gold shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
