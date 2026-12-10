import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';
import { EventCard } from '../../components/cards/EventCard';
import { EmptyState } from '../../components/common/EmptyState';
import { eventsData } from '../../data/events';
import { sundaySchedule } from '../../data/services';
import { Search } from 'lucide-react';

export const EventsPage: React.FC = () => {
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Gatherings' },
    { id: 'Weekly Schedule', label: 'Weekly Schedule' },
    { id: 'VBS - Vacation Bible School', label: 'VBS (Vacation Bible School)' },
    { id: 'Outreach', label: 'Outreach' },
    { id: 'Church Picnic', label: 'Picnic Church' },
  ];

  // Synchronize hash with active event category
  useEffect(() => {
    const hash = location.hash.replace('#', '').toLowerCase();
    if (hash === 'weekly-schedule' || hash === 'weekly') {
      setSelectedCategory('Weekly Schedule');
    } else if (hash === 'vbs' || hash === 'vacation-bible-school') {
      setSelectedCategory('VBS - Vacation Bible School');
    } else if (hash === 'outreach') {
      setSelectedCategory('Outreach');
    } else if (hash === 'picnic-church' || hash === 'picnic') {
      setSelectedCategory('Church Picnic');
    }
  }, [location.hash]);

  const filteredEvents = useMemo(() => {
    return eventsData.filter((event) => {
      const matchesCategory =
        selectedCategory === 'all' || event.category === selectedCategory;
      const matchesSearch =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <SEO
        title="Events & Service Schedule"
        description="Discover upcoming prayer meetings, Sunday worship, youth fellowships, and fasting prayer assemblies at Mount Sinai Church of God."
        canonical="https://mountsinaicog.org/events"
      />

      <PageHero
        title="Events & Service Schedule"
        subtitle="Gather with us in fellowship, prayer, and worship. Find meeting schedules and details below."
        badge="Community Gatherings"
        breadcrumbs={[{ label: 'Events' }]}
      />

      {/* Sunday Highlight Strip */}
      <section className="bg-church-cream-soft py-10 border-b border-church-cream-warm">
        <Container>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-church-gold-200 shadow-soft">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-semibold text-church-gold uppercase tracking-wider">
                  Weekly Lord’s Day Service
                </span>
                <h2 className="text-2xl font-serif font-bold text-church-navy mt-1">
                  Every Sunday in the Sanctuary
                </h2>
                <p className="text-sm text-church-text-muted mt-1">
                  All are invited to unite in praise and hear the uncompromising Word of God.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sundaySchedule.slice(0, 2).map((item) => (
                  <div key={item.id} className="p-4 rounded-xl bg-church-cream/50 border border-church-cream-warm space-y-1">
                    <p className="text-xs font-semibold text-church-navy">{item.title}</p>
                    <p className="text-sm font-serif font-bold text-church-gold-700">{item.time}</p>
                    <p className="text-xs text-church-text-muted">{item.audience}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Events Listing */}
      <section className="py-16 lg:py-24 bg-church-cream">
        <Container>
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
                placeholder="Search events & meetings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-church-cream-warm bg-white text-xs text-church-navy placeholder:text-church-text-light focus:outline-none focus:ring-2 focus:ring-church-gold"
              />
            </div>
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="calendar"
              title="No events found"
              description="There are currently no events matching your selected filter or search term. Try resetting the filters or check back soon."
              actionText="Reset All Filters"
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
