import React from 'react';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';

export const TermsAndConditionsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Terms & Conditions for Mount Sinai Church of God."
        canonical="https://mountsinaicog.org/terms-and-conditions"
      />

      <PageHero
        title="Terms & Conditions"
        subtitle="Operational standards and community guidelines for church interactions."
        badge="Legal & Policies"
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="py-16 bg-church-cream">
        <Container size="sm">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-church-cream-warm shadow-soft space-y-6 text-church-navy-900 text-sm sm:text-base leading-relaxed">
            <h2 className="text-xl font-serif font-bold text-church-navy">1. Ministry Community Standards</h2>
            <p className="text-church-text-muted">
              Users interacting with Mount Sinai Church of God through online forums, prayer submission tools, or social media channels are expected to maintain respectful, civil, and Christ-like communication.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">2. Contributions & Stewardship</h2>
            <p className="text-church-text-muted">
              All financial donations and tithes are managed under the oversight of the church pastoral leadership and administrative council in accordance with religious nonprofit guidelines.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">3. External Links & References</h2>
            <p className="text-church-text-muted">
              Our website may link to third-party tools such as mapping providers or payment gateways. We are not responsible for the privacy practices or operational policies of external sites.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
};
