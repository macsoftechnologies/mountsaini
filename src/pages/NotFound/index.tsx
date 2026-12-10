import React from 'react';
import { SEO } from '../../components/common/SEO';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { Home, Church } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Page Not Found (404)"
        description="The page you requested could not be found on Mount Sinai Church of God."
      />

      <div className="min-h-[75vh] flex items-center justify-center py-24 bg-church-cream">
        <Container size="sm">
          <div className="bg-white rounded-3xl p-10 sm:p-14 border border-church-cream-warm shadow-elevated text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-church-gold-100 flex items-center justify-center text-church-navy mx-auto">
              <Church className="w-8 h-8 text-church-gold-700" />
            </div>

            <span className="text-xs font-semibold text-church-gold uppercase tracking-widest block">
              Error 404
            </span>

            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-church-navy tracking-tight">
              Page Not Found
            </h1>

            <p className="text-sm sm:text-base text-church-text-muted max-w-md mx-auto leading-relaxed">
              We apologize, but the page you are looking for does not exist, has been relocated, or was entered incorrectly.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button to="/" variant="gold" size="md" icon={<Home className="w-4 h-4" />}>
                Return to Homepage
              </Button>
              <Button to="/contact" variant="outline" size="md">
                Contact Church Office
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};
