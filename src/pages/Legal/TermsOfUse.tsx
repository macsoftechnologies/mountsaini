import React from 'react';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';

export const TermsOfUsePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms of Use"
        description="Terms of Use for Mount Sinai Church of God website."
        canonical="https://mountsinaicog.org/terms-of-use"
      />

      <PageHero
        title="Terms of Use"
        subtitle="Guidelines and terms governing the use of the Mount Sinai Church of God digital platforms."
        badge="Legal & Policies"
        breadcrumbs={[{ label: 'Terms of Use' }]}
      />

      <section className="py-16 bg-church-cream">
        <Container size="sm">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-church-cream-warm shadow-soft space-y-6 text-church-navy-900 text-sm sm:text-base leading-relaxed">
            <h2 className="text-xl font-serif font-bold text-church-navy">1. Acceptance of Terms</h2>
            <p className="text-church-text-muted">
              By accessing and using the Mount Sinai Church of God website, you agree to comply with and be bound by these Terms of Use and our Privacy Policy. If you do not agree to these terms, please do not use this website.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">2. Purpose of Website</h2>
            <p className="text-church-text-muted">
              This website is provided to share information regarding the faith, worship services, prayer gatherings, ministries, and community initiatives of Mount Sinai Church of God. All content is intended for religious, spiritual, and educational purposes.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">3. Intellectual Property</h2>
            <p className="text-church-text-muted">
              All text, photography, audio, logos, sermon transcripts, and multimedia materials on this site are the property of Mount Sinai Church of God unless otherwise noted and are protected by applicable copyright laws.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">4. Prayer Requests & Communications</h2>
            <p className="text-church-text-muted">
              Personal prayer requests and contact form submissions are held in pastoral confidence. We endeavor to handle all submissions with Christian care, discretion, and integrity.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">5. Contact Information</h2>
            <p className="text-church-text-muted">
              For questions regarding these terms, please reach out through our official contact page or email us at info@mountsinaicog.org.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
};
