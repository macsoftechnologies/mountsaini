import React from 'react';
import { HeartHandshake, Sparkles, Users, BookOpen, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';

export const HomeMinistriesSection: React.FC = () => {
  const ministries = [
    {
      title: "Christian Counseling",
      tagline: "Biblical Comfort & Guidance",
      icon: <HeartHandshake className="w-6 h-6 text-church-gold" />,
      description: "Compassionate, confidential pastoral care for individuals, married couples, and families navigating grief, marital hardship, anxiety, or life decisions.",
      features: [
        "Confidential pastoral counseling sessions",
        "Pre-marital and marital biblical care",
        "Grief and personal hardship support"
      ],
      link: "/about#offerings"
    },
    {
      title: "Prayer Group (Intercessory)",
      tagline: "Standing in the Gap",
      icon: <Sparkles className="w-6 h-6 text-church-gold" />,
      description: "Dedicated spiritual intercessors praying fervently for physical healing, family restoration, church revival, and global gospel missions.",
      features: [
        "Wednesday corporate intercessory gathering",
        "Monthly fasting and prayer consecration",
        "24/7 emergency prayer chain"
      ],
      link: "/contact#prayer-request"
    },
    {
      title: "Mentorship",
      tagline: "Discipling the Generations",
      icon: <Users className="w-6 h-6 text-church-gold" />,
      description: "Connecting experienced Christian mentors with youth, young adults, men, and women to build biblical character, wisdom, and leadership skills.",
      features: [
        "Youth & young adult life-stage coaching",
        "Men of Integrity & Women of Faith circles",
        "Spiritual leadership development"
      ],
      link: "/about#offerings"
    },
    {
      title: "Discipleship Programs",
      tagline: "Rooted in the Living Word",
      icon: <BookOpen className="w-6 h-6 text-church-gold" />,
      description: "Systematic scripture teaching taking believers from new faith foundations to spiritual maturity, evangelism, and fruitfulness in Christ.",
      features: [
        "New believers' Foundations of Faith",
        "In-depth verse-by-verse Sunday School",
        "Evangelism & ministry worker training"
      ],
      link: "/about#offerings"
    }
  ];

  return (
    <section id="ministries" className="py-20 lg:py-28 bg-church-cream-soft border-b border-church-cream-warm">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-bold uppercase tracking-wider">
            <span>4 — Ministries, Missions & Outreach</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight">
            Ministering to the Total Person
          </h2>

          <p className="text-base text-church-text-muted leading-relaxed">
            Our four dedicated ministry pillars are active and available to nurture your spiritual growth, provide prayer coverage, and support your family in Christ.
          </p>
        </div>

        {/* 4 Ministries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {ministries.map((m, idx) => (
            <AnimatedSection key={m.title} delay={idx * 0.1}>
              <div className="p-8 rounded-3xl bg-white border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-church-cream-warm flex items-center justify-center shrink-0 shadow-inner">
                      {m.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-church-navy">
                        {m.title}
                      </h3>
                      <p className="text-xs font-semibold text-church-gold-700">
                        {m.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-church-text-muted leading-relaxed">
                    {m.description}
                  </p>

                  <div className="pt-2 border-t border-church-cream-warm space-y-2">
                    {m.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-2 text-xs text-church-text-muted">
                        <CheckCircle2 className="w-3.5 h-3.5 text-church-gold shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    to={m.link}
                    variant="outline"
                    size="sm"
                    className="w-full justify-center text-xs font-semibold"
                    icon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    Learn More & Request
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
};
