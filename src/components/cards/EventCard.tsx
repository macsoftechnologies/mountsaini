import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';
import type { EventItem } from '../../types';
import { Badge } from '../common/Badge';

interface EventCardProps {
  event: EventItem;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-2xl overflow-hidden border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all flex flex-col h-full"
    >
      {/* Event Image & Category */}
      <div className="relative aspect-[16/9] overflow-hidden bg-church-cream-warm">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="gold">{event.category}</Badge>
        </div>
      </div>

      {/* Details */}
      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-3">
          <h3 className="text-lg sm:text-xl font-serif font-semibold text-church-navy group-hover:text-church-navy-700 transition-colors line-clamp-2">
            <Link to={`/events/${event.slug}`}>{event.title}</Link>
          </h3>

          <div className="space-y-1.5 text-xs text-church-text-muted">
            <div className="flex items-center space-x-2">
              <Calendar className="w-3.5 h-3.5 text-church-gold shrink-0" />
              <span className="font-medium text-church-navy">{event.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-3.5 h-3.5 text-church-gold shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-3.5 h-3.5 text-church-gold shrink-0" />
              <span>{event.location}</span>
            </div>
          </div>

          <p className="text-sm text-church-text-muted line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        </div>

        <div className="pt-3 border-t border-church-cream-warm flex items-center justify-between">
          <Link
            to={`/events/${event.slug}`}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-church-navy group-hover:text-church-gold transition-colors"
          >
            <span>View Full Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
