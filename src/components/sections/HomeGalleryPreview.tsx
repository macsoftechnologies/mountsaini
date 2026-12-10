import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { galleryData } from '../../data/gallery';
import { GalleryCard } from '../cards/GalleryCard';
import { Lightbox } from '../common/Lightbox';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';

export const HomeGalleryPreview: React.FC = () => {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Take first 6 authentic photos for homepage preview
  const previewImages = galleryData.slice(0, 6);

  return (
    <section className="py-20 lg:py-28 bg-church-cream">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <AnimatedSection className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-semibold uppercase tracking-wider">
              <span>Church Life & Fellowship</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight">
              Moments of Praise & Connection
            </h2>
            <p className="text-base text-church-text-muted leading-relaxed">
              Snapshots of our worship services, prayer meetings, youth activities, and community gatherings in the sanctuary.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <Button
              to="/gallery"
              variant="outline"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              View Full Gallery
            </Button>
          </AnimatedSection>
        </div>

        {/* 6 Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewImages.map((image, idx) => (
            <AnimatedSection key={image.id} delay={idx * 0.08}>
              <GalleryCard
                image={image}
                onClick={() => setActiveLightboxIndex(idx)}
              />
            </AnimatedSection>
          ))}
        </div>
      </Container>

      {/* Lightbox */}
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
