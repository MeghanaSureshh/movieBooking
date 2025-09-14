import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

// Particle component for background
const Particle = ({ size, left, delay, duration, color }) => (
  <div style={{
    position: 'absolute',
    width: size,
    height: size,
    backgroundColor: color,
    borderRadius: '50%',
    left: left,
    bottom: '-10px',
    opacity: 0.7,
    animation: `rise ${duration}s linear ${delay}s infinite`,
  }}></div>
);

// Confetti particle for review celebration
const Confetti = ({ left, color, size, delay }) => (
  <div style={{
    position: 'absolute',
    width: size,
    height: size,
    backgroundColor: color,
    left: left,
    top: '-10px',
    opacity: 0.9,
    borderRadius: '50%',
    animation: `confettiFall 2s ease ${delay}s forwards`
  }}></div>
);

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [confettiParticles, setConfettiParticles] = useState([]);

  const colors = ['#FFD700', '#FF6EC4', '#42e695', '#7873f5', '#FF4500', '#00FFFF'];

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/movies/${id}`);
        setMovie(res.data.movie);
        setReviews(res.data.reviews);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMovie();
  }, [id]);

  const submitReview = async () => {
    if (rating === 0 || reviewText.trim() === '') {
      alert("Please give a rating and write a review!");
      return;
    }

    try {
      const userId = localStorage.getItem('userId') || 'guest';
      const res = await axios.post(`http://localhost:5000/api/reviews/${id}`, { rating, reviewText, userId });
      setReviews([...reviews, res.data]);
      setRating(0);
      setReviewText('');
      setShowReviewForm(false);
      setShowThankYou(true);

      const particles = [...Array(50)].map(() => ({
        left: `${Math.random() * 100}%`,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: `${Math.random() * 8 + 4}px`,
        delay: Math.random()
      }));
      setConfettiParticles(particles);

      setTimeout(() => {
        setShowThankYou(false);
        setConfettiParticles([]);
      }, 3000);

    } catch (err) {
      console.error(err);
    }
  };

  if (!movie) return <p>Loading...</p>;

  return (
    <div style={{
      position: 'relative',
      minHeight: '100vh',
      padding: '40px 20px',
      color: '#fff',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage: `url(${movie.poster || 'https://akm-img-a-in.tosshub.com/indiatoday/images/story/202501/is-theatre-going-culture-in-india-taking-a-hit-173122208-16x9_0.jpeg?VersionId=lTZShZFILR3qbmiogJGnRUM13Rhb9zC5'})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      overflow: 'hidden'
    }}>
      {/* Floating Particles */}
      {[...Array(50)].map((_, i) => (
        <Particle
          key={i}
          size={`${Math.random() * 8 + 4}px`}
          left={`${Math.random() * 100}%`}
          delay={Math.random() * 10}
          duration={Math.random() * 15 + 5}
          color={colors[Math.floor(Math.random() * colors.length)]}
        />
      ))}

      {/* Confetti */}
      {confettiParticles.map((c, i) => (
        <Confetti key={i} {...c} />
      ))}

      <style>
        {`
          @keyframes rise {0% {transform: translateY(0);} 100% {transform: translateY(-120vh);}}
          @keyframes confettiFall {0% {transform: translateY(0) rotate(0deg);} 100% {transform: translateY(120vh) rotate(360deg);}}
          @keyframes fadeInSlide {0% {opacity:0; transform: translateY(20px);} 100% {opacity:1; transform: translateY(0);}}
        `}
      </style>

      {/* Movie Info Card */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        borderRadius: '20px',
        padding: '30px',
        maxWidth: '700px',
        margin: '0 auto',
        background: 'rgba(0,0,0,0.85)',  // Black shadow box
        boxShadow: '0 8px 32px rgba(0,0,0,1)', // stronger black shadow
        animation: 'fadeInSlide 1s ease forwards'
      }}>
        <h1 style={{
          fontSize: '3rem',
          textAlign: 'center',
          marginBottom: '20px'
        }}>{movie.title}</h1>

        {/* Movie Details */}
        <div style={{ padding: '15px', color: '#fff' }}>
          <p><strong>Genre:</strong> {movie.genre.join(', ')}</p>
          <p><strong>Release Year:</strong> {movie.releaseYear}</p>
          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Cast:</strong> {movie.cast.join(', ')}</p>
          <p><strong>Synopsis:</strong> {movie.synopsis}</p>
        </div>

        {/* Reviews Section */}
        <h2 style={{ marginTop: '30px' }}>Reviews</h2>
        {reviews.map((r, index) => (
          <div key={r._id} style={{ borderTop: '1px solid #ccc', padding: '8px 0' }}>
            <strong>{r.user?.username || 'Guest'}</strong>: {r.reviewText} ({r.rating}★)
          </div>
        ))}

        {/* Add Review */}
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          style={{
            marginTop: '20px',
            padding: '12px 20px',
            borderRadius: '12px',
            border: 'none',
            background: 'linear-gradient(45deg, #ff6ec4, #7873f5, #42e695)',
            color: '#fff',
            fontSize: '1rem',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
          }}
        >
          {showReviewForm ? 'Cancel' : 'Add Review'}
        </button>

        {showReviewForm && (
          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div>
              {[1,2,3,4,5].map(star => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  style={{
                    fontSize: '2rem',
                    color: star <= rating ? '#FFD700' : '#ccc',
                    cursor: 'pointer'
                  }}
                >★</span>
              ))}
            </div>
            <textarea
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
              placeholder="Write your review"
              style={{
                padding: '12px',
                borderRadius: '10px',
                border: 'none',
                outline: 'none',
                width: '100%',
                minHeight: '80px',
                resize: 'none'
              }}
            />
            <button
              onClick={submitReview}
              style={{
                padding: '12px 20px',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(45deg, #ff6ec4, #7873f5, #42e695)',
                color: '#fff',
                fontSize: '1rem',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
              }}
            >
              Submit Review
            </button>
          </div>
        )}

        {showThankYou && (
          <div style={{
            marginTop: '20px',
            padding: '15px',
            background: 'rgba(0,0,0,0.85)',
            borderRadius: '12px',
            textAlign: 'center',
            fontSize: '1.2rem'
          }}>
            🎉 Thank you for your wonderful review! 🎉
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
