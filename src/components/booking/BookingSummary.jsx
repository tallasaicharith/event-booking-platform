import React from 'react';
import { formatPrice } from '../../utils/formatPrice';
import './BookingSummary.css';

const BookingSummary = ({ event, quantity }) => {
  const subtotal = event.price * quantity;
  const fees = subtotal > 0 ? 5.00 * quantity : 0;
  const total = subtotal + fees;

  return (
    <div className="booking-summary card">
      <div className="summary-header">
        <img src={event.image} alt={event.title} className="summary-image" />
        <div className="summary-title-section">
          <h4 className="text-md">{event.title}</h4>
          <span className="text-sm text-muted">{event.date}</span>
        </div>
      </div>
      
      <div className="summary-details">
        <div className="summary-row">
          <span className="text-sm text-muted">Ticket ({quantity}x)</span>
          <span className="font-medium">{formatPrice(subtotal)}</span>
        </div>
        <div className="summary-row">
          <span className="text-sm text-muted">Booking Fees</span>
          <span className="font-medium">{formatPrice(fees)}</span>
        </div>
      </div>
      
      <div className="summary-total">
        <span className="text-md font-bold">Total</span>
        <span className="text-xl font-bold text-accent">{formatPrice(total)}</span>
      </div>
    </div>
  );
};

export default BookingSummary;
