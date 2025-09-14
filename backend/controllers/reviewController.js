const Review = require('../models/Review');
const Movie = require('../models/Movie');

// Get reviews for a movie
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ movie: req.params.movieId }).populate('user', 'username');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add review for a movie
const addReview = async (req, res) => {
  try {
    const { rating, reviewText, userId } = req.body;

    const movie = await Movie.findById(req.params.movieId);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    const review = new Review({
      user: userId,
      movie: movie._id,
      rating,
      reviewText,
    });

    await review.save();

    // Update average rating
    const reviews = await Review.find({ movie: movie._id });
    const avgRating =
      reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    movie.averageRating = avgRating;
    await movie.save();

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getReviews, addReview };
