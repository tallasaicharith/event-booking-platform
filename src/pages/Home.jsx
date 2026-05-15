import React, { useState, useEffect } from 'react';
import HeroSection from '../components/events/HeroSection';
import EventList from '../components/events/EventList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getFeaturedEvents } from '../services/eventService';

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getFeaturedEvents();
        setFeaturedEvents(data);
      } catch (error) {
        console.error("Failed to fetch featured events", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="page">
      <HeroSection />
      
      <div className="page-container">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 className="text-3xl">Featured Upcoming Events</h2>
          </div>
          
          {loading ? (
            <LoadingSpinner />
          ) : (
            <EventList events={featuredEvents} layout="grid" />
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
