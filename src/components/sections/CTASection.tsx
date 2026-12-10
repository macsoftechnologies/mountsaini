import React from 'react';
import { Heart, MessageSquare } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-church-navy text-white relative overflow-hidden">
      {/* Decorative golden ambient backdrops */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full bg-church-gold/10 blur-3xl pointer-events-none"
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-church-slate-muted/20 blur-3xl pointer-events-none"
        aria-hidden="true" 
      />

      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <AnimatedSection>
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-church-gold/30 text-church-gold text-xs font-semibold uppercase tracking-widest">
              <span>Partner In God’s Mission</span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
              Join Us in Sharing the Good News to Every People Group
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-base sm:text-lg text-church-navy-100 max-w-2xl mx-auto leading-relaxed">
              Your prayers, fellowship, and generous giving enable Mount Sinai Church of God to continue ministering to the total person — healing hearts, supporting families, and advancing God’s Kingdom.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3} className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              to="/donate"
              variant="gold"
              size="lg"
              className="w-full sm:w-auto shadow-gold"
              icon={<Heart className="w-4 h-4 fill-church-navy/20" />}
            >
              Support Our Ministry
            </Button>
            <Button
              to="/contact#prayer-request"
              variant="white"
              size="lg"
              className="w-full sm:w-auto"
              icon={<MessageSquare className="w-4 h-4" />}
            >
              Submit a Prayer Request
            </Button>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
};
