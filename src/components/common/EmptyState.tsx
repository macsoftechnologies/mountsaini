import React from 'react';
import { CalendarX, Search } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  actionHref?: string;
  actionTo?: string;
  onAction?: () => void;
  icon?: 'calendar' | 'search';
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No items found',
  description = 'There are no items currently available in this category.',
  actionText,
  actionHref,
  actionTo,
  onAction,
  icon = 'search',
  className = ''
}) => {
  return (
    <div className={`flex flex-col items-center justify-center p-10 bg-white rounded-2xl border border-church-cream-warm shadow-soft text-center max-w-lg mx-auto ${className}`}>
      <div className="w-14 h-14 rounded-full bg-church-cream-warm flex items-center justify-center mb-4 text-church-navy">
        {icon === 'calendar' ? <CalendarX className="w-7 h-7 text-church-gold" /> : <Search className="w-7 h-7 text-church-gold" />}
      </div>
      <h3 className="text-xl font-serif font-semibold text-church-navy mb-2">{title}</h3>
      <p className="text-sm text-church-text-muted mb-6 leading-relaxed">{description}</p>
      {actionText && (
        <Button
          variant="outline"
          size="sm"
          href={actionHref}
          to={actionTo}
          onClick={onAction}
        >
          {actionText}
        </Button>
      )}
    </div>
  );
};
