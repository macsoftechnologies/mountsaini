import React, { useState } from 'react';
import { ArrowRight, Share2 } from 'lucide-react';
import { galleryData } from '../../data/gallery';
import { GalleryCard } from '../cards/GalleryCard';
import { Lightbox } from '../common/Lightbox';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';
import { siteConfig } from '../../data/siteConfig';
import { 
  FacebookIcon, 
  InstagramIcon, 
  YouTubeIcon, 
  TwitterIcon, 
  LinkedInIcon 
} from '../common/SocialIcons';

export const HomeMediaSection: React.FC = () => {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Top 6 authentic photos
  const previewImages = galleryData.slice(0, 6);

  return (
    <section id="media-section" className="py-20 lg:py-28 bg-church-cream border-b border-church-cream-warm">
      <Container>
        {/* Header Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <AnimatedSection className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-bold uppercase tracking-wider">
              <span>Media & Church Life</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight">
              Photo Gallery, Broadcasts & Social Media
            </h2>
            <p className="text-base text-church-text-muted leading-relaxed">
              Explore authentic photography of our sanctuary fellowship, watch sermon video messages, and stay connected with Mount Sinai across social media.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="flex flex-wrap gap-3">
            <Button
              to="/media"
              variant="primary"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Media Center
            </Button>
          </AnimatedSection>
        </div>

        {/* 6 Photo Grid with Lightbox */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {previewImages.map((image, idx) => (
            <AnimatedSection key={image.id} delay={idx * 0.08}>
              <GalleryCard
                image={image}
                onClick={() => setActiveLightboxIndex(idx)}
              />
            </AnimatedSection>
          ))}
        </div>

        {/* Social Media Channels Strip */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-church-cream-warm shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-church-gold-700">
              <Share2 className="w-4 h-4 text-church-gold" />
              <span>Connect All Week Long</span>
            </div>
            <h4 className="text-xl font-serif font-bold text-church-navy">
              Follow Mount Sinai Church of God
            </h4>
            <p className="text-xs text-church-text-muted">
              Live updates, weekly scripture encouragement, and prayer fellowship on your favorite platforms.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-2xl bg-church-cream-warm text-church-navy hover:bg-[#FF0000] hover:text-white flex items-center justify-center shadow-sm transition-all"
              aria-label="YouTube Channel"
            >
              <YouTubeIcon className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-2xl bg-church-cream-warm text-church-navy hover:bg-[#1877F2] hover:text-white flex items-center justify-center shadow-sm transition-all"
              aria-label="Facebook Page"
            >
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-2xl bg-church-cream-warm text-church-navy hover:bg-[#E4405F] hover:text-white flex items-center justify-center shadow-sm transition-all"
              aria-label="Instagram Profile"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-2xl bg-church-cream-warm text-church-navy hover:bg-church-navy hover:text-white flex items-center justify-center shadow-sm transition-all"
              aria-label="Twitter / X"
            >
              <TwitterIcon className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-2xl bg-church-cream-warm text-church-navy hover:bg-[#0A66C2] hover:text-white flex items-center justify-center shadow-sm transition-all"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </Container>

      {/* Lightbox for Photos */}
      <Lightbox
        images={previewImages}
        currentIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onNext={() => {
          if (activeLightboxIndex !== null) {
            setActiveLightboxIndex((activeLightboxIndex + 1) % previewImages.length);
          }
        }}
        onPrev={() => {
          if (activeLightboxIndex !== null) {
            setActiveLightboxIndex((activeLightboxIndex - 1 + previewImages.length) % previewImages.length);
          }
        }}
      />
    </section>
  );
};
