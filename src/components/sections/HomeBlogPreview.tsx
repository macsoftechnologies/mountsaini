import React from 'react';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '../../data/blog';
import { BlogCard } from '../cards/BlogCard';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';

export const HomeBlogPreview: React.FC = () => {
  // 3 latest blog posts
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <section className="py-20 lg:py-28 bg-church-cream-soft border-t border-church-cream-warm">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <AnimatedSection className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-semibold uppercase tracking-wider">
              <span>Articles & Sermons</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight">
              Words of Encouragement & Truth
            </h2>
            <p className="text-base text-church-text-muted leading-relaxed">
              Explore biblical teachings, pastoral reflections, and spiritual nourishment to strengthen your daily Christian walk.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <Button
              to="/blog"
              variant="outline"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              All Articles & Sermons
            </Button>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post, idx) => (
            <AnimatedSection key={post.id} delay={idx * 0.1}>
              <BlogCard post={post} />
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
};
