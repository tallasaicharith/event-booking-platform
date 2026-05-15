import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import BookingSummary from '../components/booking/BookingSummary';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getEventById } from '../services/eventService';
import { useAuth } from '../hooks/useAuth';
import { useBooking } from '../hooks/useBooking';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addBooking } = useBooking();
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Extract passed state
  const eventId = location.state?.eventId;
  const quantity = location.state?.quantity || 1;

  useEffect(() => {
    if (!eventId) {
      setLoading(false);
      return;
    }

    const fetchEvent = async () => {
      try {
        const data = await getEventById(eventId);
        setEvent(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchEvent();
  }, [eventId]);

  // Handle direct navigation without state
  if (!loading && (!eventId || !event)) {
    return <Navigate to="/events" replace />;
  }

  const handleCheckout = () => {
    setIsSubmitting(true);
    
    // Simulate API call for payment processing
    setTimeout(() => {
      const subtotal = event.price * quantity;
      const fees = subtotal > 0 ? 5.00 * quantity : 0;
      
      const bookingData = {
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.date,
        eventTime: event.time,
        eventVenue: event.venue,
        eventCity: event.city,
        quantity: quantity,
        totalPrice: subtotal + fees,
        attendeeName: user.name,
        userId: user.id
      };
      
      addBooking(bookingData);
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Redirect after showing success message briefly
      setTimeout(() => {
        navigate('/bookings');
      }, 2000);
    }, 1500);
  };

  if (loading) return <LoadingSpinner fullPage />;

  if (isSuccess) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div className="card" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-success)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1.5rem' }}>
            ✓
          </div>
          <h2 className="text-2xl" style={{ marginBottom: '1rem' }}>Booking Confirmed!</h2>
          <p className="text-muted" style={{ marginBottom: '2rem' }}>
            Your tickets for <strong>{event.title}</strong> have been booked successfully.
          </p>
          <LoadingSpinner />
          <p className="text-sm text-muted mt-2">Redirecting to your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <PageHeader 
        title="Checkout" 
        breadcrumbs={[{ label: 'Home' }, { label: 'Events' }, { label: event.title }, { label: 'Checkout', active: true }]}
      />
      
      <div className="container page-container" style={{ paddingTop: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem' }}>
          {/* Checkout Form (Mock) */}
          <div>
            <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h3 className="text-lg" style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>Attendee Information</h3>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="input-field" value={user.name} disabled />
                <span className="text-xs text-muted block mt-1">Tickets will be issued to this name.</span>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="input-field" value={user.email} disabled />
                <span className="text-xs text-muted block mt-1">Confirmation will be sent here.</span>
              </div>
            </div>
            
            <div className="card" style={{ padding: '2rem' }}>
              <h3 className="text-lg" style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>Payment Details</h3>
              <p className="text-sm text-muted mb-4">
                This is a mock checkout for academic purposes. No actual payment will be processed.
              </p>
              
              <div className="form-group">
                <label className="form-label">Cardholder Name</label>
                <input type="text" className="input-field" placeholder="Name on card" defaultValue={user.name} />
              </div>
              <div className="form-group">
                <label className="form-label">Card Number</label>
                <input type="text" className="input-field" placeholder="•••• •••• •••• ••••" defaultValue="4242 4242 4242 4242" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Expiry</label>
                  <input type="text" className="input-field" placeholder="MM/YY" defaultValue="12/28" />
                </div>
                <div className="form-group">
                  <label className="form-label">CVC</label>
                  <input type="text" className="input-field" placeholder="123" defaultValue="123" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div>
            <div style={{ position: 'sticky', top: '88px' }}>
              <h3 className="text-xl" style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
              <BookingSummary event={event} quantity={quantity} />
              
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '1rem', marginTop: '1.5rem', fontSize: 'var(--font-size-md)' }}
                onClick={handleCheckout}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing Payment...' : 'Complete Booking'}
              </button>
              
              <p className="text-xs text-center text-muted" style={{ marginTop: '1rem' }}>
                By completing this booking, you agree to our Terms of Service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
