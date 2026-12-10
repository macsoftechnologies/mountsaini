import type { BlogPost } from '../types';
import banner1 from '../assets/images/hero/banner1.jpg';
import banner2 from '../assets/images/hero/banner2.jpg';
import fastingImg from '../assets/images/services/fasting-prayer.jpg';
import youthImg from '../assets/images/services/youth-meeting.jpg';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'power-of-uncompromising-word-of-god',
    title: 'Standing Firm on the Uncompromising Word of God',
    excerpt: 'In a rapidly changing world, how do believers remain rooted in biblical truth and find enduring hope, peace, and spiritual strength?',
    content: `
At Mount Sinai Church of God, our foundational conviction is simple yet profound: God’s Word is alive, authoritative, and unchanging. 

### Why Truth Matters in Modern Times
Today, society faces unprecedented shifts in culture, morality, and philosophies. People are often searching for guidance in transient trends that offer temporary relief but no lasting peace. The Holy Scriptures remind us: *"Heaven and earth will pass away, but my words will never pass away."* (Matthew 24:35).

When we anchor our lives on the truths of Scripture:
1. **We Gain Divine Direction:** Psalm 119:105 tells us that God’s Word is a lamp unto our feet and a light unto our path.
2. **We Experience Spiritual Freedom:** Jesus said, *"You will know the truth, and the truth will set you free."* (John 8:32).
3. **We Find Comfort in Times of Trial:** The Word assures us that God is our refuge and strength, an ever-present help in trouble.

### Ministering to the Total Person
Believing the Word is not merely an intellectual assent; it transforms every dimension of who we are:
- **Spiritually:** Reconciling our hearts to God through grace and repentance.
- **Emotionally:** Replacing anxiety and despair with Christ’s surpassing peace.
- **Physically & Socially:** Loving our neighbors, caring for those in distress, and building a community of genuine fellowship.

Let us commit anew to opening our Bibles daily, listening for the quiet prompting of the Holy Spirit, and walking in joyful obedience to Christ.
    `,
    date: 'February 28, 2026',
    author: {
      name: 'Pastoral Ministry Team',
      role: 'Pastoral Leadership'
    },
    category: 'Spiritual Growth',
    readTime: '4 min read',
    image: banner1,
    featured: true
  },
  {
    id: '2',
    slug: 'finding-hope-for-the-hurting-and-weary',
    title: 'A Sanctuary of Love: Hope for the Hurting & Weary',
    excerpt: 'Church is not a museum for saints, but a hospital for souls where the brokenhearted discover forgiveness, acceptance, and healing.',
    content: `
Life can bring sudden storms — grief, relational strain, financial uncertainty, loneliness, and discouragement. If you have arrived at a place of weariness, hear this assurance: you are not forgotten.

### Come As You Are
Mount Sinai Church of God exists to be a refuge for those who are struggling. Our mission statement affirms that this is a place where:
- The **hurting** can find gentle love.
- The **frustrated** can receive patient guidance.
- The **confused** can gain divine clarity.
- The **seeking** can taste the unfailing grace of Jesus Christ.

### The Invitation of the Savior
Jesus extended the warmest invitation in history:
> *"Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls."* (Matthew 11:28-29)

No matter what season of life you currently find yourself in, our doors and our hearts are wide open to you. Join us this Wednesday or Sunday and let our community pray with you.
    `,
    date: 'February 15, 2026',
    author: {
      name: 'Care & Counseling Team',
      role: 'Family & Care Ministry'
    },
    category: 'Encouragement',
    readTime: '3 min read',
    image: banner2,
    featured: false
  },
  {
    id: '3',
    slug: 'spiritual-breakthrough-through-fasting-and-prayer',
    title: 'The Discipline of Fasting: Deepening Our Hunger for God',
    excerpt: 'Discover why setting aside our physical appetites sharpens our spiritual senses and brings renewed intimacy with our Heavenly Father.',
    content: `
At Mount Sinai Church of God, we observe monthly fasting and prayer during the first week of every month. Why is this practice so central to our community life?

### Aligning Our Desires
Fasting is not a method to twist God's arm or earn merit; rather, it is a spiritual discipline that aligns our hearts with His heartbeat:
- **Detoxifying from Worldly Distractions:** Putting aside secular noise to hear the gentle voice of the Holy Spirit.
- **Deepening Humility:** Reminding ourselves that we do not live by bread alone, but by every word that proceeds from the mouth of God.
- **Interceding with Urgency:** Joining our faith together for family members, healing for the sick, and salvation for our communities.

When we combine fasting with earnest prayer, spiritual clarity follows. We invite you to join us in our next monthly fasting service!
    `,
    date: 'January 29, 2026',
    author: {
      name: 'Prayer Ministry',
      role: 'Intercessory Team'
    },
    category: 'Prayer & Faith',
    readTime: '5 min read',
    image: fastingImg,
    featured: false
  },
  {
    id: '4',
    slug: 'raising-the-next-generation-in-faith',
    title: 'Empowering Youth & Children with Unshakeable Faith',
    excerpt: 'Investing in our young people today ensures a vibrant, courageous, Christ-centered church for generations to come.',
    content: `
Our children and youth live in an era of unprecedented information, social media influence, and cultural complexity. How do we equip them to thrive spiritually?

### Intentional Discipleship
Our monthly youth meetings and weekly Sunday School programs are designed to:
- **Create Safe Fellowship:** A welcoming environment where young people can be authentic, ask hard questions, and feel valued.
- **Provide Sound Biblical Foundations:** Moving beyond shallow entertainment to impart doctrinal truth and practical Christian ethics.
- **Cultivate Servant Leadership:** Giving young men and women opportunities to lead worship, organize outreach, and serve in the sanctuary.

We are so grateful for our dedicated Sunday School teachers and youth mentors who pour love and prayers into every child each week.
    `,
    date: 'January 10, 2026',
    author: {
      name: 'Youth Ministry Team',
      role: 'NextGen Discipleship'
    },
    category: 'Youth Ministry',
    readTime: '4 min read',
    image: youthImg,
    featured: false
  }
];
