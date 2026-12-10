import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { GalleryImage } from '../../types';

interface GalleryCardProps {
  image: GalleryImage;
  onClick: () => void;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({ image, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-church-cream-warm shadow-soft hover:shadow-elevated transition-all border border-church-cream-warm"
    >
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Gradient overlay visible on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-church-navy-950/80 via-church-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
        <span className="text-xs uppercase tracking-wider text-church-gold font-medium mb-1">
          {image.category}
        </span>
        <h3 className="text-base font-serif font-semibold text-white leading-tight">
          {image.title}
        </h3>
        {image.description && (
          <p className="text-xs text-slate-200 mt-1 line-clamp-2">{image.description}</p>
        )}
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
          <Maximize2 className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
};
