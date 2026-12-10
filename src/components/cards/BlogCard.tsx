import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import type { BlogPost } from '../../types';
import { Badge } from '../common/Badge';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, featured = false }) => {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={`group bg-white rounded-2xl overflow-hidden border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all flex flex-col h-full ${
        featured ? 'md:grid md:grid-cols-12 md:gap-6' : ''
      }`}
    >
      {/* Article Image */}
      <div className={`relative overflow-hidden bg-church-cream-warm ${
        featured ? 'md:col-span-6 aspect-[16/10] md:aspect-auto' : 'aspect-[16/10]'
      }`}>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="gold">{post.category}</Badge>
        </div>
      </div>

      {/* Article Content */}
      <div className={`p-6 flex flex-col flex-grow justify-between space-y-4 ${
        featured ? 'md:col-span-6 md:p-8' : ''
      }`}>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-xs text-church-text-muted">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-church-gold" />
              <span>{post.date}</span>
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-church-gold" />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h3 className={`font-serif font-semibold text-church-navy group-hover:text-church-navy-700 transition-colors leading-snug ${
            featured ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}>
            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>

          <p className="text-sm text-church-text-muted leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <div className="pt-3 border-t border-church-cream-warm flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-church-text-muted">
            <User className="w-3.5 h-3.5 text-church-gold" />
            <span>{post.author.name}</span>
          </div>

          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-church-navy group-hover:text-church-gold transition-colors"
          >
            <span>Read Article</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
