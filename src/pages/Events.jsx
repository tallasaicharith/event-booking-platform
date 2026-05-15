import React, { useState, useEffect } from 'react';
import PageHeader from '../components/common/PageHeader';
import SearchBar from '../components/events/SearchBar';
import FilterPanel from '../components/events/FilterPanel';
import EventList from '../components/events/EventList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getEvents } from '../services/eventService';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ category: '', city: '', date: '' });
  
  // Extract unique categories and cities for filters
  const categories = [...new Set(events.map(e => e.category))];
  const cities = [...new Set(events.map(e => e.city))];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getEvents();
        setEvents(data);
        setFilteredEvents(data);
      } catch (error) {
        console.error("Failed to fetch events", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  useEffect(() => {
    let result = events;

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(e => 
        e.title.toLowerCase().includes(term) || 
        e.category.toLowerCase().includes(term) ||
        e.venue.toLowerCase().includes(term)
      );
    }

    // Dropdown filters
    if (filters.category) {
      result = result.filter(e => e.category === filters.category);
    }
    if (filters.city) {
      result = result.filter(e => e.city === filters.city);
    }
    if (filters.date) {
      // Simple date comparison (events on or after selected date)
      const filterDate = new Date(filters.date).getTime();
      result = result.filter(e => new Date(e.date).getTime() >= filterDate);
    }

    setFilteredEvents(result);
  }, [searchTerm, filters, events]);

  return (
    <div className="page">
      <PageHeader 
        title="Explore Events" 
        subtitle="Find the best events happening near you. Book tickets and enjoy the experience."
        breadcrumbs={[{ label: 'Home' }, { label: 'Events', active: true }]}
      />
      
      <div className="container page-container" style={{ paddingTop: 0 }}>
        <div style={{ marginBottom: '2rem' }}>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
          {/* Mobile view would need a toggle for this panel, but for this academic demo we keep it simple */}
          <aside>
            <FilterPanel 
              filters={filters} 
              setFilters={setFilters} 
              categories={categories} 
              cities={cities} 
            />
          </aside>
          
          <main>
            {loading ? (
              <LoadingSpinner />
            ) : (
              <EventList events={filteredEvents} layout="grid" />
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Events;
