import type { EventItem } from '../types';
import praiseWorshipImg from '../assets/images/services/praise-and-worship.png';
import vbsImg from '../assets/images/gallery/gallery-8.jpg';
import outreachImg from '../assets/images/gallery/gallery-5.jpg';
import picnicImg from '../assets/images/gallery/gallery-12.jpg';
import fastingImg from '../assets/images/services/fasting-prayer.jpg';
import intercessoryImg from '../assets/images/services/intercessory-prayer.jpg';

export const eventsData: EventItem[] = [
  // 1. Weekly Schedule
  {
    id: 'weekly-church-schedule',
    slug: 'weekly-schedule',
    title: 'Weekly Worship & Prayer Schedule',
    date: 'Every Sunday & Wednesday',
    time: 'Sunday: 9:00 AM & 9:50 AM | Wednesday: 7:00 PM',
    location: 'Main Church Sanctuary',
    category: 'Weekly Schedule',
    featured: true,
    image: praiseWorshipImg,
    description: 'Our regular weekly rhythm of worship, Sunday School for all ages, corporate praise, preaching, and mid-week intercessory prayer.',
    fullDetails: `
Our weekly schedule is the spiritual backbone of Mount Sinai Church of God:
- **Sunday School (9:00 AM – 9:50 AM):** Foundational Bible classes for toddlers, youth, and adults.
- **Sunday Celebration Worship (9:50 AM – 12:00 PM):** Vibrant congregational praise, heartfelt prayer, and biblical sermon exposition.
- **Wednesday Corporate Intercession (7:00 PM – 8:30 PM):** Gathering in prayer for family needs, spiritual revival, the sick, and missions.
- **Fellowship & Refreshments:** Every Sunday immediately following the morning service.
    `
  },

  // 2. VBS - Vacation Bible School
  {
    id: 'vbs-vacation-bible-school',
    slug: 'vbs-vacation-bible-school',
    title: 'VBS — Vacation Bible School 2026',
    date: 'Summer Session (July 14 – 18)',
    time: '9:30 AM – 1:00 PM Daily',
    location: 'Mount Sinai Fellowship Hall & Classrooms',
    category: 'VBS - Vacation Bible School',
    featured: true,
    image: vbsImg,
    description: 'An exciting, action-packed week of interactive Bible stories, fun crafts, memorable worship songs, and games for kids ages 4–14!',
    fullDetails: `
Vacation Bible School (VBS) is one of the most anticipated highlights of our church calendar! 
Children and youth will embark on an unforgettable adventure discovering God's unfailing love, learning foundational scripture verses, and forming joyful friendships.
- Free registration for all community children
- Nutritious daily snacks and lunch provided
- Dedicated, background-checked teachers and youth counselors
- Friday graduation showcase and family celebration luncheon!
    `
  },

  // 3. Outreach
  {
    id: 'community-outreach-ministry',
    slug: 'community-outreach',
    title: 'Community Blessing & Compassion Outreach',
    date: 'Last Saturday of Every Month',
    time: '10:00 AM – 2:00 PM',
    location: 'Community Center & Neighborhood Routes',
    category: 'Outreach',
    featured: true,
    image: outreachImg,
    description: 'Extending the hands and heart of Jesus Christ to local families through food distribution, prayer visitation, and benevolence.',
    fullDetails: `
True faith is active in love. Our Outreach Ministry mobilizes believers to serve outside the walls of the sanctuary:
- Distribution of non-perishable food baskets and essential supplies
- Visiting the elderly, shut-ins, and local care facilities
- Street prayer stations offering encouragement and Gospel tracts
- Partnerships with local shelters and family support agencies
Volunteer with us or donate non-perishable goods to support this vital work!
    `
  },

  // 4. Picnic Church
  {
    id: 'annual-church-family-picnic',
    slug: 'picnic-church',
    title: 'Annual Church Family Picnic & Outdoor Fellowship',
    date: 'Saturday, August 22, 2026',
    time: '11:00 AM – 4:30 PM',
    location: 'Riverside Community Park & Pavilion',
    category: 'Church Picnic',
    featured: true,
    image: picnicImg,
    description: 'A joyous summer day of outdoor worship, barbecue feast, children’s bounce houses, volleyball tournaments, and family fellowship.',
    fullDetails: `
Join the entire Mount Sinai Church of God family for our Annual Church Picnic! 
Come celebrate the joy of the Lord outdoors in the beauty of creation:
- Delicious catered barbecue, grilled specialties, and potluck desserts
- Outdoor acoustic devotional and worship in the park
- Team games: Tug-of-war, sack races, volleyball, and soccer
- Fun activities, face painting, and prizes for all children
All visitors, friends, neighbors, and extended family are warmly invited to attend!
    `
  },

  // Additional Prayer Services
  {
    id: 'monthly-fasting-prayer',
    slug: 'monthly-fasting-prayer',
    title: 'Monthly Fasting & Prayer Consecration',
    date: 'First Week of Every Month',
    time: '6:30 PM - 8:30 PM',
    location: 'Main Sanctuary',
    category: 'Weekly Schedule',
    featured: false,
    image: fastingImg,
    description: 'Setting aside physical appetites to humble our hearts and seek divine breakthroughs and spiritual renewal.',
    fullDetails: 'Join us at the start of each month as we consecrate our hearts to God in unified prayer and fasting.'
  },
  {
    id: 'midweek-intercessory-prayer',
    slug: 'midweek-intercession',
    title: 'Wednesday Corporate Intercessory Prayer',
    date: 'Every Wednesday',
    time: '7:00 PM - 8:30 PM',
    location: 'Fellowship Hall',
    category: 'Weekly Schedule',
    featured: false,
    image: intercessoryImg,
    description: 'Mid-week intercession standing in the gap for church families, sick, needy, missionaries, and national revival.',
    fullDetails: 'A dedicated, faith-filled hour and a half lifting up every prayer petition submitted to the church.'
  }
];
