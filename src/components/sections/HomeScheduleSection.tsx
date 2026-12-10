import React from 'react';
import { Clock, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';

import praiseWorshipImg from '../../assets/images/services/praise-and-worship.png';
import sundaySchoolImg from '../../assets/images/gallery/gallery-8.jpg';
import intercessoryImg from '../../assets/images/services/intercessory-prayer.jpg';
import ladiesPrayerImg from '../../assets/images/services/ladies-prayer.jpg';
import youthMeetingImg from '../../assets/images/services/youth-meeting.jpg';

export const HomeScheduleSection: React.FC = () => {
  const scheduleItems = [
    {
      title: "Sunday School",
      time: "9:00 AM – 9:50 AM",
      day: "Every Sunday",
      location: "Fellowship Classrooms & Sanctuary",
      audience: "Children, Youth & Adult Bible Studies",
      description: "Foundational, verse-by-verse scriptural lessons tailored for every age group.",
      highlight: true,
      image: sundaySchoolImg,
      badge: "Bible Study & Learning"
    },
    {
      title: "Sunday Worship",
      time: "9:50 AM – 12:00 PM",
      day: "Every Sunday",
      location: "Main Church Sanctuary",
      audience: "All Are Welcome in Christ",
      description: "Vibrant congregational praise, choir ministry, corporate prayer, and uncompromising Gospel preaching.",
      highlight: true,
      image: praiseWorshipImg,
      badge: "Praise & Worship Team"
    },
    {
      title: "Intercessory Prayer",
      time: "7:00 PM – 8:30 PM",
      day: "Every Wednesday",
      location: "Sanctuary / Prayer Hall",
      audience: "Church Congregation & Seekers",
      description: "Mid-week gathering lifting up families, the sick, missionaries, community breakthroughs, and spiritual revival.",
      highlight: false,
      image: intercessoryImg,
      badge: "Sanctuary Prayer Gathering"
    },
    {
      title: "Ladies' Prayer",
      time: "Once a Month (Saturday)",
      day: "Monthly Saturday Gathering",
      location: "Fellowship Hall",
      audience: "Women of Faith & Grace",
      description: "Dedicated fellowship, testimony sharing, and intercession for families, children, and our community.",
      highlight: false,
      image: ladiesPrayerImg,
      badge: "Sisters' Fellowship"
    },
    {
      title: "Youth Meeting",
      time: "Once a Month (Saturday)",
      day: "Monthly Saturday Gathering",
      location: "Youth Center & Sanctuary",
      audience: "Teens & Young Adults",
      description: "An inspiring gathering of the next generation featuring contemporary worship, Bible discussion, and Christian fellowship.",
      highlight: false,
      image: youthMeetingImg,
      badge: "NextGen Youth Ministry"
    }
  ];

  return (
    <section id="schedule" className="py-20 lg:py-28 bg-church-cream border-b border-church-cream-warm">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-bold uppercase tracking-wider">
            <span>3 — Service & Gathering Schedule</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight">
            Weekly Worship & Prayer Schedule
          </h2>

          <p className="text-base text-church-text-muted leading-relaxed">
            All are welcome to join us in Christian fellowship, unceasing prayer, and heartfelt worship of Jesus Christ throughout the week.
          </p>
        </div>

        {/* 5 Schedule Items Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {scheduleItems.map((item, idx) => (
            <AnimatedSection key={item.title} delay={idx * 0.08} className={idx === 0 || idx === 1 ? 'md:col-span-1' : ''}>
              <div
                className={`p-6 rounded-3xl bg-white border transition-all h-full flex flex-col justify-between space-y-4 ${
                  item.highlight
                    ? 'border-church-gold ring-1 ring-church-gold/60 shadow-elevated'
                    : 'border-church-cream-warm hover:border-church-gold/60 shadow-soft'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      item.highlight ? 'bg-church-gold text-church-navy' : 'bg-church-cream-warm text-church-slate'
                    }`}>
                      {item.day}
                    </span>
                    <span className="text-xs font-mono text-church-text-light">
                      #{idx + 1}
                    </span>
                  </div>

                  {item.image && (
                    <div className="relative h-44 rounded-2xl overflow-hidden shadow-soft group/img my-1">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/75 via-black/20 to-transparent" />
                      {item.badge && (
                        <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold text-white backdrop-blur-md bg-church-navy/80 px-2.5 py-0.5 rounded-lg border border-white/20">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}

                  <h3 className="font-serif font-bold text-xl text-church-navy">
                    {item.title}
                  </h3>

                  <div className="space-y-1.5 text-xs text-church-navy">
                    <div className="flex items-center space-x-2 text-church-gold-700 font-semibold font-mono">
                      <Clock className="w-3.5 h-3.5 shrink-0 text-church-gold" />
                      <span>{item.time}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-church-text-muted">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-church-gold" />
                      <span>{item.location}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-church-text-light">
                      <Calendar className="w-3.5 h-3.5 shrink-0 text-church-gold" />
                      <span>{item.audience}</span>
                    </div>
                  </div>

                  <p className="text-xs text-church-text-muted leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-church-cream-warm">
                  <Button
                    to="/contact"
                    variant="ghost"
                    size="sm"
                    className="w-full justify-between text-xs px-2"
                  >
                    <span>Directions & Sanctuary Info</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button to="/events" variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />}>
            View Full Events & Services Calendar
          </Button>
        </div>
      </Container>
    </section>
  );
};
