import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../../types';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-2xl overflow-hidden border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all flex flex-col h-full"
    >
      {/* Image with zoom on hover */}
      <div className="relative aspect-[16/10] overflow-hidden bg-church-cream-warm">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-church-navy/85 backdrop-blur-md text-white border border-white/20">
            {service.frequency}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-serif font-semibold text-church-navy group-hover:text-church-navy-700 transition-colors">
            {service.title}
          </h3>

          <div className="flex items-center space-x-2 text-church-gold-700 text-xs font-medium font-sans">
            <Clock className="w-3.5 h-3.5 text-church-gold shrink-0" />
            <span className="font-semibold text-church-navy-900">{service.schedule}</span>
          </div>

          <p className="text-sm text-church-text-muted leading-relaxed pt-1">
            {service.description}
          </p>
        </div>

        <div className="pt-2 border-t border-church-cream-warm flex items-center justify-between">
          <Link
            to={`/events#${service.id}`}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-church-navy group-hover:text-church-gold transition-colors"
          >
            <span>Service Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
