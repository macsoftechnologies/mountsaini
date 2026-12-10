import React from 'react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';
import { aboutContent } from '../../data/about';
import pastorMathewSujaImg from '../../assets/images/Pastor/Rev_DR_MathewThomas&Suja_Mathew.jpeg';
import pastorJohnsonImg from '../../assets/images/Pastor/Johnson_Zechariah.jpeg';
import pastorWilfredImg from '../../assets/images/Pastor/PastorWilfredDarvin.jpeg';
import { ArrowRight, Mail } from 'lucide-react';

const homePastors = [
  {
    name: 'Rev. Dr. Mathew Thomas & Suja Mathew',
    image: pastorMathewSujaImg,
  },
  {
    name: 'Rev.Johnson Zechariah',
    image: pastorJohnsonImg,
  },
  {
    name: 'Pastor Wilfred Darvin',
    image: pastorWilfredImg,
  },
];

export const HomePastorsSection: React.FC = () => {
  return (
    <section id="pastors" className="py-20 lg:py-28 bg-white border-b border-church-cream-warm">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-bold uppercase tracking-wider">
            <span>2 — Pastoral Leadership</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight">
            Our Pastors & Spiritual Leaders
          </h2>

          <p className="text-base text-church-text-muted leading-relaxed">
            Meet the faithful pastors and spiritual leaders called to minister to the total person and teach the uncompromising Word of God at Mount Sinai Church of God.
          </p>
        </div>

        {/* 3 Pastors Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {aboutContent.leadership.map((pastor, idx) => {
            const displayPastor = homePastors[idx] ?? pastor;
            return (
              <AnimatedSection key={displayPastor.name} delay={idx * 0.1}>
                <div className="bg-church-cream rounded-3xl overflow-hidden border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all group flex flex-col justify-between h-full">
                  <div>
                    {/* Portrait Photo */}
                    <div className="relative aspect-square bg-church-navy-900 overflow-hidden">
                      <img
                        src={displayPastor.image}
                        alt={`${displayPastor.name} — ${pastor.title}`}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/80 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-church-gold text-church-navy text-[11px] font-bold uppercase tracking-wider shadow-sm">
                        {idx === 0 ? 'Senior Pastor' : idx === 1 ? 'Associate Pastor' : 'Ministry Director'}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="p-6 space-y-3">
                      <div>
                        <h3 className="text-xl font-serif font-bold text-church-navy leading-snug">
                          {displayPastor.name}
                        </h3>
                        <p className="text-xs font-semibold text-church-gold-700 mt-1">
                          {pastor.title}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-church-text-muted leading-relaxed">
                        {pastor.bio}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Button
                      to="/contact"
                      variant="outline"
                      size="sm"
                      className="w-full justify-center text-xs font-semibold"
                      icon={<Mail className="w-3.5 h-3.5" />}
                    >
                      Contact Pastor's Office
                    </Button>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button to="/about#leadership" variant="ghost" size="md" icon={<ArrowRight className="w-4 h-4" />}>
            Learn More About Our Church Leadership
          </Button>
        </div>
      </Container>
    </section>
  );
};
