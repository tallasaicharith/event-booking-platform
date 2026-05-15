import React from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import './TicketSelector.css';

const TicketSelector = ({ quantity, setQuantity, maxAvailable, price }) => {
  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrement = () => {
    if (quantity < maxAvailable && quantity < 10) setQuantity(quantity + 1);
  };

  const total = price * quantity;

  return (
    <div className="ticket-selector">
      <div className="ticket-selector-header">
        <h4 className="text-md">Select Tickets</h4>
        <span className="text-sm text-muted">Max 10 per booking</span>
      </div>
      
      <div className="ticket-controls-container">
        <div className="ticket-price-display">
          <span className="text-lg font-medium">${price}</span>
          <span className="text-sm text-muted">/ ticket</span>
        </div>
        
        <div className="ticket-controls">
          <button 
            type="button" 
            onClick={handleDecrement} 
            disabled={quantity <= 1}
            className="ticket-btn"
          >
            <FiMinus />
          </button>
          <span className="ticket-quantity">{quantity}</span>
          <button 
            type="button" 
            onClick={handleIncrement} 
            disabled={quantity >= maxAvailable || quantity >= 10}
            className="ticket-btn"
          >
            <FiPlus />
          </button>
        </div>
      </div>
      
      <div className="ticket-total">
        <span className="text-md font-medium">Total:</span>
        <span className="text-xl font-bold text-accent">${total}</span>
      </div>
    </div>
  );
};

export default TicketSelector;
