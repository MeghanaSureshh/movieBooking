const express = require('express');
const { getReviews, addReview } = require('../controllers/reviewController');
const router = express.Router();

router.get('/:movieId', getReviews);
router.post('/:movieId', addReview);

module.exports = router;
