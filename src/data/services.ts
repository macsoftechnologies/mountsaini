import type { ServiceItem } from '../types';
import praiseWorshipImg from '../assets/images/services/praise-and-worship.png';
import ladiesPrayerImg from '../assets/images/services/ladies-prayer.jpg';
import intercessoryPrayerImg from '../assets/images/services/intercessory-prayer.jpg';
import youthMeetingImg from '../assets/images/services/youth-meeting.jpg';
import fastingPrayerImg from '../assets/images/services/fasting-prayer.jpg';

export const servicesData: ServiceItem[] = [
  {
    id: 'sunday-worship',
    title: 'Sunday Worship & Praise',
    schedule: 'Every Sunday (9:50 AM – 12:00 PM)',
    time: '9:50 AM – 12:00 PM',
    description: 'Vibrant praise, anointed choir and musical ministry, fervent corporate prayer, and uncompromised Gospel preaching.',
    image: praiseWorshipImg,
    frequency: 'Weekly',
    category: 'worship'
  },
  {
    id: 'ladies-prayer',
    title: 'Ladies Prayer',
    schedule: 'Once a Month ( Saturday )',
    time: 'Morning Session',
    description: 'A dedicated time of fellowship, heartfelt intercession, and spiritual encouragement for sisters and mothers walking together in Christ.',
    image: ladiesPrayerImg,
    frequency: 'Monthly',
    category: 'prayer'
  },
  {
    id: 'intercessory-prayer',
    title: 'Intercessory Prayer',
    schedule: '7:00 PM - 8:30 PM Wednesday',
    time: '7:00 PM - 8:30 PM',
    description: 'Mid-week prayer meeting standing in the gap for our families, church congregation, community needs, and nations worldwide.',
    image: intercessoryPrayerImg,
    frequency: 'Weekly',
    category: 'prayer'
  },
  {
    id: 'youth-meeting',
    title: 'Youth Meeting',
    schedule: 'Once a Month ( Saturday )',
    time: 'Evening Fellowship',
    description: 'Empowering children and youth through scripture study, praise, discussions on practical faith, and uplifting community fellowship.',
    image: youthMeetingImg,
    frequency: 'Monthly',
    category: 'youth'
  },
  {
    id: 'fasting-prayer',
    title: 'Fasting Prayer Meeting',
    schedule: 'First Week of the Month',
    time: 'Consecration Service',
    description: 'Consecrating our hearts through communal fasting, seeking divine renewal, spiritual breakthroughs, and guidance for each coming month.',
    image: fastingPrayerImg,
    frequency: 'Monthly',
    category: 'prayer'
  }
];

export const sundaySchedule = [
  {
    id: 'sunday-school',
    title: 'Sunday School',
    time: '9:00 AM – 9:50 AM',
    audience: 'All Age Groups & Children',
    description: 'Engaging, Bible-centered curriculum grounded in God’s Word for foundational growth.'
  },
  {
    id: 'sunday-worship',
    title: 'Sunday Worship Service',
    time: '9:50 AM – 12:00 PM',
    audience: 'Entire Church Family',
    description: 'Vibrant praise, corporate worship, prayer, and inspiring exposition of Holy Scripture.',
    image: praiseWorshipImg
  },
  {
    id: 'sunday-fellowship',
    title: 'Fellowship & Refreshments',
    time: '12:00 PM Onwards',
    audience: 'All Are Welcome',
    description: 'Warm hospitality, brotherly connection, and welcoming first-time visitors.'
  }
];
