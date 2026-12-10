import type { NavItem } from '../types';

export const primaryNavigation: NavItem[] = [
  { 
    title: 'Home', 
    href: '/' 
  },
  { 
    title: 'About Us', 
    href: '/about',
    children: [
      {
        title: 'Leadership & Team',
        href: '/about#leadership',
        description: 'Pastoral overseers & directors (3 portraits & titles)'
      },
      {
        title: 'Statement of Faith',
        href: '/about#faith',
        description: 'Core scriptural doctrines and biblical beliefs'
      },
      {
        title: 'What We Offer',
        href: '/about#offerings',
        description: '4 core areas: Counselling, Prayer, Mentorship, Discipleship'
      },
      {
        title: 'Our Story & Pillars',
        href: '/about#story',
        description: 'Church heritage, vision statement & four pillars'
      }
    ]
  },
  { 
    title: 'Events', 
    href: '/events',
    children: [
      {
        title: 'Weekly Schedule',
        href: '/events#weekly-schedule',
        description: 'Sunday School (9 AM), Worship (9:50 AM) & Wed Prayer'
      },
      {
        title: 'VBS — Vacation Bible School',
        href: '/events#vbs',
        description: 'Annual summer Bible discovery camp for kids & youth'
      },
      {
        title: 'Outreach Ministry',
        href: '/events#outreach',
        description: 'Community benevolence, grocery care & visitation'
      },
      {
        title: 'Picnic Church',
        href: '/events#picnic-church',
        description: 'Annual outdoor worship, barbecue feast & fellowship'
      }
    ]
  },
  { 
    title: 'Media', 
    href: '/media',
    children: [
      {
        title: 'YouTube Sermons',
        href: '/media#youtube',
        description: 'Watch recorded video messages & live-stream archives'
      },
      {
        title: 'Photo Gallery',
        href: '/media#gallery',
        description: 'Authentic photos of worship, baptisms & community'
      },
      {
        title: 'Social Media Channels',
        href: '/media#social',
        description: 'Connect via Facebook, Instagram, YouTube, X & LinkedIn'
      }
    ]
  },
  { 
    title: 'Donate', 
    href: '/donate',
    children: [
      // {
      //   title: 'PayPal Online Giving',
      //   href: '/donate#paypal',
      //   description: 'Fast, secure giving with PayPal, debit or credit card'
      // },
      {
        title: '1. General Fund',
        href: '/donate#general',
        description: 'Tithes, worship services & sanctuary maintenance'
      },
      {
        title: '2. Mission Fund',
        href: '/donate#mission',
        description: 'Global Gospel evangelism & missionary church plants'
      },
      {
        title: '3. Relief Fund',
        href: '/donate#relief',
        description: 'Emergency benevolence, food aid & compassionate care'
      }
    ]
  },
  { 
    title: 'Contact', 
    href: '/contact',
    children: [
      {
        title: 'Prayer Form & Captcha',
        href: '/contact#prayer-request',
        description: 'Confidential prayer petitions with math verification'
      },
      {
        title: 'Email Inquiries',
        href: '/contact#email',
        description: 'info@mountsinaicog.org (direct ministry correspondence)'
      },
      {
        title: 'Sanctuary Address',
        href: '/contact#location',
        description: 'Directions to Main Sanctuary & Fellowship Hall'
      }
    ]
  },
];

export const footerNavigation = {
  home: [
    { title: 'Home', href: '/' },
    { title: 'About Us', href: '/about' },
    { title: 'Events & Schedule', href: '/events' },
    { title: 'Media & Gallery', href: '/media' },
    { title: 'Donate (General, Mission, Relief)', href: '/donate' },
    { title: 'Contact Us', href: '/contact' },
  ],
  about: [
    { title: 'Leadership & Team', href: '/about#leadership' },
    { title: 'Statement of Faith', href: '/about#faith' },
    { title: 'What We Offer (4 Ministries)', href: '/about#offerings' },
    { title: 'Our Story & Pillars', href: '/about#story' },
  ],
  events: [
    { title: 'Weekly Schedule', href: '/events#weekly-schedule' },
    { title: 'VBS — Vacation Bible School', href: '/events#vbs' },
    { title: 'Community Outreach', href: '/events#outreach' },
    { title: 'Annual Church Picnic', href: '/events#picnic-church' },
  ],
  media: [
    { title: 'YouTube Sermons', href: '/media#youtube' },
    { title: 'Photo Gallery', href: '/media#gallery' },
    { title: 'Social Media Channels', href: '/media#social' },
  ],
  legal: [
    { title: 'Terms of Use', href: '/terms-of-use' },
    { title: 'Privacy Policy', href: '/privacy-policy' },
    { title: 'Cookie Policy', href: '/cookie-policy' },
    { title: 'Terms & Conditions', href: '/terms-and-conditions' },
  ]
};
