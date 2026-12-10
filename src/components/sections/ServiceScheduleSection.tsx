import React from 'react';
import { servicesData } from '../../data/services';
import { ServiceCard } from '../cards/ServiceCard';
import { Container } from '../common/Container';
import { AnimatedSection } from '../common/AnimatedSection';

export const ServiceScheduleSection: React.FC = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-church-cream">
      <Container>
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-semibold uppercase tracking-wider">
            <span>Our Gatherings & Ministries</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight">
            Spreading Love, Spirit Faith And Unity
          </h2>

          <p className="text-base sm:text-lg text-church-text-muted leading-relaxed">
            We are dedicated to building a vibrant faith family through unceasing prayer, passionate worship, and loving fellowship in Christ.
          </p>
        </AnimatedSection>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {servicesData.map((service, idx) => (
            <AnimatedSection key={service.id} delay={idx * 0.1}>
              <ServiceCard service={service} />
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
};
