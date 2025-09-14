// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');

  const [darkMode, setDarkMode] = useState(false);
  const [profile, setProfile] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const mode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(mode);

    if (token) {
      setProfile({
        name: "Meghana Suresh",
        email: "meghana@example.com",
        joinDate: "2023-08-15",
        // 👇 Girl profile picture instead of random avatar
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80"
      });
    }
  }, [token]);

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      localStorage.setItem('darkMode', !prev);
      return !prev;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    setProfile(null);
    navigate('/login');
  };

  const navbarStyle = {
    padding: '15px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 6px 20px rgba(0,0,0,0.4)',
    borderRadius: '0 0 20px 20px',
    backdropFilter: 'blur(8px)',
    transition: 'all 0.3s',
    background: darkMode
      ? 'linear-gradient(135deg, #2c3e50, #34495e, #1abc9c)'
      : 'linear-gradient(135deg, #FF6EC4, #7873f5, #42E695)',
    color: '#fff'
  };

  const quoteStyle = {
    background: 'rgba(0,0,0,0.7)',
    textAlign: 'center',
    padding: '8px 0',
    color: darkMode ? '#1abc9c' : '#FFD700',
    fontStyle: 'italic',
    fontSize: '1.1rem',
    fontWeight: '500',
    textShadow: '1px 1px 3px rgba(0,0,0,0.7)'
  };

  const linkStyle = {
    color: '#fff',
    fontWeight: '600',
    textDecoration: 'none',
    position: 'relative',
    padding: '5px 0',
    transition: 'color 0.3s'
  };

  const profileDropdownStyle = {
    position: 'absolute',
    top: '60px',
    right: '20px',
    background: 'rgba(0,0,0,0.85)',
    padding: '15px',
    borderRadius: '12px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.5)',
    color: '#fff',
    fontSize: '0.9rem',
    minWidth: '220px',
    zIndex: 2000
  };

  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 1000, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <div style={quoteStyle}>
        "Movies touch the soul and tell the stories words cannot."
      </div>

      <nav style={navbarStyle}>
        <div style={{ fontSize: '1.7rem', fontWeight: 'bold', textShadow: '2px 2px 8px rgba(0,0,0,0.6)' }}>
          Movie<span style={{ color: darkMode ? '#1abc9c' : '#FFD700' }}>Hub</span>
        </div>

        <div style={{ display: 'flex', gap: '25px', alignItems: 'center', position: 'relative' }}>
          <Link
            to="/"
            style={linkStyle}
            onMouseEnter={e => e.currentTarget.style.color = darkMode ? '#1abc9c' : '#FFD700'}
            onMouseLeave={e => e.currentTarget.style.color = '#fff'}
          >
            Home
          </Link>

          <Link
            to="/admin"
            style={linkStyle}
            onMouseEnter={e => e.currentTarget.style.color = darkMode ? '#1abc9c' : '#FFD700'}
            onMouseLeave={e => e.currentTarget.style.color = '#fff'}
          >
            Admin
          </Link>

          {!token && (
            <>
              <Link to="/login" style={linkStyle}>Login</Link>
              <Link to="/register" style={linkStyle}>Register</Link>
            </>
          )}

          {token && profile && (
            <div>
              <img
                src={profile.avatar}
                alt="Profile"
                onClick={() => setShowProfile(prev => !prev)}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  border: '2px solid #fff',
                  boxShadow: '0 3px 10px rgba(0,0,0,0.4)'
                }}
              />

              {showProfile && (
                <div style={profileDropdownStyle}>
                  <img
                    src={profile.avatar}
                    alt="Profile"
                    style={{ width: '60px', height: '60px', borderRadius: '50%', marginBottom: '10px' }}
                  />
                  <div><b>{profile.name}</b></div>
                  <div>{profile.email}</div>
                  <div>Joined: {profile.joinDate}</div>
                </div>
              )}
            </div>
          )}

          {token && (
            <button onClick={handleLogout} style={{
              padding: '7px 20px',
              borderRadius: '15px',
              border: 'none',
              background: darkMode
                ? 'linear-gradient(45deg, #1abc9c, #16a085)'
                : 'linear-gradient(45deg, #FF4500, #FF6EC4)',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: '600',
              boxShadow: '0 5px 15px rgba(0,0,0,0.4)',
              transition: 'all 0.25s',
              fontSize: '0.95rem'
            }}>
              Logout
            </button>
          )}

          <button onClick={toggleDarkMode} style={{
            padding: '6px 14px',
            borderRadius: '12px',
            border: 'none',
            background: darkMode ? '#fff' : '#333',
            color: darkMode ? '#333' : '#fff',
            cursor: 'pointer',
            fontWeight: '600',
            boxShadow: '0 3px 10px rgba(0,0,0,0.3)',
            transition: 'all 0.3s'
          }}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
