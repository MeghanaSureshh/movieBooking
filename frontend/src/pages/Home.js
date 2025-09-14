import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';

const Particle = ({ size, left, delay, duration }) => (
  <div style={{
    position: 'absolute',
    width: size,
    height: size,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: '50%',
    left: left,
    bottom: '-10px',
    animation: `rise ${duration}s linear ${delay}s infinite`,
    opacity: 0.8,
  }}></div>
);

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const navigate = useNavigate();
  const carouselRef = useRef();
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
  }, [navigate]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/movies');
        setMovies(res.data);
        const sorted = [...res.data].sort((a, b) => b.averageRating - a.averageRating);
        setRecommended(sorted.slice(0, 8));
      } catch (err) {
        console.error(err);
      }
    };
    fetchMovies();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % recommended.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [recommended]);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const halfStar = rating - fullStars >= 0.5;
    for (let i = 0; i < fullStars; i++) stars.push(<span key={'f' + i} style={{ color: '#FFD700', fontSize: '1.2rem' }}>★</span>);
    if (halfStar) stars.push(<span key='half' style={{ color: '#FFD700', fontSize: '1.2rem' }}>☆</span>);
    while (stars.length < 5) stars.push(<span key={'e' + stars.length} style={{ color: '#555', fontSize: '1.2rem' }}>☆</span>);
    return stars;
  };

  const nextSlide = () => setCarouselIndex((prev) => (prev + 1) % recommended.length);
  const prevSlide = () => setCarouselIndex((prev) => (prev - 1 + recommended.length) % recommended.length);

  const handleTouchStart = (e) => { touchStartX.current = e.changedTouches[0].clientX; };
  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
    if (touchStartX.current - touchEndX.current > 50) nextSlide();
    if (touchEndX.current - touchStartX.current > 50) prevSlide();
  };

  const handleWatchNow = (title) => {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    alert(`Watching ${title}`);
  };

  const colors = ['#FF6B6B', '#6BCB77', '#4D96FF', '#FFD93D', '#FF6EC4', '#6A4C93', '#42E695', '#F9D423'];

  return (
    <div style={{
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      minHeight: '100vh',
      color: '#fff',
      backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcI1OH4Y5zjPsJ-MMGegNZPuHItxZ43NRSUQ&s')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '60px 40px'
    }}>
      {/* Optional dark overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.3)',
        zIndex: 0
      }}></div>

      {/* Particles */}
      {[...Array(30)].map((_, i) => (
        <Particle
          key={i}
          size={`${Math.random() * 6 + 4}px`}
          left={`${Math.random() * 100}%`}
          delay={Math.random() * 10}
          duration={Math.random() * 15 + 5}
        />
      ))}

      <style>{`
        @keyframes rise { 0% {transform: translateY(0);} 100% {transform: translateY(-120vh);} }
      `}</style>

      {/* Featured Movies */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <h1 style={{
          fontSize: '2.5rem',
          margin: '50px auto 60px',
          padding: '15px 30px',
          color: '#fff',
          fontWeight: '900',
          backgroundColor: 'blue',
          borderRadius: '30px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          display: 'inline-block'
        }}>Featured Movies</h1>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '30px',
        position: 'relative',
        zIndex: 1
      }}>
        {movies.map((movie, idx) => (
          <Link key={movie._id} to={`/movie/${movie._id}`} style={{ textDecoration: 'none', zIndex: 1 }}>
            <div style={{
              backgroundColor: colors[idx % colors.length],
              borderRadius: '20px',
              padding: '30px 20px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 10px 35px rgba(0,0,0,0.5)',
              transition: 'transform 0.3s, box-shadow 0.3s'
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.7)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 35px rgba(0,0,0,0.5)';
              }}
            >
              <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '10px', color: '#fff', textShadow: '2px 2px 6px rgba(0,0,0,0.6)' }}>{movie.title}</h2>
              <p style={{ marginBottom: '15px', fontSize: '1rem' }}>{movie.description ? movie.description.substring(0, 80) + '...' : ''}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '15px' }}>
                {renderStars(movie.averageRating)}
              </div>
              <button onClick={() => handleWatchNow(movie.title)} style={{
                padding: '8px 20px',
                border: 'none',
                borderRadius: '10px',
                backgroundColor: '#fff',
                color: colors[idx % colors.length],
                fontWeight: 'bold',
                cursor: 'pointer'
              }}>Watch Now</button>
            </div>
          </Link>
        ))}
      </div>

      {/* Recommended Carousel */}
      {recommended.length > 0 && (
        <>
          <h1 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            margin: '70px 0 40px',
            padding: '15px 30px',
            color: '#fff',
            fontWeight: '900',
            backgroundColor: '#6A4C93',
            borderRadius: '30px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
            display: 'inline-block',
            position: 'relative',
            zIndex: 1
          }}>Recommended for You</h1>

          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}
          >
            <button onClick={prevSlide} style={{ position: 'absolute', left: '-40px', background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', color: '#fff', fontSize: '1.5rem', cursor: 'pointer', zIndex: 2 }}>‹</button>
            <div ref={carouselRef} style={{ display: 'flex', overflow: 'hidden', width: '80%', gap: '25px', justifyContent: 'center' }}>
              {recommended.map((movie, idx) => {
                const offset = (idx - carouselIndex) * 260;
                return (
                  <Link key={movie._id} to={`/movie/${movie._id}`} style={{ minWidth: '250px', flexShrink: 0, transform: `translateX(${offset}px)`, transition: 'transform 0.5s' }}>
                    <div style={{
                      backgroundColor: colors[idx % colors.length],
                      borderRadius: '20px',
                      padding: '25px 15px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                      transform: idx === carouselIndex ? 'scale(1.1)' : 'scale(0.95)',
                      transition: 'transform 0.5s'
                    }}>
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px', color: '#fff', textShadow: '2px 2px 6px rgba(0,0,0,0.6)' }}>{movie.title}</h2>
                      <p style={{ fontSize: '0.95rem', marginBottom: '10px' }}>{movie.description ? movie.description.substring(0, 70) + '...' : ''}</p>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '10px' }}>
                        {renderStars(movie.averageRating)}
                      </div>
                      <button onClick={() => handleWatchNow(movie.title)} style={{
                        padding: '6px 18px',
                        border: 'none',
                        borderRadius: '8px',
                        backgroundColor: '#fff',
                        color: colors[idx % colors.length],
                        fontWeight: 'bold',
                        cursor: 'pointer'
                      }}>Watch Now</button>
                    </div>
                  </Link>
                );
              })}
            </div>
            <button onClick={nextSlide} style={{ position: 'absolute', right: '-40px', background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', color: '#fff', fontSize: '1.5rem', cursor: 'pointer', zIndex: 2 }}>›</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
