const Movie = require('../models/Movie');
const Review = require('../models/Review');

// Get all movies
const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get movie by ID
const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    // Optional: populate reviews
    const reviews = await Review.find({ movie: movie._id }).populate('user', 'username');
    res.json({ movie, reviews });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add new movie (admin only)
const addMovie = async (req, res) => {
  try {
    const { title, genre, releaseYear, director, cast, synopsis, posterUrl } = req.body;

    const movie = new Movie({
      title,
      genre,
      releaseYear,
      director,
      cast,
      synopsis,
      posterUrl,
    });

    await movie.save();
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMovies, getMovieById, addMovie };
