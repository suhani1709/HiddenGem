
const db = require("../config/db");

// =====================================
// 1. GET REVIEWS FOR A PLACE
// =====================================

exports.getPlaceReviews = async (req, res) => {
    try {
        const placeId = Number(req.params.placeId);

        if (!Number.isInteger(placeId) || placeId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid place ID"
            });
        }

        const [reviews] = await db.execute(
            `SELECT
                reviews.id,
                reviews.user_id,
                reviews.place_id,
                reviews.rating,
                reviews.review_text,
                reviews.created_at,
                users.name AS user_name
             FROM reviews
             INNER JOIN users
                ON reviews.user_id = users.id
             WHERE reviews.place_id = ?
             ORDER BY reviews.created_at DESC`,
            [placeId]
        );

        return res.status(200).json({
            success: true,
            total: reviews.length,
            reviews: reviews
        });

    } catch (error) {
        console.error("Get Reviews Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch reviews",
            error: error.message
        });
    }
};


// =====================================
// 2. ADD REVIEW
// =====================================

exports.addReview = async (req, res) => {
    try {
        const userId = req.user.id;

        const { place_id, rating, review_text } = req.body;

        const placeId = Number(place_id);
        const reviewRating = Number(rating);

        if (!Number.isInteger(placeId) || placeId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Valid place ID is required"
            });
        }

        if (!Number.isInteger(reviewRating) ||
            reviewRating < 1 ||
            reviewRating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        if (!review_text || !review_text.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please write your review"
            });
        }

        // Check whether place exists
        const [places] = await db.execute(
            "SELECT id FROM places WHERE id = ?",
            [placeId]
        );

        if (places.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Place not found"
            });
        }

        // Check whether user already reviewed this place
        const [existingReviews] = await db.execute(
            `SELECT id FROM reviews
             WHERE user_id = ? AND place_id = ?`,
            [userId, placeId]
        );

        if (existingReviews.length > 0) {
            return res.status(409).json({
                success: false,
                message: "You have already reviewed this place"
            });
        }

        // Insert review
        const [result] = await db.execute(
            `INSERT INTO reviews
             (user_id, place_id, rating, review_text)
             VALUES (?, ?, ?, ?)`,
            [userId, placeId, reviewRating, review_text.trim()]
        );

        return res.status(201).json({
            success: true,
            message: "Review added successfully",
            reviewId: result.insertId
        });

    } catch (error) {
        console.error("Add Review Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add review",
            error: error.message
        });
    }
};


// =====================================
// 3. UPDATE YOUR REVIEW
// =====================================

exports.updateReview = async (req, res) => {
    try {
        const reviewId = Number(req.params.id);
        const userId = req.user.id;

        const { rating, review_text } = req.body;

        const reviewRating = Number(rating);

        if (!Number.isInteger(reviewId) || reviewId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid review ID"
            });
        }

        if (!Number.isInteger(reviewRating) ||
            reviewRating < 1 ||
            reviewRating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        if (!review_text || !review_text.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please write your review"
            });
        }

        const [result] = await db.execute(
            `UPDATE reviews
             SET rating = ?, review_text = ?
             WHERE id = ? AND user_id = ?`,
            [reviewRating, review_text.trim(), reviewId, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Review not found or you are not allowed to update it"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Review updated successfully"
        });

    } catch (error) {
        console.error("Update Review Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update review",
            error: error.message
        });
    }
};


// =====================================
// 4. DELETE YOUR REVIEW
// =====================================

exports.deleteReview = async (req, res) => {
    try {
        const reviewId = Number(req.params.id);
        const userId = req.user.id;

        if (!Number.isInteger(reviewId) || reviewId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid review ID"
            });
        }

        const [result] = await db.execute(
            `DELETE FROM reviews
             WHERE id = ? AND user_id = ?`,
            [reviewId, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Review not found or you are not allowed to delete it"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Review deleted successfully"
        });

    } catch (error) {
        console.error("Delete Review Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete review",
            error: error.message
        });
    }
};
