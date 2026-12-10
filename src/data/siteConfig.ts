import type { SiteConfig } from '../types';

export const siteConfig: SiteConfig = {
  churchName: "Mount Sinai Church of God",
  tagline: "Inspiration, Unity, and A Journey of Belief Start with Us",
  subTagline: "A Place Of Prayer, Tradition, And Fellowship In Christ.",
  missionStatement: "Mount Sinai Church of God is a church that believes and preaches the unadulterated and uncompromising Word of God, and it is a place where the hurting, depressed, frustrated, and confused can find love, acceptance, help, hope, forgiveness, guidance, and encouragement.",
  visionStatement: "We are focused on ministering to the total person: Spiritually, Emotionally, Physically and Socially. This is a vibrant church that is totally committed to the commission of sharing the good news of Jesus to every people group.",
  contact: {
    address: "5313 Robin Rd, Garland, Texas 75043",
    phone: "+1 (469) 360-5735",
    email: "mathewthomas0810@yahoo.com",
    hours: "Office Hours: Mon - Fri: 9:00 AM - 5:00 PM | Sun Services: From 9:00 AM",
    mapsUrl: "https://maps.app.goo.gl/ezs2qoWE4wvXbHvN7"
  },
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com/@mountsinaicog",
    twitter: "https://x.com",
    linkedin: "https://linkedin.com"
  },
  donation: {
    url: "/donate",
    paypalUrl: "https://www.paypal.com/donate?business=give%40mountsinaicog.org&item_name=Mount+Sinai+Church+of+God+Ministry",
    accountName: "Mount Sinai Church of God",
    bankName: "First Community Church Ministries Bank",
    accountNumber: "XXXX-XXXX-8921",
    routingOrIfsc: "021000021",
    paypalOrZelle: "give@mountsinaicog.org",
    funds: [
      {
        id: "general",
        name: "1. General Fund",
        description: "Supports church operations, Sunday services, pastoral care, and sanctuary upkeep."
      },
      {
        id: "mission",
        name: "2. Mission Fund",
        description: "Dedicated to gospel evangelism, planting ministries, and reaching every people group."
      },
      {
        id: "relief",
        name: "3. Relief Fund",
        description: "Emergency community assistance, feeding the hungry, and benevolent aid for families in distress."
      }
    ]
  }
};
