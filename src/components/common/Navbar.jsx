import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCalendar, FiUser, FiLogOut, FiShoppingBag } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useBooking } from '../../hooks/useBooking';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { bookings } = useBooking();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const activeBookings = bookings.filter(b => b.status === 'Confirmed').length;

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <FiCalendar className="logo-icon" />
          <span>EventHub</span>
        </Link>

        <div className="navbar-links">
          <Link to="/events" className="nav-link">Explore Events</Link>
          
          {user ? (
            <div className="navbar-user-actions">
              <Link to="/bookings" className="nav-link cart-link">
                <FiShoppingBag />
                {activeBookings > 0 && <span className="cart-badge">{activeBookings}</span>}
                <span>My Bookings</span>
              </Link>
              <Link to="/profile" className="nav-link">
                <FiUser />
                <span>{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                <FiLogOut />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="navbar-auth-actions">
              <Link to="/login" className="nav-link">Log In</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
