import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiCalendar, FiClock, FiMapPin, FiUser } from 'react-icons/fi';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import TicketSelector from '../components/booking/TicketSelector';
import EventCard from '../components/events/EventCard';
import { getEventById, getRelatedEvents } from '../services/eventService';
import { formatPrice } from '../utils/formatPrice';
import { formatDate } from '../utils/formatDate';

const EventDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [relatedEvents, setRelatedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEventData = async () => {
      setLoading(true);
      setError('');
      try {
        const eventData = await getEventById(id);
        setEvent(eventData);
        
        const related = await getRelatedEvents(eventData.category, eventData.id);
        setRelatedEvents(related);
      } catch (err) {
        setError(err.message || 'Failed to load event details');
      } finally {
        setLoading(false);
      }
    };

    fetchEventData();
    // Reset quantity when event changes
    setQuantity(1);
  }, [id]);

  const handleBookNow = () => {
    // Navigate to checkout passing event id and selected quantity
    navigate(`/checkout`, { state: { eventId: event.id, quantity } });
  };

  if (loading) return <LoadingSpinner fullPage />;
  
  if (error || !event) {
    return (
      <div className="container page-container">
        <EmptyState 
          title="Event Not Found" 
          message={error || "The event you're looking for doesn't exist or has been removed."}
          actionText="Browse Events"
          onAction={() => navigate('/events')}
        />
      </div>
    );
  }

  const isSoldOut = event.seatsAvailable === 0;

  return (
    <div className="page">
      {/* Event Banner */}
      <div style={{ height: '400px', width: '100%', position: 'relative', backgroundColor: 'var(--color-bg-tertiary)' }}>
        <img 
          src={event.image} 
          alt={event.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)' }}></div>
        <div className="container" style={{ position: 'absolute', bottom: '2rem', left: 0, right: 0, color: 'white' }}>
          <span className="badge badge-accent" style={{ marginBottom: '1rem' }}>{event.category}</span>
          <h1 style={{ color: 'white', fontSize: 'var(--font-size-4xl)', marginBottom: '0.5rem' }}>{event.title}</h1>
          <p style={{ fontSize: 'var(--font-size-lg)', opacity: 0.9 }}>By {event.organizer}</p>
        </div>
      </div>

      <div className="container page-container" style={{ paddingTop: '3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
          {/* Main Content */}
          <div>
            <h2 className="text-2xl" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>About This Event</h2>
            <p style={{ fontSize: 'var(--font-size-md)', lineHeight: 1.8, color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              {event.description}
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
              <div className="card" style={{ padding: '1.5rem' }}>
                <h3 className="text-lg" style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>Date & Time</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                  <FiCalendar size={20} className="text-muted" />
                  <span className="text-md">{formatDate(event.date)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <FiClock size={20} className="text-muted" />
                  <span className="text-md">{event.time}</span>
                </div>
              </div>
              
              <div className="card" style={{ padding: '1.5rem' }}>
                <h3 className="text-lg" style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>Location</h3>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <FiMapPin size={20} className="text-muted" style={{ marginTop: '0.25rem' }} />
                  <div>
                    <span className="text-md font-medium block">{event.venue}</span>
                    <span className="text-sm text-muted block">{event.city}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Booking */}
          <div>
            <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '88px' }}>
              <div style={{ textAlign: 'center', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
                <span className="text-3xl font-bold">{formatPrice(event.price)}</span>
              </div>

              {isSoldOut ? (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <span className="badge badge-error" style={{ fontSize: 'var(--font-size-md)', padding: '0.5rem 1rem' }}>Sold Out</span>
                  <p className="text-sm text-muted" style={{ marginTop: '1rem' }}>There are no more seats available for this event.</p>
                </div>
              ) : (
                <>
                  <TicketSelector 
                    quantity={quantity} 
                    setQuantity={setQuantity} 
                    maxAvailable={event.seatsAvailable} 
                    price={event.price} 
                  />
                  <button 
                    className="btn btn-primary" 
                    style={{ width: '100%', fontSize: 'var(--font-size-lg)', padding: '1rem' }}
                    onClick={handleBookNow}
                  >
                    Book Now
                  </button>
                  <p className="text-xs text-center text-muted" style={{ marginTop: '1rem' }}>
                    {event.seatsAvailable} seats remaining
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Related Events */}
        {relatedEvents.length > 0 && (
          <div style={{ marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid var(--color-border)' }}>
            <h2 className="text-2xl" style={{ marginBottom: '2rem' }}>Related Events</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              {relatedEvents.map(relatedEvent => (
                <EventCard key={relatedEvent.id} event={relatedEvent} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDetailsPage;
