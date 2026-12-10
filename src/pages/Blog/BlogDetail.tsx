import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { Container } from '../../components/common/Container';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { BlogCard } from '../../components/cards/BlogCard';
import { blogPosts } from '../../data/blog';
import { Calendar, Clock, User, ArrowLeft, Link2 } from 'lucide-react';
import { FacebookIcon, TwitterIcon } from '../../components/common/SocialIcons';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="py-32 bg-church-cream text-center">
        <Container>
          <h2 className="text-2xl font-serif font-bold text-church-navy mb-4">
            Article Not Found
          </h2>
          <p className="text-sm text-church-text-muted mb-6">
            The article or sermon reflection you are seeking is not available.
          </p>
          <Button to="/blog" variant="primary">
            Back to All Articles
          </Button>
        </Container>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Article link copied to clipboard!');
  };

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        canonical={`https://mountsinaicog.org/blog/${post.slug}`}
      />

      <article className="pt-28 pb-20 bg-church-cream">
        <Container>
          {/* Breadcrumbs & Back Link */}
          <div className="flex items-center justify-between mb-8">
            <Breadcrumbs
              items={[
                { label: 'Blog', to: '/blog' },
                { label: post.title }
              ]}
            />

            <Link
              to="/blog"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-church-navy hover:text-church-gold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Articles</span>
            </Link>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header / Title */}
            <div className="space-y-4 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start space-x-3">
                <Badge variant="gold">{post.category}</Badge>
                <span className="text-xs text-church-text-muted inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-church-gold" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-church-navy tracking-tight leading-tight">
                {post.title}
              </h1>

              {/* Author & Date metadata */}
              <div className="flex items-center justify-center sm:justify-start space-x-4 pt-2 border-y border-church-cream-warm py-4 text-xs sm:text-sm text-church-text-muted">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-church-gold" />
                  <span className="font-medium text-church-navy">{post.author.name}</span>
                </div>
                <span>•</span>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-church-gold" />
                  <span>{post.date}</span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-3xl overflow-hidden shadow-elevated aspect-[16/9] bg-church-cream-warm border border-church-cream-warm">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Main Content Body */}
            <div className="prose prose-lg prose-slate max-w-none bg-white p-8 sm:p-12 rounded-3xl border border-church-cream-warm shadow-soft leading-relaxed text-church-navy-900 text-base sm:text-lg">
              {post.content.split('\n\n').map((block, idx) => {
                const trimmed = block.trim();
                if (trimmed.startsWith('### ')) {
                  return (
                    <h3 key={idx} className="text-2xl font-serif font-bold text-church-navy mt-8 mb-3">
                      {trimmed.replace('### ', '')}
                    </h3>
                  );
                }
                if (trimmed.startsWith('> ')) {
                  return (
                    <blockquote key={idx} className="border-l-4 border-church-gold pl-4 py-1 italic font-serif text-church-navy my-6 bg-church-cream-soft rounded-r-xl">
                      {trimmed.replace('> ', '')}
                    </blockquote>
                  );
                }
                return (
                  <p key={idx} className="my-4 text-church-text-muted leading-relaxed">
                    {trimmed}
                  </p>
                );
              })}

              {/* Social Share Strip */}
              <div className="mt-12 pt-6 border-t border-church-cream-warm flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs font-semibold text-church-navy uppercase tracking-wider">
                  Share this message:
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleCopyLink}
                    className="p-2.5 rounded-full bg-church-cream-warm hover:bg-church-gold hover:text-church-navy transition-colors text-church-navy"
                    aria-label="Copy article link"
                  >
                    <Link2 className="w-4 h-4" />
                  </button>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-church-cream-warm hover:bg-church-gold hover:text-church-navy transition-colors text-church-navy"
                    aria-label="Share on Facebook"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-church-cream-warm hover:bg-church-gold hover:text-church-navy transition-colors text-church-navy"
                    aria-label="Share on Twitter"
                  >
                    <TwitterIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="pt-12 space-y-6">
                <h3 className="text-2xl font-serif font-bold text-church-navy">
                  Related Teachings & Devotionals
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedPosts.map((related) => (
                    <BlogCard key={related.id} post={related} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </article>
    </>
  );
};
