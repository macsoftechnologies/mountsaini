export interface NavItem {
  title: string;
  href: string;
  badge?: string;
  description?: string;
  icon?: string;
  children?: NavItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  schedule: string;
  time?: string;
  description: string;
  image: string;
  frequency: string;
  category: 'prayer' | 'worship' | 'youth' | 'study';
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  fullDetails?: string;
  image: string;
  featured?: boolean;
  category: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  category: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export interface GalleryImage {
  id: string;
  title: string;
  description?: string;
  category: 'worship' | 'fellowship' | 'youth' | 'events';
  src: string;
  alt: string;
}

export interface LeadershipMember {
  name: string;
  title: string;
  role: string;
  bio: string;
  image: string;
}

export interface MinistryOffering {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
}

export interface MediaItem {
  id: string;
  title: string;
  type: 'video' | 'youtube' | 'social';
  url: string;
  thumbnail: string;
  date?: string;
  duration?: string;
}

export interface SiteConfig {
  churchName: string;
  tagline: string;
  subTagline: string;
  missionStatement: string;
  visionStatement: string;
  contact: {
    address: string;
    phone: string;
    email: string;
    hours: string;
    mapsUrl: string;
  };
  social: {
    facebook: string;
    instagram: string;
    youtube: string;
    twitter: string;
    linkedin: string;
  };
  donation: {
    url: string;
    paypalUrl: string;
    accountName: string;
    bankName: string;
    accountNumber: string;
    routingOrIfsc: string;
    paypalOrZelle: string;
    funds: {
      id: string;
      name: string;
      description: string;
    }[];
  };
}
