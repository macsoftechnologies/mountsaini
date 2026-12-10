import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Heart
} from 'lucide-react';
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
  TwitterIcon,
  LinkedInIcon
} from '../common/SocialIcons';
import { siteConfig } from '../../data/siteConfig';
import { footerNavigation } from '../../data/navigation';
import { Container } from '../common/Container';
import churchLogo from '../../assets/images/church-logo.jpg';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-church-slate-dark text-slate-300 relative overflow-hidden pt-16 pb-12 border-t border-church-slate">
      {/* Decorative background cross glow */}
      <div
        className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-church-gold/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Main Church Identity & Mission */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="inline-flex items-center space-x-3.5 group">
              <div className="w-12 h-12 rounded-xl bg-white shadow-soft flex items-center justify-center p-1.5 group-hover:scale-105 transition-all border border-church-gold/40 flex-shrink-0 overflow-hidden">
                <img
                  src={churchLogo}
                  alt="Mount Sinai Church of God Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl text-white tracking-tight group-hover:text-church-gold transition-colors">
                  Mount Sinai Church of God
                </span>
                <span className="text-xs font-semibold tracking-wider text-church-gold uppercase">
                  A Place of Prayer, Tradition & Fellowship
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-300/90 leading-relaxed">
              {siteConfig.missionStatement}
            </p>

            <p className="text-xs text-slate-400 italic">
              {siteConfig.visionStatement}
            </p>

            {/* Social Media Links */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-church-gold hover:text-church-navy text-slate-200 flex items-center justify-center transition-all"
                aria-label="Follow us on Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-church-gold hover:text-church-navy text-slate-200 flex items-center justify-center transition-all"
                aria-label="Follow us on Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-church-gold hover:text-church-navy text-slate-200 flex items-center justify-center transition-all"
                aria-label="Subscribe to our YouTube Channel"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-church-gold hover:text-church-navy text-slate-200 flex items-center justify-center transition-all"
                aria-label="Follow us on X (Twitter)"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-church-gold hover:text-church-navy text-slate-200 flex items-center justify-center transition-all"
                aria-label="Connect with us on LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-serif font-semibold text-white tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.home.map((item) => (
                <li key={item.title}>
                  <Link
                    to={item.href}
                    className="text-slate-300 hover:text-church-gold transition-colors block py-0.5"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              {/* <li>
                <Link
                  to="/donate"
                  className="text-church-gold font-medium hover:underline inline-flex items-center gap-1.5 py-0.5"
                >
                  <Heart className="w-3.5 h-3.5" />
                  <span>Donate / Give</span>
                </Link>
              </li> */}
            </ul>
          </div>

          {/* About Us Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-serif font-semibold text-white tracking-wide">
              About Us
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.about.map((item) => (
                <li key={item.title}>
                  <Link
                    to={item.href}
                    className="text-slate-300 hover:text-church-gold transition-colors block py-0.5"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Service Times Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-base font-serif font-semibold text-white tracking-wide">
              Service Schedule
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-church-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">Sunday Worship</p>
                  <p className="text-xs text-slate-400">Sunday School: 9:00 AM</p>
                  <p className="text-xs text-slate-400">Worship: 9:50 AM – 12:00 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-church-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">Wednesday Intercession</p>
                  <p className="text-xs text-slate-400">7:00 PM – 8:30 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-church-gold shrink-0 mt-0.5" />
                <span className="text-xs">{siteConfig.contact.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Mount Sinai Church of God. All rights reserved.</p>

          <div className="flex items-center space-x-4 flex-wrap justify-center">
            {footerNavigation.legal.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="hover:text-church-gold transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};
