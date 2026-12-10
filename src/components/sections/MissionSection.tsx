import React from 'react';
import { Heart, Sparkles, Shield, Compass, ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';
import churchPhoto from '../../assets/images/gallery/gallery-1.jpg';

export const MissionSection: React.FC = () => {
  const pillars = [
    {
      icon: <Sparkles className="w-5 h-5 text-church-gold" />,
      title: "Spiritually",
      description: "Reconciling hearts to God through repentance, salvation in Jesus, and the transformative power of the Holy Spirit."
    },
    {
      icon: <Heart className="w-5 h-5 text-church-gold" />,
      title: "Emotionally",
      description: "Providing a sanctuary of acceptance, comfort, and biblical counseling for those facing anxiety, grief, or hurt."
    },
    {
      icon: <Shield className="w-5 h-5 text-church-gold" />,
      title: "Physically",
      description: "Caring for the practical well-being of church families and neighboring communities through mutual benevolence."
    },
    {
      icon: <Compass className="w-5 h-5 text-church-gold" />,
      title: "Socially",
      description: "Fostering healthy, multigenerational Christian fellowship, strong family units, and purposeful outreach."
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-church-cream-soft border-b border-church-cream-warm overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with layered decorative frame */}
          <div className="lg:col-span-5 relative">
            <AnimatedSection>
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-elevated border-4 border-white">
                <img
                  src={churchPhoto}
                  alt="Mount Sinai Church of God Congregation"
                  className="w-full h-full object-cover aspect-[4/5]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs uppercase tracking-widest text-church-gold font-semibold">
                    The Sanctuary
                  </span>
                  <h4 className="text-lg font-serif font-semibold mt-1 text-white">
                    United in Prayer & Truth
                  </h4>
                </div>
              </div>

              {/* Decorative accent background box */}
              <div 
                className="absolute -bottom-6 -right-6 w-full h-full rounded-3xl bg-church-gold/20 -z-0 hidden sm:block pointer-events-none"
                aria-hidden="true" 
              />
            </AnimatedSection>
          </div>

          {/* Right Column: Mission Content */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatedSection delay={0.1} className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-semibold uppercase tracking-wider">
                <span>Welcome to Our Sanctuary</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight leading-tight">
                Ministering to the Total Person in Christ
              </h2>

              <p className="text-base sm:text-lg text-church-text-muted leading-relaxed">
                {siteConfig.missionStatement}
              </p>
            </AnimatedSection>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {pillars.map((pillar, idx) => (
                <AnimatedSection key={pillar.title} delay={0.15 + idx * 0.05}>
                  <div className="p-5 rounded-2xl bg-white border border-church-cream-warm shadow-soft hover:shadow-md transition-shadow space-y-2">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-church-gold-100 flex items-center justify-center shrink-0">
                        {pillar.icon}
                      </div>
                      <h3 className="font-serif font-bold text-base text-church-navy">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs text-church-text-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection delay={0.3} className="pt-4 flex flex-wrap gap-4 items-center">
              <Button to="/about" variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />}>
                Read Our Story & Beliefs
              </Button>
              <Button to="/contact" variant="outline" size="md">
                Contact & Plan a Visit
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </Container>
    </section>
  );
};
