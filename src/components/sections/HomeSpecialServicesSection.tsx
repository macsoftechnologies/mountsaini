import React, { useState } from 'react';
import { ExternalLink, Music, Sparkles, Video } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';
import { specialServicesData } from '../../data/media';
import vbsImg from '../../assets/images/gallery/gallery-8.jpg';

export const HomeSpecialServicesSection: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'convention' | 'ladies' | 'vbs'>('convention');

  const currentConvention = specialServicesData.conventions[selectedDay];

  return (
    <section id="special-services" className="py-20 lg:py-28 bg-church-navy text-white border-b border-church-navy-800">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-church-gold/20 border border-church-gold/40 text-church-gold text-xs font-bold uppercase tracking-wider">
            <span>5 — Special Services & Conventions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Special Services & Annual Convocation
          </h2>

          <p className="text-base text-church-navy-100 leading-relaxed">
            Watch recorded broadcasts of our Mount Sinai Holy Convocation, Ladies' Convention, and vibrant Vacation Bible School songs and media.
          </p>

          {/* Navigation Pill Switcher */}
          <div className="pt-4 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActiveTab('convention')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'convention'
                  ? 'bg-church-gold text-church-navy shadow-gold scale-105'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Mount Sinai Conventions</span>
            </button>

            <button
              onClick={() => setActiveTab('ladies')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'ladies'
                  ? 'bg-church-gold text-church-navy shadow-gold scale-105'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ladies' Convention</span>
            </button>

            <button
              onClick={() => setActiveTab('vbs')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'vbs'
                  ? 'bg-church-gold text-church-navy shadow-gold scale-105'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              <span>VBS — Songs & Media</span>
            </button>
          </div>
        </div>

        {/* TAB 1: MOUNT SINAI CONVENTIONS (Day 1, Day 2, Day 3) */}
        {activeTab === 'convention' && (
          <AnimatedSection className="space-y-8 max-w-5xl mx-auto">
            {/* Day Selector Buttons */}
            <div className="flex justify-center space-x-3">
              {specialServicesData.conventions.map((conv, idx) => (
                <button
                  key={conv.day}
                  onClick={() => setSelectedDay(idx)}
                  className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedDay === idx
                      ? 'bg-church-gold text-church-navy shadow-md ring-2 ring-church-gold'
                      : 'bg-church-navy-900 text-church-navy-200 hover:bg-church-navy-800'
                  }`}
                >
                  {conv.day}
                </button>
              ))}
            </div>

            {/* Video Player Box */}
            <div className="rounded-3xl overflow-hidden bg-church-navy-900 border border-church-navy-700 shadow-2xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 relative aspect-[16/9] bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${currentConvention.youtubeId}?rel=0`}
                  title={currentConvention.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-bold text-church-gold uppercase tracking-widest block">
                    {currentConvention.date}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-white leading-snug">
                    {currentConvention.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-church-navy-100 leading-relaxed">
                    {currentConvention.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <a
                    href={currentConvention.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-church-gold hover:bg-church-gold-400 text-church-navy font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md"
                  >
                    <span>Watch Directly on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* TAB 2: LADIES' CONVENTION */}
        {activeTab === 'ladies' && (
          <AnimatedSection className="max-w-5xl mx-auto">
            <div className="rounded-3xl overflow-hidden bg-church-navy-900 border border-church-navy-700 shadow-2xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 relative aspect-[16/9] bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${specialServicesData.ladiesConvention.youtubeId}?rel=0`}
                  title={specialServicesData.ladiesConvention.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-bold text-church-gold uppercase tracking-widest block">
                    {specialServicesData.ladiesConvention.date}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-white leading-snug">
                    {specialServicesData.ladiesConvention.title}
                  </h3>
                  <p className="text-xs font-semibold text-church-gold">
                    {specialServicesData.ladiesConvention.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-church-navy-100 leading-relaxed">
                    {specialServicesData.ladiesConvention.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <a
                    href={specialServicesData.ladiesConvention.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-church-gold hover:bg-church-gold-400 text-church-navy font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md"
                  >
                    <span>Open Live Stream Archive</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* TAB 3: VBS — SONGS & MEDIA */}
        {activeTab === 'vbs' && (
          <AnimatedSection className="max-w-5xl mx-auto">
            <div className="rounded-3xl overflow-hidden bg-church-navy-900 border border-church-navy-700 shadow-2xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 relative bg-black aspect-[4/3] lg:aspect-auto">
                <img
                  src={vbsImg}
                  alt="Vacation Bible School Kids Worship"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-xs font-bold text-church-gold uppercase tracking-widest block">
                    Joyful Worship & Fellowship
                  </span>
                  <h4 className="text-xl font-serif font-bold text-white mt-1">
                    VBS Praise & Scripture Adventures
                  </h4>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold text-church-gold uppercase tracking-widest block">
                      Summer Ministry Highlight
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-white mt-1">
                      {specialServicesData.vbs.title}
                    </h3>
                    <p className="text-xs text-church-navy-200 mt-1">
                      {specialServicesData.vbs.description}
                    </p>
                  </div>

                  {/* Songs list */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-church-gold flex items-center gap-1.5">
                      <Music className="w-3.5 h-3.5" />
                      <span>Featured Praise Songs & Melodies:</span>
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {specialServicesData.vbs.songs.map((song, sIdx) => (
                        <div key={sIdx} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs">
                          <p className="font-semibold text-white">{song.title}</p>
                          <p className="text-[10px] text-church-navy-300">{song.type}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1.5 text-xs text-church-navy-200">
                    {specialServicesData.vbs.highlights.map((h, hIdx) => (
                      <p key={hIdx} className="flex items-center space-x-2">
                        <span className="text-church-gold font-bold">✓</span>
                        <span>{h}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                  <Button to="/events#vbs" variant="gold" size="sm" className="flex-grow justify-center font-bold">
                    VBS Event & Registration Details
                  </Button>
                  <Button to="/media#gallery" variant="white" size="sm" className="flex-grow justify-center">
                    View Photo Gallery
                  </Button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        )}
      </Container>
    </section>
  );
};
