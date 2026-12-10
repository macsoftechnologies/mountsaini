import React from 'react';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';
import { ContactForm } from '../../components/forms/ContactForm';
import { siteConfig } from '../../data/siteConfig';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ExternalLink
} from 'lucide-react';
import { 
  FacebookIcon, 
  InstagramIcon, 
  YouTubeIcon, 
  TwitterIcon, 
  LinkedInIcon 
} from '../../components/common/SocialIcons';

export const ContactPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Contact Us & Prayer Requests"
        description="Get in touch with Mount Sinai Church of God. Find directions, phone number, service schedules, or submit a confidential prayer request."
        canonical="https://mountsinaicog.org/contact"
      />

      <PageHero
        title="Contact Us & Prayer Requests"
        subtitle="Whether you have a question, wish to visit, or need heartfelt prayer, we are here to walk with you."
        badge="Connect With Us"
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-16 lg:py-24 bg-church-cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Church Info, Services, Maps */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-church-gold font-semibold">
                  We'd Love to Hear From You
                </span>
                <h2 className="text-3xl font-serif font-bold text-church-navy">
                  Visit the Sanctuary
                </h2>
                <p className="text-sm text-church-text-muted leading-relaxed">
                  Our church doors are open to everyone seeking God, restoration, and genuine Christian fellowship.
                </p>
              </div>

              {/* Information Cards */}
              <div className="space-y-4">
                {/* Location */}
                <div id="location" className="p-5 rounded-2xl bg-white border border-church-cream-warm shadow-soft flex items-start space-x-4 scroll-mt-24">
                  <div className="w-10 h-10 rounded-xl bg-church-gold-100 flex items-center justify-center text-church-navy shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-church-gold-700" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif font-semibold text-base text-church-navy">Our Sanctuary Address</h3>
                    <p className="text-xs sm:text-sm text-church-text-muted">{siteConfig.contact.address}</p>
                    <a
                      href={siteConfig.contact.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs font-semibold text-church-gold hover:underline pt-1"
                    >
                      <span>Get Directions on Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="p-5 rounded-2xl bg-white border border-church-cream-warm shadow-soft flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-church-gold-100 flex items-center justify-center text-church-navy shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-church-gold-700" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif font-semibold text-base text-church-navy">Phone & Inquiries</h3>
                    <p className="text-xs sm:text-sm text-church-text-muted">{siteConfig.contact.phone}</p>
                    <p className="text-xs text-church-text-light">{siteConfig.contact.hours}</p>
                  </div>
                </div>

                <div id="email" className="p-5 rounded-2xl bg-white border border-church-cream-warm shadow-soft flex items-start space-x-4 scroll-mt-24">
                  <div className="w-10 h-10 rounded-xl bg-church-gold-100 flex items-center justify-center text-church-navy shrink-0 mt-0.5">
                    <Mail className="w-5 h-5 text-church-gold-700" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif font-semibold text-base text-church-navy">Email Us</h3>
                    <a href={`mailto:${siteConfig.contact.email}`} className="text-xs sm:text-sm text-church-navy hover:text-church-gold transition-colors font-medium">
                      {siteConfig.contact.email}
                    </a>
                    <p className="text-xs text-church-text-light">We typically reply within 24–48 hours</p>
                  </div>
                </div>

                {/* Service Hours Card */}
                <div className="p-5 rounded-2xl bg-white border border-church-cream-warm shadow-soft flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-church-navy text-church-gold flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif font-semibold text-base text-church-navy">Regular Services</h3>
                    <ul className="text-xs text-church-text-muted space-y-1 pt-1">
                      <li>• <strong>Sunday School:</strong> 9:00 AM – 9:50 AM</li>
                      <li>• <strong>Sunday Worship:</strong> 9:50 AM – 12:00 PM</li>
                      <li>• <strong>Wednesday Prayer:</strong> 7:00 PM – 8:30 PM</li>
                      <li>• <strong>Fasting Prayer:</strong> First Week of the Month</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Social Media Strip */}
              <div className="pt-2">
                <p className="text-xs font-semibold text-church-navy uppercase tracking-wider mb-3">
                  Connect on Social Media
                </p>
                <div className="flex items-center space-x-3">
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white border border-church-cream-warm text-church-navy hover:bg-church-gold hover:text-church-navy flex items-center justify-center shadow-soft transition-all"
                    aria-label="Facebook"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white border border-church-cream-warm text-church-navy hover:bg-church-gold hover:text-church-navy flex items-center justify-center shadow-soft transition-all"
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white border border-church-cream-warm text-church-navy hover:bg-church-gold hover:text-church-navy flex items-center justify-center shadow-soft transition-all"
                    aria-label="YouTube"
                  >
                    <YouTubeIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white border border-church-cream-warm text-church-navy hover:bg-church-gold hover:text-church-navy flex items-center justify-center shadow-soft transition-all"
                    aria-label="Twitter / X"
                  >
                    <TwitterIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white border border-church-cream-warm text-church-navy hover:bg-church-gold hover:text-church-navy flex items-center justify-center shadow-soft transition-all"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Contact & Prayer Request Form */}
            <div id="prayer-request" className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};
