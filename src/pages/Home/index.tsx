import React from 'react';
import { SEO } from '../../components/common/SEO';
import { HeroSlider } from '../../components/hero/HeroSlider';
import { HomeAboutSection } from '../../components/sections/HomeAboutSection';
import { HomePastorsSection } from '../../components/sections/HomePastorsSection';
import { HomeScheduleSection } from '../../components/sections/HomeScheduleSection';
import { HomeMinistriesSection } from '../../components/sections/HomeMinistriesSection';
import { HomeSpecialServicesSection } from '../../components/sections/HomeSpecialServicesSection';
import { HomeEventsSection } from '../../components/sections/HomeEventsSection';
import { HomeDonationsSection } from '../../components/sections/HomeDonationsSection';
import { HomeMediaSection } from '../../components/sections/HomeMediaSection';
import { CTASection } from '../../components/sections/CTASection';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Home"
        description="Mount Sinai Church of God: Believing and preaching the uncompromising Word of God, ministering to the total person spiritually, emotionally, physically, and socially."
        canonical="https://mountsinaicog.org/"
      />

      {/* Hero Banner Welcome Carousel */}
      <HeroSlider />

      {/* 1 - About */}
      <HomeAboutSection />

      {/* 2 - Pastors Photos */}
      <HomePastorsSection />

      {/* 3 - Schedule */}
      <HomeScheduleSection />

      {/* 4 - Ministries and Missions, Outreach */}
      <HomeMinistriesSection />

      {/* 5 - Special services (Ladies Convention, VBS, Conventions Day 1, 2, 3) */}
      <HomeSpecialServicesSection />

      {/* 6 - Events (Outreach media, Picnic media) */}
      <HomeEventsSection />

      {/* 7 - Donations (General, Mission, Relief, PayPal) */}
      <HomeDonationsSection />

      {/* - Media (YouTube, Photo Gallery with Lightbox, Social Media) */}
      <HomeMediaSection />

      {/* Visit Sanctuary CTA */}
      <CTASection />
    </>
  );
};
