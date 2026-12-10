import type { GalleryImage } from '../types';

import praiseWorshipImg from '../assets/images/gallery/praise-and-worship.png';
import g2 from '../assets/images/gallery/gallery-2.jpg';
import g3 from '../assets/images/gallery/gallery-3.jpg';
import g4 from '../assets/images/gallery/gallery-4.jpg';
import g5 from '../assets/images/gallery/gallery-5.jpg';
import g6 from '../assets/images/gallery/gallery-6.jpg';
import g7 from '../assets/images/gallery/gallery-7.jpg';
import g8 from '../assets/images/gallery/gallery-8.jpg';
import g9 from '../assets/images/gallery/gallery-9.jpg';
import g10 from '../assets/images/gallery/gallery-10.jpg';
import g11 from '../assets/images/gallery/gallery-11.jpg';
import g12 from '../assets/images/gallery/gallery-12.jpg';
import homeBannerImg from '../assets/images/gallery/Homebanner.png';
import image01Img from '../assets/images/gallery/image-01.png';
import image02Img from '../assets/images/gallery/image-02.png';
import image03Img from '../assets/images/gallery/image-03.png';
import johnsonZechariahImg from '../assets/images/gallery/Johnson_Zechariah.jpeg';
import image04Img from '../assets/images/gallery/image-04.jpeg';
import image05Img from '../assets/images/gallery/image-05.jpeg';

export const galleryData: GalleryImage[] = [
  {
    id: 'g-1',
    title: 'Praise & Worship Ministry',
    description: 'Mount Sinai Church of God praise and worship team leading the congregation in joyful song, prayer, and adoration.',
    category: 'worship',
    src: praiseWorshipImg,
    alt: 'Mount Sinai Church of God Praise & Worship choir ministering during Sunday worship'
  },
  {
    id: 'g-2',
    title: 'Youth Fellowship Gathering',
    description: 'Young people connecting in faith, praise, and Christian friendship.',
    category: 'youth',
    src: g2,
    alt: 'Youth fellowship at Mount Sinai Church of God'
  },
  {
    id: 'g-3',
    title: 'Sanctuary Praise Service',
    description: 'Special weekend service filled with heartfelt song and devotion.',
    category: 'worship',
    src: g3,
    alt: 'Sanctuary praise and prayer meeting'
  },
  {
    id: 'g-4',
    title: 'Intercessory Prayer Night',
    description: 'Seeking God’s presence and divine peace in unified prayer.',
    category: 'fellowship',
    src: g4,
    alt: 'Prayer meeting fellowship'
  },
  {
    id: 'g-5',
    title: 'Community Blessing & Fellowship',
    description: 'Sharing God’s love across generations after Sunday worship.',
    category: 'fellowship',
    src: g5,
    alt: 'Community fellowship and conversation'
  },
  {
    id: 'g-6',
    title: 'Annual Church Anniversary & Event',
    description: 'Celebrating milestones and the Lord’s faithfulness to our family.',
    category: 'events',
    src: g6,
    alt: 'Mount Sinai Church event gathering'
  },
  {
    id: 'g-7',
    title: 'Youth Bible Study & Discussion',
    description: 'Deep diving into scripture and real-world Christian discipleship.',
    category: 'youth',
    src: g7,
    alt: 'Youth Bible study session'
  },
  {
    id: 'g-8',
    title: 'Sunday School Children Ministry',
    description: 'Nurturing young hearts in the foundational stories of Christ.',
    category: 'youth',
    src: g8,
    alt: 'Children ministry at Sunday School'
  },
  {
    id: 'g-9',
    title: 'Ladies Fellowship & Prayer Circle',
    description: 'Sisters gathering to encourage and lift one another in prayer.',
    category: 'fellowship',
    src: g9,
    alt: 'Ladies fellowship gathering'
  },
  {
    id: 'g-10',
    title: 'Ministry Team Dedication',
    description: 'Church leaders and servants united in dedication to God’s calling.',
    category: 'events',
    src: g10,
    alt: 'Church leadership and ministry team'
  },
  {
    id: 'g-11',
    title: 'Choir & Musical Worship',
    description: 'Vibrant musical ministry inspiring praise during Lord’s Day worship.',
    category: 'worship',
    src: g11,
    alt: 'Worship music team ministering'
  },
  {
    id: 'g-12',
    title: 'Church Family Joyful Gathering',
    description: 'Believers bound by love, unity, and shared faith in Jesus Christ.',
    category: 'fellowship',
    src: g12,
    alt: 'Mount Sinai Church of God family gathering'
  },
  {
    id: 'g-13',
    title: 'Mount Sinai Church Sanctuary',
    description: 'Our church home and sanctuary welcoming believers for weekly worship and fellowship.',
    category: 'worship',
    src: homeBannerImg,
    alt: 'Mount Sinai Church of God sanctuary exterior'
  },
  {
    id: 'g-14',
    title: 'Sunday Fellowship Group',
    description: 'Church members and families gathered together in Christian love and fellowship.',
    category: 'fellowship',
    src: image01Img,
    alt: 'Mount Sinai Church of God members group photo'
  },
  {
    id: 'g-15',
    title: 'Sanctuary Pulpit Ministry',
    description: 'Leading the congregation in worship, Scripture reading, and prayer.',
    category: 'worship',
    src: image02Img,
    alt: 'Sanctuary pulpit ministry at Mount Sinai Church of God'
  },
  {
    id: 'g-16',
    title: 'Community Fellowship & Hospitality',
    description: 'Warm moments of fellowship, food, and encouragement after service.',
    category: 'fellowship',
    src: image03Img,
    alt: 'Church community fellowship gathering'
  },
  {
    id: 'g-17',
    title: 'Pastor Johnson Zechariah',
    description: 'Shepherding the congregation in faith, sound doctrine, and dedicated service.',
    category: 'events',
    src: johnsonZechariahImg,
    alt: 'Pastor Johnson Zechariah portrait'
  },
  {
    id: 'g-18',
    title: 'Special Church Celebration',
    description: 'Joyful moments shared together during special church gatherings and events.',
    category: 'events',
    src: image04Img,
    alt: 'Mount Sinai Church of God special event portrait'
  },
  {
    id: 'g-19',
    title: 'Ministry & Community Outreach',
    description: 'Dedicated servants representing Mount Sinai Church of God in the community.',
    category: 'fellowship',
    src: image05Img,
    alt: 'Mount Sinai Church of God member outdoor portrait'
  }
];
