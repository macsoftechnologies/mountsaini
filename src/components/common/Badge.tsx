import React from 'react';
import { cn } from '../../utils/helpers';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'navy' | 'slate' | 'neutral';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'gold',
  className = ''
}) => {
  const variants = {
    gold: 'bg-church-gold-100 text-church-navy border border-church-gold-300',
    navy: 'bg-church-navy text-white',
    slate: 'bg-church-slate-muted/15 text-church-slate border border-church-slate-muted/30',
    neutral: 'bg-church-cream-warm text-church-text-muted border border-church-cream-warm'
  };

  return (
    <span className={cn('inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase', variants[variant], className)}>
      {children}
    </span>
  );
};
