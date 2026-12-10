import React from 'react';
import { Container } from '../common/Container';
import { Breadcrumbs } from '../common/Breadcrumbs';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs?: { label: string; to?: string }[];
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  badge,
  breadcrumbs,
  children,
}) => {
  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 bg-church-cream-soft border-b border-church-cream-warm overflow-hidden">
      {/* Decorative ambient subtle circle */}
      <div 
        className="absolute top-0 right-0 w-80 h-80 rounded-full bg-church-gold/10 blur-3xl pointer-events-none"
        aria-hidden="true" 
      />

      <Container>
        <div className="max-w-3xl space-y-4">
          {breadcrumbs && (
            <div className="mb-4">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          )}

          {badge && (
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-semibold uppercase tracking-wider">
              <span>{badge}</span>
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight leading-tight">
            {title}
          </h1>

          {subtitle && (
            <p className="text-base sm:text-lg text-church-text-muted leading-relaxed">
              {subtitle}
            </p>
          )}

          {children}
        </div>
      </Container>
    </section>
  );
};
