import React from 'react';
import { Calendar, MapPin, ArrowRight, Image as ImageIcon, HeartHandshake, Sparkles } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';
import outreachImg from '../../assets/images/gallery/gallery-5.jpg';
import picnicImg from '../../assets/images/gallery/gallery-12.jpg';

export const HomeEventsSection: React.FC = () => {
  const events = [
    {
      title: "Community Blessing & Compassion Outreach",
      category: "Outreach (Media)",
      image: outreachImg,
      date: "Last Saturday of Every Month",
      time: "10:00 AM – 2:00 PM",
      location: "Community Center & Local Neighborhoods",
      badge: "Outreach Ministry",
      description: "Extending the hands of Jesus Christ beyond our sanctuary walls through non-perishable grocery distribution, prayer visitation, and benevolence for families in crisis.",
      link: "/events#outreach",
      galleryLink: "/media#gallery"
    },
    {
      title: "Annual Church Family Picnic & Outdoor Fellowship",
      category: "Picnic (Media)",
      image: picnicImg,
      date: "Saturday, August 22, 2026",
      time: "11:00 AM – 4:30 PM",
      location: "Riverside Community Park & Pavilion",
      badge: "Church Picnic",
      description: "A joyful summer day of outdoor acoustic praise, barbecue feast, children's bounce houses, volleyball tournaments, and multigenerational Christian fellowship.",
      link: "/events#picnic-church",
      galleryLink: "/media#gallery"
    }
  ];

  return (
    <section id="events-section" className="py-20 lg:py-28 bg-church-cream border-b border-church-cream-warm">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-bold uppercase tracking-wider">
            <span>6 — Events & Fellowship</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight">
            Outreach & Church Family Events
          </h2>

          <p className="text-base text-church-text-muted leading-relaxed">
            Faith in action. Join us as we bless our local community through compassion outreach and gather for our annual outdoor church family picnic.
          </p>
        </div>

        {/* 2 Featured Event Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {events.map((evt, idx) => (
            <AnimatedSection key={evt.title} delay={idx * 0.1}>
              <div className="bg-white rounded-3xl overflow-hidden border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between h-full group">
                <div>
                  {/* Photo Media Box */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-church-navy">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/80 via-transparent to-transparent" />
                    
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-church-gold text-church-navy text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                      {idx === 0 ? <HeartHandshake className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                      <span>{evt.badge}</span>
                    </span>

                    <span className="absolute bottom-3 right-4 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-[11px] font-medium flex items-center gap-1">
                      <ImageIcon className="w-3 h-3 text-church-gold" />
                      <span>Photo Media Available</span>
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-2 text-xs font-mono text-church-gold-700 font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-church-gold" />
                        <span>{evt.date} • {evt.time}</span>
                      </div>
                      
                      <h3 className="text-2xl font-serif font-bold text-church-navy leading-snug">
                        {evt.title}
                      </h3>

                      <p className="flex items-center space-x-1.5 text-xs text-church-text-muted">
                        <MapPin className="w-3.5 h-3.5 text-church-gold shrink-0" />
                        <span>{evt.location}</span>
                      </p>
                    </div>

                    <p className="text-sm text-church-text-muted leading-relaxed">
                      {evt.description}
                    </p>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 sm:p-8 pt-0 flex flex-wrap gap-3 border-t border-church-cream-warm">
                  <Button
                    to={evt.link}
                    variant="primary"
                    size="sm"
                    className="flex-grow justify-center font-bold"
                    icon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    View Event Details
                  </Button>

                  <Button
                    to={evt.galleryLink}
                    variant="outline"
                    size="sm"
                    className="flex-grow justify-center"
                    icon={<ImageIcon className="w-3.5 h-3.5" />}
                  >
                    Browse Photos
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
