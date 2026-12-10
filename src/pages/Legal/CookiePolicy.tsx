import React from 'react';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';

export const CookiePolicyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Cookie Policy"
        description="Cookie Policy of Mount Sinai Church of God website."
        canonical="https://mountsinaicog.org/cookie-policy"
      />

      <PageHero
        title="Cookie Policy"
        subtitle="Information on how cookies and browser storage are utilized on this site."
        badge="Legal & Policies"
        breadcrumbs={[{ label: 'Cookie Policy' }]}
      />

      <section className="py-16 bg-church-cream">
        <Container size="sm">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-church-cream-warm shadow-soft space-y-6 text-church-navy-900 text-sm sm:text-base leading-relaxed">
            <h2 className="text-xl font-serif font-bold text-church-navy">1. What Are Cookies</h2>
            <p className="text-church-text-muted">
              Cookies are small text files stored on your device when you load websites. They facilitate basic site navigation, remembering preferences, and optimizing loading performance.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">2. How We Use Cookies</h2>
            <p className="text-church-text-muted">
              Mount Sinai Church of God utilizes minimal, strictly necessary cookies to ensure fast performance, responsive navigation drawer behavior, and secure donation processing.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">3. Managing Cookie Preferences</h2>
            <p className="text-church-text-muted">
              You can adjust your browser settings to decline cookies if you prefer. Note that doing so may slightly impact site functionality such as remembering your viewing preferences.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
};
