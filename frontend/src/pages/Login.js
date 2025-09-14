import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Particle = ({ size, left, delay, duration, color }) => (
  <div
    style={{
      position: 'absolute',
      width: size,
      height: size,
      backgroundColor: color,
      borderRadius: '50%',
      left: left,
      bottom: '-10px',
      opacity: 0.7,
      animation: `rise ${duration}s linear ${delay}s infinite`,
    }}
  ></div>
);

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const navigate = useNavigate();

  const colors = ['#FFD700', '#FF6EC4', '#42e695', '#7873f5', '#FF4500', '#00FFFF'];

  const handleLogin = async () => {
    if (role === 'admin') {
      if (email === 'meghana@gmail.com' && password === '12345') {
        alert('Admin login successful');
        navigate('/admin-dashboard');
      } else {
        alert('Only admin can access this page');
      }
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/users/login', { email, password });
      if (res.data.user.role === 'admin') {
        alert('Only admin can access this page');
        return;
      }

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.user._id);
      alert('User login successful');
      navigate('/');
    } catch (err) {
      alert('Invalid credentials');
    }
  };

  return (
    <div
      style={{
        height: '100vh',
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: '#fff',
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/thumbnails/001/254/680/small_2x/cinema-background-concept.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background:
            'linear-gradient(270deg, rgba(255,0,150,0.2), rgba(0,200,255,0.2), rgba(255,255,0,0.2), rgba(0,255,150,0.2))',
          backgroundSize: '800% 800%',
          animation: 'moveGradient 20s ease infinite',
          zIndex: 0,
        }}
      ></div>

      {/* Particles */}
      {[...Array(50)].map((_, i) => (
        <Particle
          key={i}
          size={`${Math.random() * 6 + 4}px`}
          left={`${Math.random() * 100}%`}
          delay={Math.random() * 10}
          duration={Math.random() * 15 + 5}
          color={colors[Math.floor(Math.random() * colors.length)]}
        />
      ))}

      <style>
        {`
          @keyframes moveGradient {0% {background-position: 0% 50%;} 50% {background-position: 100% 50%;} 100% {background-position: 0% 50%;}}
          @keyframes rise {0% {transform: translateY(0);} 100% {transform: translateY(-120vh);}}
          @keyframes pulseCard {0% {transform: scale(1);} 50% {transform: scale(1.03);} 100% {transform: scale(1);}}
        `}
      </style>

      {/* Login Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(15px)',
          padding: '40px 50px',
          borderRadius: '25px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.8)',
          width: '360px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          animation: 'pulseCard 3s ease-in-out infinite',
        }}
      >
        <h1
          style={{
            textAlign: 'center',
            fontSize: '2rem',
            textShadow: '2px 2px 15px rgba(255,255,255,0.5)',
          }}
        >
          Login
        </h1>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            padding: '12px 15px',
            borderRadius: '12px',
            border: 'none',
            outline: 'none',
            background: 'rgba(255,255,255,0.1)',
            color: '#fff',
            fontSize: '1rem',
          }}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: '12px 15px',
            borderRadius: '12px',
            border: 'none',
            outline: 'none',
            background: 'rgba(255,255,255,0.1)',
            color: '#fff',
            fontSize: '1rem',
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: '12px 15px',
            borderRadius: '12px',
            border: 'none',
            outline: 'none',
            background: 'rgba(255,255,255,0.1)',
            color: '#fff',
            fontSize: '1rem',
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            padding: '12px',
            borderRadius: '12px',
            border: 'none',
            background: 'linear-gradient(45deg, #ff6ec4, #7873f5, #42e695)',
            color: '#fff',
            fontSize: '1.1rem',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            boxShadow: '0 6px 25px rgba(0,0,0,0.7)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.9)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 6px 25px rgba(0,0,0,0.7)';
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
