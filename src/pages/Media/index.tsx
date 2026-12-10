import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';
import { Lightbox } from '../../components/common/Lightbox';
import { GalleryCard } from '../../components/cards/GalleryCard';
import { Button } from '../../components/common/Button';
import { galleryData } from '../../data/gallery';
import { youtubeSermons, socialMediaChannels } from '../../data/media';
import { siteConfig } from '../../data/siteConfig';
import { 
  Play, 
  Image as ImageIcon, 
  Share2, 
  ExternalLink, 
  User, 
  Calendar
} from 'lucide-react';
import { 
  FacebookIcon, 
  InstagramIcon, 
  YouTubeIcon, 
  TwitterIcon, 
  LinkedInIcon 
} from '../../components/common/SocialIcons';

export const MediaPage: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'youtube' | 'gallery' | 'social'>('youtube');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<string>('all');
  const [activeVideo, setActiveVideo] = useState(youtubeSermons[0]);

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash === 'youtube' || hash === 'sermons') {
      setActiveTab('youtube');
    } else if (hash === 'gallery' || hash === 'photos') {
      setActiveTab('gallery');
    } else if (hash === 'social' || hash === 'channels') {
      setActiveTab('social');
    }
  }, [location.hash]);

  const galleryCategories = [
    { id: 'all', label: 'All Photos' },
    { id: 'worship', label: 'Worship & Praise' },
    { id: 'fellowship', label: 'Fellowship & Community' },
    { id: 'youth', label: 'Youth & Children' },
    { id: 'events', label: 'Special Events' },
  ];

  const filteredGallery = selectedGalleryCategory === 'all'
    ? galleryData
    : galleryData.filter((img) => img.category === selectedGalleryCategory);

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'facebook': return <FacebookIcon className="w-5 h-5 text-[#1877F2]" />;
      case 'instagram': return <InstagramIcon className="w-5 h-5 text-[#E4405F]" />;
      case 'youtube': return <YouTubeIcon className="w-5 h-5 text-[#FF0000]" />;
      case 'twitter': return <TwitterIcon className="w-5 h-5 text-church-navy" />;
      case 'linkedin': return <LinkedInIcon className="w-5 h-5 text-[#0A66C2]" />;
      default: return <Share2 className="w-5 h-5 text-church-gold" />;
    }
  };

  return (
    <>
      <SEO
        title="Church Media — YouTube, Photo Gallery & Social Media"
        description="Watch sermon broadcasts on YouTube, browse authentic church photo galleries, and connect with Mount Sinai Church of God across social media."
        canonical="https://mountsinaicog.org/media"
      />

      <PageHero
        title="Church Media & Broadcasts"
        subtitle="Explore our recorded video sermons, authentic photo albums of church life, and official social media channels."
        badge="Media Ministry"
        breadcrumbs={[{ label: 'Media' }]}
      />

      {/* Sticky Tab Switcher */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-church-cream-warm shadow-soft py-3">
        <Container>
          <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setActiveTab('youtube')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center space-x-2 whitespace-nowrap transition-all ${
                activeTab === 'youtube'
                  ? 'bg-church-navy text-white shadow-sm'
                  : 'text-church-navy hover:bg-church-cream-warm'
              }`}
            >
              <YouTubeIcon className="w-4 h-4 text-rose-500" />
              <span>YouTube & Sermons</span>
            </button>

            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center space-x-2 whitespace-nowrap transition-all ${
                activeTab === 'gallery'
                  ? 'bg-church-navy text-white shadow-sm'
                  : 'text-church-navy hover:bg-church-cream-warm'
              }`}
            >
              <ImageIcon className="w-4 h-4 text-church-gold" />
              <span>Photo Gallery</span>
            </button>

            <button
              onClick={() => setActiveTab('social')}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center space-x-2 whitespace-nowrap transition-all ${
                activeTab === 'social'
                  ? 'bg-church-navy text-white shadow-sm'
                  : 'text-church-navy hover:bg-church-cream-warm'
              }`}
            >
              <Share2 className="w-4 h-4 text-church-slate-muted" />
              <span>Social Media</span>
            </button>
          </div>
        </Container>
      </section>

      {/* Content Sections */}
      <section className="py-16 lg:py-24 bg-church-cream">
        <Container>
          {/* TAB 1: YOUTUBE & SERMON BROADCASTS */}
          {activeTab === 'youtube' && (
            <div className="space-y-16">
              {/* Featured Video Player Area */}
              <div className="bg-church-navy rounded-3xl overflow-hidden shadow-2xl border border-church-navy-800 text-white grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-8 relative aspect-[16/9] bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>

                <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="text-xs font-semibold text-church-gold uppercase tracking-wider block">
                      Now Playing
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
                      {activeVideo.title}
                    </h2>
                    <div className="space-y-1 text-xs text-church-navy-200">
                      <p className="flex items-center gap-1.5 font-medium text-white">
                        <User className="w-3.5 h-3.5 text-church-gold" />
                        <span>{activeVideo.speaker}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-church-gold" />
                        <span>{activeVideo.date} • {activeVideo.duration}</span>
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm text-church-navy-100 leading-relaxed pt-2">
                      {activeVideo.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <Button
                      href={siteConfig.social.youtube}
                      variant="gold"
                      size="sm"
                      className="w-full justify-center"
                      icon={<ExternalLink className="w-3.5 h-3.5" />}
                    >
                      Visit Official YouTube Channel
                    </Button>
                  </div>
                </div>
              </div>

              {/* Video Playlist Grid */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-serif font-bold text-church-navy">
                    Recent Sermon Archives & Worship
                  </h3>
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-church-gold hover:underline flex items-center gap-1"
                  >
                    <span>View More on YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {youtubeSermons.map((video) => (
                    <div
                      key={video.id}
                      onClick={() => setActiveVideo(video)}
                      className={`cursor-pointer rounded-2xl overflow-hidden bg-white border transition-all p-3 space-y-3 ${
                        activeVideo.id === video.id
                          ? 'border-church-gold ring-2 ring-church-gold shadow-md'
                          : 'border-church-cream-warm hover:border-church-gold/60 shadow-soft'
                      }`}
                    >
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-church-cream-warm group">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 flex items-center justify-center transition-colors">
                          <div className="w-10 h-10 rounded-full bg-church-gold text-church-navy flex items-center justify-center shadow-lg">
                            <Play className="w-4 h-4 fill-church-navy translate-x-0.5" />
                          </div>
                        </div>
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                          {video.duration}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-sm text-church-navy line-clamp-2 leading-snug">
                          {video.title}
                        </h4>
                        <p className="text-xs text-church-text-muted">{video.speaker}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PHOTO GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-10">
              {/* Category Pills */}
              <div className="flex items-center justify-center space-x-2 overflow-x-auto no-scrollbar pb-2">
                {galleryCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedGalleryCategory(cat.id)}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                      selectedGalleryCategory === cat.id
                        ? 'bg-church-navy text-white shadow-md'
                        : 'bg-white text-church-navy border border-church-cream-warm hover:bg-church-cream-warm'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGallery.map((image, idx) => (
                  <GalleryCard
                    key={image.id}
                    image={image}
                    onClick={() => setActiveLightboxIndex(idx)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SOCIAL MEDIA */}
          {activeTab === 'social' && (
            <div className="max-w-4xl mx-auto space-y-10">
              <div className="text-center space-y-3 max-w-2xl mx-auto">
                <span className="text-xs uppercase tracking-widest text-church-gold font-semibold">
                  Stay Connected All Week
                </span>
                <h2 className="text-3xl font-serif font-bold text-church-navy">
                  Follow Mount Sinai Church of God
                </h2>
                <p className="text-sm text-church-text-muted">
                  Join our online community across your favorite social channels for weekly devotionals, prayer updates, and live-streams.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {socialMediaChannels.map((channel) => (
                  <div
                    key={channel.platform}
                    className="p-6 rounded-3xl bg-white border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-2xl bg-church-cream-warm flex items-center justify-center">
                          {getSocialIcon(channel.platform)}
                        </div>
                        <span className="text-xs font-mono text-church-text-muted bg-church-cream-warm/60 px-3 py-1 rounded-full">
                          {channel.handle}
                        </span>
                      </div>

                      <h3 className="text-xl font-serif font-bold text-church-navy">
                        {channel.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-church-text-muted leading-relaxed">
                        {channel.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-church-cream-warm">
                      <Button
                        href={channel.url}
                        variant="outline"
                        size="sm"
                        className="w-full justify-center font-medium"
                        icon={<ExternalLink className="w-3.5 h-3.5" />}
                      >
                        {channel.actionText}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Lightbox for Photos */}
      <Lightbox
        images={filteredGallery}
        currentIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onNext={() => {
          if (activeLightboxIndex !== null) {
            setActiveLightboxIndex((activeLightboxIndex + 1) % filteredGallery.length);
          }
        }}
        onPrev={() => {
          if (activeLightboxIndex !== null) {
            setActiveLightboxIndex((activeLightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
          }
        }}
      />
    </>
  );
};
