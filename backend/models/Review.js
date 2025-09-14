const express = require("express");
const router = express.Router();
const Review = require("../models/Review");

// Get all reviews (with movie + user populated)
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("user", "username email")
      .populate("movie", "title");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
