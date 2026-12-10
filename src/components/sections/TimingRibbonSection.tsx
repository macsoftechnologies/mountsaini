import React from 'react';
import { BookOpen, Church, Users } from 'lucide-react';
import { Container } from '../common/Container';

export const TimingRibbonSection: React.FC = () => {
  const timings = [
    {
      icon: <BookOpen className="w-8 h-8 text-church-gold" />,
      title: "SUNDAY SCHOOL",
      time: "9:00 AM – 9:50 AM",
      desc: "Biblical study classes for all age groups"
    },
    {
      icon: <Church className="w-8 h-8 text-church-gold" />,
      title: "SUNDAY WORSHIP",
      time: "9:50 AM – 12:00 PM",
      desc: "Praise, intercession & ministry of the Word"
    },
    {
      icon: <Users className="w-8 h-8 text-church-gold" />,
      title: "FELLOWSHIP IN CHRIST",
      time: "ALL ARE WELCOME",
      desc: "Join our warm church family in celebration"
    }
  ];

  return (
    <section className="bg-church-slate-dark text-white py-12 border-y border-church-slate relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {timings.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-5 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-church-gold/40 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-church-gold/15 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-widest text-church-gold uppercase">
                  {item.title}
                </p>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-white tracking-wide">
                  {item.time}
                </h3>
                <p className="text-xs text-slate-300">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
