import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { Container } from '../../components/common/Container';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { eventsData } from '../../data/events';
import { Calendar, Clock, MapPin, ArrowLeft, Share2, CheckCircle2 } from 'lucide-react';

export const EventDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [rsvpDone, setRsvpDone] = useState(false);

  const event = eventsData.find((e) => e.slug === slug);

  if (!event) {
    return (
      <div className="py-32 bg-church-cream text-center">
        <Container>
          <h2 className="text-2xl font-serif font-bold text-church-navy mb-4">
            Event Not Found
          </h2>
          <p className="text-sm text-church-text-muted mb-6">
            The event you are looking for does not exist or has concluded.
          </p>
          <Button to="/events" variant="primary">
            Back to All Events
          </Button>
        </Container>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Event link copied to clipboard!');
    }
  };

  return (
    <>
      <SEO
        title={event.title}
        description={event.description}
        canonical={`https://mountsinaicog.org/events/${event.slug}`}
      />

      <article className="pt-28 pb-20 bg-church-cream">
        <Container>
          {/* Breadcrumbs & Back Link */}
          <div className="flex items-center justify-between mb-8">
            <Breadcrumbs
              items={[
                { label: 'Events', to: '/events' },
                { label: event.title }
              ]}
            />

            <Link
              to="/events"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-church-navy hover:text-church-gold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Events</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Details Column */}
            <div className="lg:col-span-8 space-y-8">
              {/* Event Image */}
              <div className="rounded-3xl overflow-hidden shadow-elevated aspect-[16/9] bg-church-cream-warm border border-church-cream-warm">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title & Category */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Badge variant="gold">{event.category}</Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-church-navy tracking-tight leading-tight">
                  {event.title}
                </h1>

                <p className="text-base sm:text-lg text-church-text-muted leading-relaxed">
                  {event.description}
                </p>
              </div>

              {/* Full Description & Scripture */}
              <div className="prose prose-slate max-w-none pt-4 border-t border-church-cream-warm space-y-4 text-church-navy-900 leading-relaxed text-sm sm:text-base">
                <h3 className="text-xl font-serif font-semibold text-church-navy">
                  What to Expect
                </h3>
                <p>{event.fullDetails || event.description}</p>
                <p>
                  At Mount Sinai Church of God, we believe that gathering as a family in Christ provides mutual encouragement, spiritual growth, and an opportunity to experience the moving of the Holy Spirit. Whether you are a lifelong believer or visiting for the first time, you are deeply welcome in this service.
                </p>
              </div>
            </div>

            {/* Sidebar with Info & RSVP */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-church-cream-warm shadow-soft space-y-6 sticky top-28">
                <h3 className="text-xl font-serif font-bold text-church-navy border-b border-church-cream-warm pb-4">
                  Event Information
                </h3>

                <div className="space-y-4 text-sm text-church-text-muted">
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-church-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-church-navy">Date</p>
                      <p>{event.date}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-church-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-church-navy">Time</p>
                      <p>{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-church-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-church-navy">Location</p>
                      <p>{event.location}</p>
                    </div>
                  </div>
                </div>

                {/* RSVP / Attend Button */}
                <div className="pt-4 border-t border-church-cream-warm space-y-3">
                  {rsvpDone ? (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span>Thank you! We have marked your intent to attend.</span>
                    </div>
                  ) : (
                    <Button
                      variant="gold"
                      size="md"
                      className="w-full justify-center shadow-gold font-semibold"
                      onClick={() => setRsvpDone(true)}
                    >
                      Plan to Attend / RSVP
                    </Button>
                  )}

                  <button
                    onClick={handleShare}
                    className="w-full py-2.5 px-4 rounded-full border border-church-cream-warm text-xs font-semibold text-church-navy hover:bg-church-cream-warm transition-colors flex items-center justify-center space-x-2"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share Event</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
};
