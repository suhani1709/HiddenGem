
const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/review.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Get all reviews for a destination
router.get(
    "/place/:placeId",
    reviewController.getPlaceReviews
);

// Add a review (login required)
router.post(
    "/",
    authMiddleware,
    reviewController.addReview
);

// Update your own review (login required)
router.put(
    "/:id",
    authMiddleware,
    reviewController.updateReview
);

// Delete your own review (login required)
router.delete(
    "/:id",
    authMiddleware,
    reviewController.deleteReview
);

module.exports = router;
