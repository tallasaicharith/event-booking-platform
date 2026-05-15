import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RegisterForm from '../components/auth/RegisterForm';
import { useAuth } from '../hooks/useAuth';

const Register = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // If already logged in, redirect home
  React.useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSuccess = () => {
    navigate('/');
  };

  return (
    <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 64px)', padding: '4rem 0' }}>
      <div className="card" style={{ width: '100%', maxWidth: '450px', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 className="text-2xl" style={{ marginBottom: '0.5rem' }}>Create Account</h1>
          <p className="text-muted">Join EventHub to book tickets and manage your events.</p>
        </div>
        
        <RegisterForm onSuccess={handleSuccess} />
        
        <div style={{ textAlign: 'center', marginTop: '2rem', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
          <p className="text-sm text-muted">
            Already have an account? <Link to="/login" className="text-accent font-medium">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
