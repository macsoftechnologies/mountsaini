import React from 'react';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy of Mount Sinai Church of God."
        canonical="https://mountsinaicog.org/privacy-policy"
      />

      <PageHero
        title="Privacy Policy"
        subtitle="Our commitment to safeguarding your personal information and privacy."
        badge="Legal & Policies"
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-16 bg-church-cream">
        <Container size="sm">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-church-cream-warm shadow-soft space-y-6 text-church-navy-900 text-sm sm:text-base leading-relaxed">
            <h2 className="text-xl font-serif font-bold text-church-navy">1. Information We Collect</h2>
            <p className="text-church-text-muted">
              We collect information that you voluntarily provide when submitting prayer requests, reaching out through our contact forms, signing up for church updates, or submitting online tithes and offerings.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">2. How We Use Your Information</h2>
            <p className="text-church-text-muted">
              Personal data collected is used solely to respond to your inquiries, lift your prayer requests before God, issue donation tax acknowledgments, and share relevant church announcements. We do not sell, rent, or trade your personal information to third parties.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">3. Security & Stewardship</h2>
            <p className="text-church-text-muted">
              We employ standard industry safeguards to maintain the confidentiality and security of your personal data both online and offline.
            </p>

            <h2 className="text-xl font-serif font-bold text-church-navy">4. Updates to This Policy</h2>
            <p className="text-church-text-muted">
              This policy may be updated periodically to reflect evolving legal or ministry standards. Changes will be posted directly to this page with the latest revision date.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
};
