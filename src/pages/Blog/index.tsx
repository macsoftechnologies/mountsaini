import React, { useState, useMemo } from 'react';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';
import { BlogCard } from '../../components/cards/BlogCard';
import { EmptyState } from '../../components/common/EmptyState';
import { blogPosts } from '../../data/blog';
import { Search } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Articles & Sermons' },
    { id: 'Spiritual Growth', label: 'Spiritual Growth' },
    { id: 'Encouragement', label: 'Encouragement' },
    { id: 'Prayer & Faith', label: 'Prayer & Faith' },
    { id: 'Youth Ministry', label: 'Youth Ministry' },
  ];

  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'all' || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <SEO
        title="Church Blog & Sermon Reflections"
        description="Read biblical devotionals, pastoral updates, and spiritual teachings from Mount Sinai Church of God."
        canonical="https://mountsinaicog.org/blog"
      />

      <PageHero
        title="Church Blog & Teachings"
        subtitle="Scriptural encouragement, sermons, and messages of truth to nourish your faith."
        badge="Spiritual Resources"
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="py-16 lg:py-24 bg-church-cream">
        <Container>
          {/* Featured Post (only when no search query and 'all' category) */}
          {selectedCategory === 'all' && !searchQuery && featuredPost && (
            <div className="mb-16">
              <div className="mb-4">
                <span className="text-xs font-semibold text-church-gold uppercase tracking-wider">
                  Featured Message
                </span>
              </div>
              <BlogCard post={featuredPost} featured={true} />
            </div>
          )}

          {/* Filter Bar & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
            {/* Category Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-church-navy text-white shadow-sm'
                      : 'bg-white text-church-navy border border-church-cream-warm hover:bg-church-cream-warm'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-church-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search articles & topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-church-cream-warm bg-white text-xs text-church-navy placeholder:text-church-text-light focus:outline-none focus:ring-2 focus:ring-church-gold"
              />
            </div>
          </div>

          {/* Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No articles found"
              description="There are no teachings matching your search criteria. Please try a different query or explore all categories."
              actionText="Show All Articles"
              onAction={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
            />
          )}
        </Container>
      </section>
    </>
  );
};
