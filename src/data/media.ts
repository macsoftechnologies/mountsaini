import { siteConfig } from './siteConfig';
// import banner1 from '../assets/images/hero/banner1.jpg';
// import banner2 from '../assets/images/hero/banner2.jpg';
// import fastingImg from '../assets/images/services/fasting-prayer.jpg';
// import worshipImg from '../assets/images/gallery/praise-and-worship.png';
import vbsImg from '../assets/images/gallery/gallery-8.jpg';
import ladiesImg from '../assets/images/services/ladies-prayer.jpg';

export interface YouTubeVideo {
  id: string;
  youtubeId: string;
  title: string;
  speaker: string;
  date: string;
  duration: string;
  thumbnail: string;
  description: string;
  url?: string;
}

export interface ConventionDay {
  day: string;
  title: string;
  youtubeId: string;
  url: string;
  date: string;
  description: string;
}

export const specialServicesData = {
  ladiesConvention: {
    id: 'ladies-convention',
    title: "Ladies' Convention",
    subtitle: "Empowered in Faith, Intercession & Worship",
    youtubeId: '98j0psihWZ0',
    url: 'https://www.youtube.com/live/98j0psihWZ0?si=Tqc5rNuMt27XgHAH',
    thumbnail: ladiesImg,
    description: "Annual gathering of women anointed in prayer, heartfelt worship, and life-changing biblical teaching.",
    speaker: "Mount Sinai Women's Ministry",
    date: "Live Broadcast Archive"
  },
  vbs: {
    id: 'vbs-special',
    title: 'VBS — Vacation Bible School',
    subtitle: 'Songs, Media & Bible Adventures',
    thumbnail: vbsImg,
    description: 'A vibrant summer program bringing scripture to life for kids through action praise songs, creative crafts, skits, and gospel lessons.',
    songs: [
      { title: "Deep and Wide", type: "Worship Song" },
      { title: "This Little Light of Mine", type: "Praise Song" },
      { title: "Fruit of the Spirit", type: "Action Song" },
      { title: "Every Move I Make", type: "Kids Praise" }
    ],
    highlights: [
      'Interactive Bible Discovery Classes',
      'Daily Action Praise Songs & Videos',
      'Memorable Crafts & Hands-On Science',
      'Friday Family Graduation Celebration'
    ]
  },
  conventions: [
    {
      day: 'Day 1',
      title: 'Mount Sinai Convention — Day 1',
      youtubeId: 'MO_CFzNjgZM',
      url: 'https://www.youtube.com/watch?v=MO_CFzNjgZM',
      date: 'Annual Convocation — Day 1',
      description: 'Opening celebration of the Holy Convocation: Anointed congregational praise and the opening keynote message.'
    },
    {
      day: 'Day 2',
      title: 'Mount Sinai Convention — Day 2',
      youtubeId: 'Ix6vnoCeFHI',
      url: 'https://www.youtube.com/watch?v=Ix6vnoCeFHI',
      date: 'Annual Convocation — Day 2',
      description: 'Evening of spiritual renewal, corporate intercession for all families, and deep scriptural exposition.'
    },
    {
      day: 'Day 3',
      title: 'Mount Sinai Convention — Day 3',
      youtubeId: '8eegchN8RfQ',
      url: 'https://www.youtube.com/watch?v=8eegchN8RfQ',
      date: 'Annual Convocation — Day 3',
      description: 'Grand finale service: Apostolic blessings, testimony impartation, and anointing prayer.'
    }
  ] as ConventionDay[]
};

export const youtubeSermons: YouTubeVideo[] = [
  {
    id: 'yt-convention-1',
    youtubeId: 'MO_CFzNjgZM',
    title: 'Mount Sinai Convention — Day 1',
    speaker: 'Rev. Dr. David M. Thomas',
    date: 'Holy Convocation',
    duration: '3:31:00',
    thumbnail: 'https://i.ytimg.com/vi/MO_CFzNjgZM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=MO_CFzNjgZM',
    description: 'Opening session of the Annual Holy Convocation with congregational worship and an uncompromising sermon from God’s Word.'
  },
  {
    id: 'yt-convention-2',
    youtubeId: 'Ix6vnoCeFHI',
    title: 'Mount Sinai Convention — Day 2',
    speaker: 'Pastoral Council',
    date: 'Holy Convocation',
    duration: '3:40:40',
    thumbnail: 'https://i.ytimg.com/vi/Ix6vnoCeFHI/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=Ix6vnoCeFHI',
    description: 'Powerful evening of spiritual breakthrough, choir worship, and intercessory prayer for all attendees.'
  },
  {
    id: 'yt-convention-3',
    youtubeId: '8eegchN8RfQ',
    title: 'Mount Sinai Convention — Day 3',
    speaker: 'Rev. Dr. David M. Thomas',
    date: 'Holy Convocation',
    duration: '3:58:53',
    thumbnail: 'https://i.ytimg.com/vi/8eegchN8RfQ/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=8eegchN8RfQ',
    description: 'The climactic finale service of our Annual Convention with family blessings and Holy Spirit empowerment.'
  },
  {
    id: 'yt-ladies-live',
    youtubeId: '98j0psihWZ0',
    title: "Ladies' Convention — Live Broadcast",
    speaker: "Women's Ministry",
    date: "Special Service",
    duration: '3:29:34',
    thumbnail: 'https://i.ytimg.com/vi/98j0psihWZ0/hqdefault.jpg',
    url: 'https://www.youtube.com/live/98j0psihWZ0?si=Tqc5rNuMt27XgHAH',
    description: 'Inspiring messages of faith and devotion from our anointed annual gathering of Christian women.'
  }
];

export const socialMediaChannels = [
  {
    name: 'YouTube Channel',
    platform: 'youtube',
    handle: '@mountsinaicog',
    url: siteConfig.social.youtube,
    description: 'Watch live-streamed Sunday services, recorded sermon archives, and worship broadcasts.',
    actionText: 'Subscribe & Watch'
  },
  {
    name: 'Facebook Community',
    platform: 'facebook',
    handle: 'Mount Sinai Church of God',
    url: siteConfig.social.facebook,
    description: 'Stay connected with daily devotionals, live church updates, event notices, and prayer requests.',
    actionText: 'Follow on Facebook'
  },
  {
    name: 'Instagram',
    platform: 'instagram',
    handle: '@mountsinaicog',
    url: siteConfig.social.instagram,
    description: 'Weekly scripture graphics, event photo highlights, youth fellowship stories, and inspiration.',
    actionText: 'Follow on Instagram'
  },
  {
    name: 'X (Twitter)',
    platform: 'twitter',
    handle: '@mountsinaicog',
    url: siteConfig.social.twitter,
    description: 'Quick ministry updates, scripture reminders, and encouraging quotes from Sunday sermons.',
    actionText: 'Follow on X'
  },
  {
    name: 'LinkedIn Network',
    platform: 'linkedin',
    handle: 'Mount Sinai Church of God',
    url: siteConfig.social.linkedin,
    description: 'Community leadership connections, ministry opportunities, and nonprofit outreach partnerships.',
    actionText: 'Connect on LinkedIn'
  }
];
