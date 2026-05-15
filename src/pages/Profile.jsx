import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useBooking } from '../hooks/useBooking';
import PageHeader from '../components/common/PageHeader';
import { FiUser, FiMail, FiCalendar } from 'react-icons/fi';

const Profile = () => {
  const { user, logout } = useAuth();
  const { bookings } = useBooking();
  
  const activeBookingsCount = bookings.filter(b => b.status === 'Confirmed').length;
  
  return (
    <div className="page">
      <PageHeader 
        title="My Profile" 
        breadcrumbs={[{ label: 'Home' }, { label: 'Profile', active: true }]}
      />
      
      <div className="container page-container" style={{ paddingTop: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
          {/* Sidebar */}
          <div className="card" style={{ padding: '2rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
              <div style={{ 
                width: '100px', height: '100px', borderRadius: '50%', 
                backgroundColor: 'var(--color-accent-light)', color: 'var(--color-accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'var(--font-size-4xl)', marginBottom: '1rem'
              }}>
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl">{user?.name}</h2>
              <span className="badge mt-2">Member</span>
            </div>
            
            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <FiMail className="text-muted" />
                <span>{user?.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <FiUser className="text-muted" />
                <span>ID: {user?.id}</span>
              </div>
            </div>
            
            <div style={{ marginTop: '2rem' }}>
              <button onClick={logout} className="btn btn-secondary" style={{ width: '100%' }}>
                Log Out
              </button>
            </div>
          </div>
          
          {/* Main Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <h3 className="text-lg" style={{ marginBottom: '1.5rem' }}>Account Overview</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                  <span className="text-sm text-muted block mb-1">Active Bookings</span>
                  <span className="text-3xl font-bold">{activeBookingsCount}</span>
                </div>
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                  <span className="text-sm text-muted block mb-1">Total Bookings History</span>
                  <span className="text-3xl font-bold">{bookings.length}</span>
                </div>
              </div>
            </div>
            
            <div className="card" style={{ padding: '2rem' }}>
              <h3 className="text-lg" style={{ marginBottom: '1.5rem' }}>Quick Actions</h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/events" className="btn btn-primary">Browse Events</Link>
                <Link to="/bookings" className="btn btn-secondary">View My Bookings</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
