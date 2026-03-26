import React, { useState } from 'react';
import { Car, User, Search, X, MapPin } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLocationsModal, setShowLocationsModal] = useState(false);

  // Auth Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (authMode === 'login') {
      try {
        const response = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (response.ok) {
          localStorage.setItem('userEmail', email);
          setIsLoggedIn(true);
          setShowAuthModal(false);
          alert(`Welcome back, ${data.user.name}!`);
        } else {
          alert(data.error || 'Login failed.');
        }
      } catch (err) {
        alert('Could not connect to MongoDB backend server. Please make sure the server is running on port 5000.');
      }
    } else {
      if (!name) return alert('Name is required');
      try {
        const response = await fetch('http://localhost:5000/api/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        });
        const data = await response.json();
        if (response.ok) {
          localStorage.setItem('userEmail', email);
          setIsLoggedIn(true);
          setShowAuthModal(false);
          alert('Account created successfully and saved in MongoDB! Welcome!');
        } else {
          alert(data.error || 'Signup failed.');
        }
      } catch (err) {
        alert('Could not connect to backend server. Please start the backend.');
      }
    }
  };

  const openAuth = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const scrollToVehicles = (e) => {
    e.preventDefault();
    document.getElementById('vehicles-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className="navbar glass-panel">
        <div className="navbar-container">
          <div className="logo" style={{ cursor: 'pointer' }} onClick={scrollToTop}>
            <Car size={28} color="var(--primary-color)" />
            <span>VeloceBooking</span>
          </div>
          <div className="nav-links">
            <a href="#" onClick={scrollToTop}>Home</a>
            <a href="#" onClick={scrollToVehicles}>Vehicles</a>
            <a href="#" onClick={(e) => { e.preventDefault(); document.getElementById('bookings-section')?.scrollIntoView({ behavior: 'smooth' }); }}>Bookings</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setShowLocationsModal(true); }}>Locations</a>
          </div>
          <div className="nav-actions">
            <Search 
              size={20} 
              style={{ cursor: 'pointer', color: 'var(--text-muted)' }} 
              onClick={scrollToTop} 
              title="Search Vehicles" 
            />
            
            {isLoggedIn ? (
              <button 
                className="btn-primary" 
                onClick={() => {
                  localStorage.removeItem('userEmail');
                  setIsLoggedIn(false);
                }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'transparent', border: '1px solid var(--card-border)', color: 'white' }}
              >
                Sign Out
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  onClick={() => openAuth('login')}
                  style={{ background: 'transparent', border: 'none', color: 'white', fontWeight: '500', cursor: 'pointer', fontSize: '0.95rem' }}
                >
                  Login
                </button>
                <button 
                  className="btn-primary" 
                  onClick={() => openAuth('signup')}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px' }}
                >
                  <User size={18} />
                  Sign Up
                </button>
              </div>
            )}
            
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      {showAuthModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '32px', position: 'relative' }}>
            <button 
              onClick={() => setShowAuthModal(false)}
              style={{ position: 'absolute', top: '24px', right: '24px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>
            
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
              {authMode === 'login' ? 'Login' : 'Create an Account'}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '0.95rem' }}>
              {authMode === 'login' ? 'Access your bookings and manage vehicles.' : 'Join us to get exclusive offers and instant access!'}
            </p>
            
            <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {authMode === 'signup' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Full Name</label>
                  <input 
                    type="text" 
                    required={authMode === 'signup'}
                    placeholder="John Doe" 
                    value={name} 
                    onChange={e => setName(e.target.value)}
                    style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }}
                  />
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="you@example.com" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)}
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)}
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '16px', padding: '14px', fontSize: '1.05rem', display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
                <User size={20} /> {authMode === 'login' ? 'Login' : 'Sign Up'}
              </button>

              <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
                <span 
                  onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                  style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '600' }}
                >
                  {authMode === 'login' ? 'Sign Up' : 'Login'}
                </span>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Locations Modal */}
      {showLocationsModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '450px', padding: '32px', position: 'relative' }}>
            <button 
              onClick={() => setShowLocationsModal(false)}
              style={{ position: 'absolute', top: '24px', right: '24px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin /> Our Locations
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '0.95rem' }}>We operate natively across these major cities.</p>
            
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune'].map(city => (
                <li key={city} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '1.1rem', fontWeight: '500' }}>
                  {city} 📍
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
