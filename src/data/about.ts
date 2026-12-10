import type { LeadershipMember, MinistryOffering } from '../types';
import leader1Img from '../assets/images/gallery/gallery-10.jpg';
import leader2Img from '../assets/images/gallery/gallery-6.jpg';
import leader3Img from '../assets/images/gallery/gallery-2.jpg';

export const aboutContent = {
  title: "About Mount Sinai Church of God",
  heroSubtitle: "A vibrant, Christ-centered community grounded in the timeless Word of God, dedicated to loving people and transforming lives.",
  story: [
    "Mount Sinai Church of God was founded with a burning passion for the Gospel of Jesus Christ and a clear vision to minister to the total person: spiritually, emotionally, physically, and socially.",
    "Rooted in genuine prayer, steadfast devotion, and loving community fellowship, our church has stood as a beacon of hope and truth. We believe in preaching the unadulterated and uncompromising Word of God, never diluting its divine authority while extending grace to all.",
    "Over the years, God has built a multicultural, multigenerational family of believers who gather each week to celebrate His goodness, uphold one another in intercessory prayer, and share the good news of Jesus Christ with every people group."
  ],
  
  // Client Requirement: 3 pictures (names & title) for Leadership & Team
  leadership: [
    {
      name: "Rev. Dr. David M. Thomas",
      title: "Senior Pastor & Spiritual Overseer",
      role: "Senior Pastor",
      bio: "Anointed spiritual leader committed to preaching the uncompromising Word of God, shepherding the congregation with pastoral tenderness, and casting the vision for total-person ministry.",
      image: leader1Img
    },
    {
      name: "Pastor Samuel K. Abraham",
      title: "Associate Pastor of Prayer & Pastoral Care",
      role: "Associate Pastor",
      bio: "Fervent prayer warrior overseeing the weekly intercessory prayer meetings, monthly fasting gatherings, family counseling, and hospital visitation ministries.",
      image: leader2Img
    },
    {
      name: "Minister Grace E. Matthew",
      title: "Director of Discipleship & NextGen Ministries",
      role: "NextGen & Education Director",
      bio: "Passionate servant leader directing Sunday School, youth mentorship programs, Vacation Bible School (VBS), and Christian education across all generations.",
      image: leader3Img
    }
  ] as LeadershipMember[],

  // Client Requirement: What we are Available / offer (1. Christian counselling, 2. Intercessory prayer, 3. Mentorship, 4. Discipleship)
  offerings: [
    {
      id: "christian-counselling",
      title: "1. Christian Counselling",
      description: "Compassionate, confidential, and biblically sound guidance for individuals, married couples, and families walking through life's hardships, grief, or personal challenges.",
      details: [
        "Marriage & Pre-marital biblical counseling",
        "Personal grief, depression & anxiety care",
        "Spiritual direction grounded in Holy Scripture",
        "Completely confidential pastoral care sessions"
      ],
      icon: "counseling"
    },
    {
      id: "intercessory-prayer",
      title: "2. Intercessory Prayer",
      description: "Standing in the gap for your physical healing, family restoration, breakthrough, and spiritual protection through dedicated corporate and personal intercession.",
      details: [
        "Wednesday Corporate Intercessory Prayer (7:00 PM – 8:30 PM)",
        "Monthly Fasting & Prayer Consecration (First week of every month)",
        "24/7 Confidential prayer chain for urgent requests",
        "Personal laying on of hands and prayer for the sick"
      ],
      icon: "prayer"
    },
    {
      id: "mentorship",
      title: "3. Mentorship",
      description: "Personal, one-on-one and small group mentorship connecting mature men and women of God with young believers, youth, and emerging leaders.",
      details: [
        "Youth & young adult life-stage mentorship",
        "Men of Integrity & Women of Grace mentorship circles",
        "Career, academic, and spiritual development guidance",
        "Biblical life skills and Christian character coaching"
      ],
      icon: "mentorship"
    },
    {
      id: "discipleship",
      title: "4. Discipleship",
      description: "Systematic Bible teaching and spiritual formation designed to take believers from spiritual infancy to mature, fruitful Christian disciples of Jesus Christ.",
      details: [
        "Foundations of Faith for new believers",
        "In-depth verse-by-verse Sunday School classes",
        "Evangelism & ministry training programs",
        "Mid-week small group discipleship studies"
      ],
      icon: "discipleship"
    }
  ] as MinistryOffering[],

  // Client Requirement: Statement of Faith
  beliefs: [
    {
      topic: "The Holy Scriptures",
      summary: "We believe the Bible is the inspired, infallible, and authoritative Word of God, serving as the supreme rule of Christian faith, conduct, and divine truth."
    },
    {
      topic: "The Triune God",
      summary: "We believe in one God, eternally existent in three persons: the Father, the Son, and the Holy Spirit, equal in divine power and glory."
    },
    {
      topic: "The Deity & Resurrection of Jesus Christ",
      summary: "We believe in the virgin birth, sinless life, atoning death on the cross, bodily resurrection, and victorious second coming of our Lord Jesus Christ."
    },
    {
      topic: "Salvation Through Grace",
      summary: "We believe that salvation is the free gift of God received exclusively through repentance and faith in Jesus Christ, who shed His precious blood for the forgiveness of our sins."
    },
    {
      topic: "The Indwelling Holy Spirit",
      summary: "We believe in the baptism, guidance, and empowering work of the Holy Spirit who enables believers to live holy, victorious, and fruitful Christian lives."
    },
    {
      topic: "The Church & Great Commission",
      summary: "We believe the Church is the living body of Christ, commissioned to observe baptism, communion, care for the hurting, and proclaim the Gospel to every people group."
    }
  ],

  pillars: [
    {
      title: "The Living Word",
      description: "We hold the Holy Bible as our infallible standard of faith, conduct, and divine revelation."
    },
    {
      title: "Unceasing Prayer",
      description: "From weekly intercession to monthly fasting, prayer is the engine and heartbeat of our church family."
    },
    {
      title: "Caring Fellowship",
      description: "A sanctuary where the brokenhearted, weary, and seeking find unconditional acceptance, forgiveness, and healing."
    },
    {
      title: "Global Commission",
      description: "Active commitment to discipling all nations and expressing Christ’s compassion through practical service."
    }
  ]
};
