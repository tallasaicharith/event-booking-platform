import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiCalendar, FiClock } from 'react-icons/fi';
import { formatDate } from '../../utils/formatDate';
import { formatPrice } from '../../utils/formatPrice';
import './EventCard.css';

const EventCard = ({ event, layout = 'grid' }) => {
  const isSoldOut = event.seatsAvailable === 0;

  return (
    <div className={`event-card ${layout}`}>
      <div className="event-image-container">
        <img src={event.image} alt={event.title} className="event-image" />
        <div className="event-badges">
          <span className="badge">{event.category}</span>
          {event.featured && <span className="badge badge-accent">Featured</span>}
        </div>
      </div>
      <div className="event-details">
        <h3 className="event-title">{event.title}</h3>
        
        <div className="event-meta text-sm text-muted">
          <div className="meta-item">
            <FiCalendar />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="meta-item">
            <FiClock />
            <span>{event.time}</span>
          </div>
          <div className="meta-item">
            <FiMapPin />
            <span>{event.city}</span>
          </div>
        </div>
        
        {layout === 'list' && (
          <p className="event-description text-sm text-muted">
            {event.description.substring(0, 120)}...
          </p>
        )}
        
        <div className="event-footer">
          <div className="event-price-info">
            <span className="event-price">{formatPrice(event.price)}</span>
            <span className={`event-availability text-xs ${isSoldOut ? 'text-error' : 'text-success'}`}>
              {isSoldOut ? 'Sold Out' : `${event.seatsAvailable} seats left`}
            </span>
          </div>
          <Link to={`/events/${event.id}`} className="btn btn-secondary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
