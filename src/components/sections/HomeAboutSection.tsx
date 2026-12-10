import React from 'react';
import { Sparkles, Heart, Shield, Compass, ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';
import churchPhoto from '../../assets/images/gallery/gallery-1.jpg';

export const HomeAboutSection: React.FC = () => {
  const dimensions = [
    {
      title: "Spiritually",
      desc: "Deep biblical teaching, salvation in Jesus Christ & Holy Spirit empowerment.",
      icon: <Sparkles className="w-4 h-4 text-church-gold" />
    },
    {
      title: "Emotionally",
      desc: "A sanctuary of comfort, prayerful listening & compassionate Christian counseling.",
      icon: <Heart className="w-4 h-4 text-church-gold" />
    },
    {
      title: "Physically",
      desc: "Benevolence, mutual practical care & emergency relief for church and community.",
      icon: <Shield className="w-4 h-4 text-church-gold" />
    },
    {
      title: "Socially",
      desc: "Multigenerational fellowship, family restoration & intentional outreach.",
      icon: <Compass className="w-4 h-4 text-church-gold" />
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-church-cream-soft border-b border-church-cream-warm overflow-hidden">
      <Container>
        <div className="space-y-12 lg:space-y-16">
          {/* First Row: Full Sanctuary Image */}
          <div className="relative">
            <AnimatedSection>
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-elevated border-4 border-white">
                <img
                  src={churchPhoto}
                  alt="Mount Sinai Church of God Sanctuary Fellowship"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-church-gold bg-church-navy/70 px-2.5 py-1 rounded-full backdrop-blur-sm border border-church-gold/30 inline-block">
                    Sanctuary & Community
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">
                    United in Prayer & Truth
                  </h4>
                </div>
              </div>

              {/* Decorative gold backdrop box */}
              <div 
                className="absolute -bottom-5 -right-5 w-full h-full rounded-3xl bg-church-gold/20 -z-0 hidden sm:block pointer-events-none"
                aria-hidden="true" 
              />
            </AnimatedSection>
          </div>

          {/* Second Row: Client's Exact About Text */}
          <div className="space-y-6">
            <AnimatedSection className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-bold uppercase tracking-wider">
                <span>1 — About Mount Sinai Church of God</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight leading-tight">
                A Vibrant Sanctuary of Hope, Truth & Compassion
              </h2>

              {/* Exact Client Statement */}
              <div className="p-6 rounded-2xl bg-white border border-church-cream-warm shadow-soft space-y-3">
                <p className="text-base sm:text-lg text-church-navy leading-relaxed font-sans">
                  Mount Sinai Church of God is a church that believes and preaches the unadulterated and uncompromising Word of God, and it is a place where the hurting, depressed, frustrated, and confused can find love, acceptance, hope, forgiveness, guidance, and encouragement.
                </p>
                <p className="text-base sm:text-lg text-church-navy leading-relaxed font-sans pt-1 border-t border-church-cream-warm">
                  We are focused on ministering to the total person: <strong>Spiritually, emotionally, physically, and socially</strong>. This is a vibrant church that is totally committed to the commission of sharing the good news of Jesus with every people group.
                </p>
              </div>
            </AnimatedSection>

            {/* Total Person 4 Dimensions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {dimensions.map((dim) => (
                <div key={dim.title} className="p-4 rounded-xl bg-white/80 border border-church-cream-warm flex items-start space-x-3 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-church-gold-100 flex items-center justify-center shrink-0 mt-0.5">
                    {dim.icon}
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-sm text-church-navy">{dim.title}</h5>
                    <p className="text-xs text-church-text-muted mt-0.5 leading-snug">{dim.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <AnimatedSection delay={0.2} className="pt-2 flex flex-wrap gap-4 items-center">
              <Button to="/about" variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />}>
                Read Our Story & Pillars
              </Button>
              <Button to="/about#faith" variant="outline" size="md">
                Statement of Faith
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </Container>
    </section>
  );
};
