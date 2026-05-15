import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import BookingCard from '../components/booking/BookingCard';
import EmptyState from '../components/common/EmptyState';
import { useBooking } from '../hooks/useBooking';
import { FiShoppingBag } from 'react-icons/fi';

const MyBookings = () => {
  const { bookings, cancelBooking } = useBooking();
  const navigate = useNavigate();

  // Sort bookings so newest are first
  const sortedBookings = [...bookings].sort((a, b) => 
    new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime()
  );

  return (
    <div className="page">
      <PageHeader 
        title="My Bookings" 
        subtitle="View and manage your event tickets."
        breadcrumbs={[{ label: 'Home' }, { label: 'My Bookings', active: true }]}
      />
      
      <div className="container page-container" style={{ paddingTop: 0 }}>
        {bookings.length === 0 ? (
          <EmptyState 
            icon={<FiShoppingBag />}
            title="No bookings yet" 
            message="You haven't booked any events yet. Explore our events and find something you love."
            actionText="Explore Events"
            onAction={() => navigate('/events')}
          />
        ) : (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {sortedBookings.map(booking => (
              <BookingCard 
                key={booking.id} 
                booking={booking} 
                onCancel={cancelBooking} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
