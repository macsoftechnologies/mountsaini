import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center text-xs sm:text-sm text-church-text-muted ${className}`}>
      <ol className="flex items-center space-x-2 flex-wrap">
        <li>
          <Link to="/" className="inline-flex items-center text-church-text-muted hover:text-church-gold transition-colors">
            <Home className="w-3.5 h-3.5 mr-1" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 text-church-navy-300 shrink-0" />
            {item.to ? (
              <Link to={item.to} className="text-church-text-muted hover:text-church-gold transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-church-navy" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
