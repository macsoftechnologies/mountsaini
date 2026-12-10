import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, ArrowRight } from 'lucide-react';
// import banner1 from '../../assets/images/hero/banner1.jpg';
// import banner2 from '../../assets/images/hero/banner2.jpg';
import homeBanner from '../../assets/images/gallery/Homebanner.png';
import { Button } from '../common/Button';
import { Container } from '../common/Container';

interface Slide {
  id: number;
  image: string;
  heading: string;
  subheading: string;
  primaryBtnText: string;
  primaryBtnTo: string;
  secondaryBtnText: string;
  secondaryBtnTo: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: homeBanner,
    heading: 'Inspiration, Unity, and A Journey of Belief Start with Us',
    subheading: 'A Place Of Prayer, Tradition, And Fellowship In Christ.',
    primaryBtnText: 'Donate Now',
    primaryBtnTo: '/donate',
    secondaryBtnText: 'Request Help & Prayer',
    secondaryBtnTo: '/contact',
  },
  {
    id: 2,
    image: homeBanner,
    heading: 'Hope, Community, and Spiritual Strength Begin Here',
    subheading: 'Ministering to the total person: Spiritually, Emotionally, Physically, and Socially.',
    primaryBtnText: 'Join Sunday Service',
    primaryBtnTo: '/events',
    secondaryBtnText: 'About Our Church',
    secondaryBtnTo: '/about',
  }
];

export const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <div
      className="relative w-full min-h-[90vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden pt-24 pb-16 bg-church-navy-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label="Church Announcements & Hero Carousel"
    >
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[current].id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slides[current].image}
            alt=""
            className="w-full h-full object-fill"
          />
          {/* Subtle multi-stop gradient overlay for superior readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-church-navy-950/45 via-church-navy-900/30 to-church-navy-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/50 via-transparent to-church-navy-950/20" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Content */}
      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={slides[current].id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-6"
            >
              {/* Gold pill badge */}
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-church-gold/30 text-church-gold text-xs font-semibold uppercase tracking-widest">
                <span>✝</span>
                <span>Mount Sinai Church of God</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-medium text-white tracking-tight leading-[1.15] drop-shadow-sm">
                {slides[current].heading}
              </h1>

              {/* Subheading */}
              <p className="text-lg sm:text-2xl text-church-gold font-serif italic max-w-2xl mx-auto leading-relaxed">
                {slides[current].subheading}
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button
                  to={slides[current].primaryBtnTo}
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto shadow-gold"
                  icon={<Heart className="w-4 h-4 fill-church-navy/20" />}
                >
                  {slides[current].primaryBtnText}
                </Button>

                <Button
                  to={slides[current].secondaryBtnTo}
                  variant="white"
                  size="lg"
                  className="w-full sm:w-auto"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  {slides[current].secondaryBtnText}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>

      {/* Slider Controls */}
      <div className="absolute inset-x-4 sm:inset-x-8 top-1/2 -translate-y-1/2 z-20 flex justify-between pointer-events-none">
        <button
          onClick={prevSlide}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all pointer-events-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-church-gold"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all pointer-events-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-church-gold"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-3">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setCurrent(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-church-gold ${
              current === idx ? 'w-8 bg-church-gold' : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
