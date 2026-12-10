import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';
import { AnimatedSection } from '../../components/common/AnimatedSection';
import { Button } from '../../components/common/Button';
import { aboutContent } from '../../data/about';
import { siteConfig } from '../../data/siteConfig';
import churchPhoto from '../../assets/images/gallery/gallery-5.jpg';
import pastorMathewSujaImg from '../../assets/images/Pastor/Rev_DR_MathewThomas&Suja_Mathew.jpeg';
import pastorJohnsonImg from '../../assets/images/Pastor/Johnson_Zechariah.jpeg';
import pastorWilfredImg from '../../assets/images/Pastor/PastorWilfredDarvin.jpeg';
import {
  Users,
  CheckCircle2,
  ArrowRight,
  HeartHandshake,
  Sparkles,
  BookOpen,
  MessageSquareHeart
} from 'lucide-react';

const aboutTeamCards = [
  {
    badge: 'Youth Ministry',
    name: 'Youth & Young Adults Team',
    title: 'Hospitality & NextGen Servant Leaders',
    bio: 'Dedicated young men and servant leaders welcoming members, assisting with church events, and building Christ-centered fellowship.',
    image: aboutContent.leadership[0].image,
  },
  {
    badge: 'Outreach & Fellowship',
    name: 'Outdoor Youth Fellowship',
    title: 'Community Outreach & Discipleship Group',
    bio: 'Young believers gathering outdoors for Bible discussion, encouragement, and building strong Christian friendships in the community.',
    image: aboutContent.leadership[1].image,
  },
  {
    badge: 'NextGen Gathering',
    name: 'Mount Sinai Youth Fellowship',
    title: 'Youth Worship, Teaching & Mentorship',
    bio: 'A vibrant generation of young people connecting in worship, Scripture study, and purposeful Christian living across all ages.',
    image: aboutContent.leadership[2].image,
  },
];

export const AboutPage: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'leadership' | 'offerings' | 'faith' | 'story'>('leadership');

  // Synchronize hash with active tab
  useEffect(() => {
    const hash = location.hash.replace('#', '').toLowerCase();
    if (hash === 'leadership' || hash === 'team') {
      setActiveTab('leadership');
    } else if (hash === 'offerings' || hash === 'services' || hash === 'available') {
      setActiveTab('offerings');
    } else if (hash === 'faith' || hash === 'beliefs') {
      setActiveTab('faith');
    } else if (hash === 'story' || hash === 'mission') {
      setActiveTab('story');
    }

    if (location.hash) {
      setTimeout(() => {
        const el = document.getElementById('about-tabs');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [location.hash]);

  const getOfferingIcon = (id: string) => {
    switch (id) {
      case 'christian-counselling':
        return <HeartHandshake className="w-6 h-6 text-church-gold" />;
      case 'intercessory-prayer':
        return <Sparkles className="w-6 h-6 text-church-gold" />;
      case 'mentorship':
        return <Users className="w-6 h-6 text-church-gold" />;
      case 'discipleship':
        return <BookOpen className="w-6 h-6 text-church-gold" />;
      default:
        return <MessageSquareHeart className="w-6 h-6 text-church-gold" />;
    }
  };

  return (
    <>
      <SEO
        title="About Us — Leadership, Faith & What We Offer"
        description="Meet the pastoral leadership of Mount Sinai Church of God, explore our Statement of Faith, and discover our 4 ministry offerings: Christian Counselling, Intercessory Prayer, Mentorship, and Discipleship."
        canonical="https://mountsinaicog.org/about"
      />

      <PageHero
        title="About Mount Sinai Church of God"
        subtitle={aboutContent.heroSubtitle}
        badge="Who We Are"
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Pastors Showcase Section */}
      <section className="py-12 lg:py-16 bg-church-cream border-b border-church-cream-warm">
        <Container>
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <span className="text-xs uppercase tracking-widest text-church-gold font-semibold">
              Shepherds of the Flock
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-church-navy">
              Our Pastors & Spiritual Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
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
            ].map((person) => (
              <div
                key={person.name}
                className="bg-white rounded-3xl overflow-hidden border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all group"
              >
                <div className="relative aspect-square bg-church-navy-900 overflow-hidden">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/60 via-transparent to-transparent" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-serif font-bold text-church-navy leading-snug">
                    {person.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Sticky Tab Navigation */}
      <section id="about-tabs" className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-church-cream-warm shadow-soft py-3 scroll-mt-20">
        <Container>
          <div className="flex items-center space-x-2 sm:space-x-3 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setActiveTab('leadership')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center space-x-2 whitespace-nowrap transition-all ${activeTab === 'leadership'
                ? 'bg-church-navy text-white shadow-sm'
                : 'text-church-navy hover:bg-church-cream-warm'
                }`}
            >
              <Users className="w-4 h-4 text-church-gold" />
              <span>Leadership & Team</span>
            </button>

            <button
              onClick={() => setActiveTab('offerings')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center space-x-2 whitespace-nowrap transition-all ${activeTab === 'offerings'
                ? 'bg-church-navy text-white shadow-sm'
                : 'text-church-navy hover:bg-church-cream-warm'
                }`}
            >
              <Sparkles className="w-4 h-4 text-church-gold" />
              <span>What We Offer (4 Areas)</span>
            </button>

            <button
              onClick={() => setActiveTab('faith')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center space-x-2 whitespace-nowrap transition-all ${activeTab === 'faith'
                ? 'bg-church-navy text-white shadow-sm'
                : 'text-church-navy hover:bg-church-cream-warm'
                }`}
            >
              <CheckCircle2 className="w-4 h-4 text-church-gold" />
              <span>Statement of Faith</span>
            </button>

            <button
              onClick={() => setActiveTab('story')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center space-x-2 whitespace-nowrap transition-all ${activeTab === 'story'
                ? 'bg-church-navy text-white shadow-sm'
                : 'text-church-navy hover:bg-church-cream-warm'
                }`}
            >
              <BookOpen className="w-4 h-4 text-church-gold" />
              <span>Our Story & Pillars</span>
            </button>
          </div>
        </Container>
      </section>

      {/* Main Tabbed Content Area */}
      <section className="py-16 lg:py-24 bg-church-cream">
        <Container>
          {/* TAB 1: LEADERSHIP & TEAM (3 Pictures, Names & Titles) */}
          {activeTab === 'leadership' && (
            <div className="space-y-12">
              <AnimatedSection className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-xs uppercase tracking-widest text-church-gold font-semibold">
                  NextGen & Ministry Team
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-church-navy">
                  Youth & Fellowship Ministries
                </h2>
                <p className="text-sm sm:text-base text-church-text-muted">
                  Meet our vibrant youth, young adults, and fellowship teams serving Mount Sinai Church of God with humility, faith, and love.
                </p>
              </AnimatedSection>

              {/* 3 Leadership Profiles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {aboutTeamCards.map((member) => (
                  <div
                    key={member.name}
                    className="bg-white rounded-3xl overflow-hidden border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Portrait Photo */}
                      <div className="relative aspect-square bg-church-navy-900 overflow-hidden">
                        <img
                          src={member.image}
                          alt={`${member.name} — ${member.title}`}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/80 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded-full bg-church-gold text-church-navy text-[10px] font-bold uppercase tracking-wider shadow-sm">
                          {member.badge}
                        </span>
                      </div>

                      {/* Info Body */}
                      <div className="p-6 space-y-3">
                        <div>
                          <h3 className="text-xl font-serif font-bold text-church-navy leading-snug">
                            {member.name}
                          </h3>
                          <p className="text-xs font-semibold text-church-gold-700 mt-1">
                            {member.title}
                          </p>
                        </div>

                        <p className="text-xs sm:text-sm text-church-text-muted leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <Button
                        to="/contact"
                        variant="outline"
                        size="sm"
                        className="w-full justify-center text-xs font-semibold"
                        icon={<ArrowRight className="w-3.5 h-3.5" />}
                      >
                        Contact Ministry Office
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: WHAT WE OFFER / AVAILABLE (1. Christian counselling, 2. Intercessory prayer, 3. Mentorship, 4. Discipleship) */}
          {activeTab === 'offerings' && (
            <div className="space-y-12">
              <AnimatedSection className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-xs uppercase tracking-widest text-church-gold font-semibold">
                  Ministering to the Total Person
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-church-navy">
                  What We Offer & Have Available
                </h2>
                <p className="text-sm sm:text-base text-church-text-muted">
                  Grounded in Jesus Christ, our four primary ministry services are readily available to support, counsel, mentor, and pray with you.
                </p>
              </AnimatedSection>

              {/* 4 Offerings Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {aboutContent.offerings.map((offering) => (
                  <div
                    key={offering.id}
                    className="p-8 rounded-3xl bg-white border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-church-cream-warm flex items-center justify-center shadow-inner">
                          {getOfferingIcon(offering.id)}
                        </div>
                        <h3 className="text-xl font-serif font-bold text-church-navy">
                          {offering.title}
                        </h3>
                      </div>

                      <p className="text-sm text-church-text-muted leading-relaxed">
                        {offering.description}
                      </p>

                      <div className="space-y-2 pt-2 border-t border-church-cream-warm">
                        <p className="text-xs font-semibold text-church-navy uppercase tracking-wider">
                          Key Features & Availability:
                        </p>
                        <ul className="space-y-2">
                          {offering.details.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-xs text-church-text-muted">
                              <CheckCircle2 className="w-4 h-4 text-church-gold shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button
                        to="/contact"
                        variant="gold"
                        size="sm"
                        className="w-full justify-center text-xs font-semibold shadow-gold"
                        icon={<ArrowRight className="w-3.5 h-3.5" />}
                      >
                        Request {offering.title.replace(/^\d+\.\s*/, '')}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: STATEMENT OF FAITH */}
          {activeTab === 'faith' && (
            <div className="max-w-4xl mx-auto space-y-10">
              <AnimatedSection className="text-center space-y-3">
                <span className="text-xs uppercase tracking-widest text-church-gold font-semibold">
                  Scriptural Foundations
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-church-navy">
                  Statement of Faith
                </h2>
                <p className="text-base text-church-text-muted max-w-2xl mx-auto">
                  Mount Sinai Church of God believes and preaches the unadulterated and uncompromising Word of God as our supreme rule of faith and practice.
                </p>
              </AnimatedSection>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {aboutContent.beliefs.map((belief) => (
                  <div
                    key={belief.topic}
                    className="p-6 rounded-2xl bg-white border border-church-cream-warm shadow-soft space-y-2.5"
                  >
                    <div className="flex items-center space-x-2 text-church-gold">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <h3 className="font-serif font-bold text-lg text-church-navy">
                        {belief.topic}
                      </h3>
                    </div>
                    <p className="text-sm text-church-text-muted leading-relaxed pl-7">
                      {belief.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: OUR STORY & PILLARS */}
          {activeTab === 'story' && (
            <div className="space-y-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <AnimatedSection className="space-y-3">
                    <span className="text-xs uppercase tracking-widest text-church-gold font-semibold">
                      Our Heritage of Faith
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-church-navy">
                      Founded on Prayer, Truth & Compassion
                    </h2>
                  </AnimatedSection>

                  <div className="space-y-4 text-church-text-muted leading-relaxed text-base sm:text-lg">
                    {aboutContent.story.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>

                  {/* Church declaration quote */}
                  <div className="p-6 rounded-2xl bg-church-cream-soft border-l-4 border-church-gold space-y-2">
                    <p className="font-serif italic text-church-navy text-base sm:text-lg">
                      "{siteConfig.missionStatement}"
                    </p>
                    <p className="text-xs font-semibold text-church-gold uppercase tracking-wider">
                      — Mount Sinai Church of God Vision
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <AnimatedSection delay={0.2} className="relative">
                    <div className="rounded-3xl overflow-hidden shadow-elevated border-4 border-white">
                      <img
                        src={churchPhoto}
                        alt="Fellowship at Mount Sinai Church"
                        className="w-full h-auto object-cover aspect-[4/5]"
                      />
                    </div>
                  </AnimatedSection>
                </div>
              </div>

              {/* 4 Core Pillars */}
              <div className="pt-8 border-t border-church-cream-warm">
                <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-church-navy">
                    Four Pillars of Our Church Life
                  </h3>
                  <p className="text-sm text-church-text-muted">
                    The bedrock principles that guide every gathering, sermon, and ministry initiative.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {aboutContent.pillars.map((pillar, idx) => (
                    <div
                      key={pillar.title}
                      className="p-6 rounded-2xl bg-white border border-church-cream-warm shadow-soft space-y-3"
                    >
                      <div className="w-10 h-10 rounded-xl bg-church-gold-100 flex items-center justify-center text-church-navy font-bold text-lg font-serif">
                        {idx + 1}
                      </div>
                      <h4 className="text-lg font-serif font-bold text-church-navy">
                        {pillar.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-church-text-muted leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Bottom CTA Strip */}
      <section className="py-16 bg-church-navy text-white text-center">
        <Container>
          <div className="max-w-2xl mx-auto space-y-5">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              We Would Love to Welcome You This Sunday
            </h3>
            <p className="text-sm sm:text-base text-church-navy-100">
              Join us for Sunday School at 9:00 AM, followed by Celebration Worship at 9:50 AM. All are warmly invited!
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="gold" size="md">
                Get Directions & Times
              </Button>
              <Button to="/events" variant="white" size="md">
                View Schedule of Events
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};
