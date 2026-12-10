import React, { useState, useMemo } from 'react';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';
import { GalleryCard } from '../../components/cards/GalleryCard';
import { Lightbox } from '../../components/common/Lightbox';
import { EmptyState } from '../../components/common/EmptyState';
import { galleryData } from '../../data/gallery';

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'worship', label: 'Worship & Praise' },
    { id: 'fellowship', label: 'Fellowship & Community' },
    { id: 'youth', label: 'Youth & Children' },
    { id: 'events', label: 'Special Events' },
  ];

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'all') return galleryData;
    return galleryData.filter((img) => img.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <SEO
        title="Photo Gallery"
        description="View authentic photographs of worship, prayer gatherings, community fellowships, and celebrations at Mount Sinai Church of God."
        canonical="https://mountsinaicog.org/gallery"
      />

      <PageHero
        title="Church Photo Gallery"
        subtitle="Celebrating God's goodness and the warmth of our church family across services and community gatherings."
        badge="Moments in Fellowship"
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="py-16 lg:py-24 bg-church-cream">
        <Container>
          {/* Category Filter Pills */}
          <div className="flex items-center justify-center space-x-2 overflow-x-auto no-scrollbar mb-12 pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-church-navy text-white shadow-md'
                    : 'bg-white text-church-navy border border-church-cream-warm hover:bg-church-cream-warm'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image, idx) => (
                <GalleryCard
                  key={image.id}
                  image={image}
                  onClick={() => setActiveLightboxIndex(idx)}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No photos in this category"
              description="There are currently no photos in this album. Please choose another category."
              actionText="View All Photos"
              onAction={() => setSelectedCategory('all')}
            />
          )}
        </Container>
      </section>

      {/* Lightbox Modal */}
      <Lightbox
        images={filteredImages}
        currentIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onNext={() => {
          if (activeLightboxIndex !== null) {
            setActiveLightboxIndex((activeLightboxIndex + 1) % filteredImages.length);
          }
        }}
        onPrev={() => {
          if (activeLightboxIndex !== null) {
            setActiveLightboxIndex((activeLightboxIndex - 1 + filteredImages.length) % filteredImages.length);
          }
        }}
      />
    </>
  );
};
