import React from 'react';
import { FiCalendar, FiMapPin, FiX } from 'react-icons/fi';
import { formatDate } from '../../utils/formatDate';
import { formatPrice } from '../../utils/formatPrice';
import './BookingCard.css';

const BookingCard = ({ booking, onCancel }) => {
  const isCancelled = booking.status === 'Cancelled';
  
  return (
    <div className={`booking-card ${isCancelled ? 'cancelled' : ''}`}>
      <div className="booking-card-header">
        <div className="booking-id-date">
          <span className="text-xs text-muted">Booking #{booking.id.slice(-6)}</span>
          <span className="text-xs text-muted">Booked on {formatDate(booking.bookingDate)}</span>
        </div>
        <span className={`badge ${isCancelled ? 'badge-error' : 'badge-success'}`}>
          {booking.status}
        </span>
      </div>
      
      <div className="booking-card-body">
        <div className="booking-event-info">
          <h3 className="text-lg mb-2">{booking.eventTitle}</h3>
          <div className="text-sm text-muted mb-1 flex-icon">
            <FiCalendar /> {formatDate(booking.eventDate)} at {booking.eventTime}
          </div>
          <div className="text-sm text-muted flex-icon">
            <FiMapPin /> {booking.eventVenue}, {booking.eventCity}
          </div>
        </div>
        
        <div className="booking-ticket-info">
          <div className="ticket-detail">
            <span className="text-sm text-muted">Tickets</span>
            <span className="font-medium">{booking.quantity}</span>
          </div>
          <div className="ticket-detail">
            <span className="text-sm text-muted">Total Paid</span>
            <span className="font-medium">{formatPrice(booking.totalPrice)}</span>
          </div>
          <div className="ticket-detail attendee">
            <span className="text-sm text-muted">Attendee</span>
            <span className="font-medium">{booking.attendeeName}</span>
          </div>
        </div>
      </div>
      
      {!isCancelled && onCancel && (
        <div className="booking-card-footer">
          <button onClick={() => onCancel(booking.id)} className="btn btn-secondary btn-sm cancel-btn">
            <FiX /> Cancel Booking
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingCard;
