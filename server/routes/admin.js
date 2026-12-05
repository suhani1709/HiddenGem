
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");
const adminController = require("../controllers/admin.controller");

// Check login and admin permission
router.use(authMiddleware, adminMiddleware);

// Get dashboard statistics
router.get("/dashboard", adminController.getDashboardStats);

// Get all registered users
router.get("/users", adminController.getAllUsers);

// Get all places
router.get("/places", adminController.getAllPlaces);

// Get all reviews
router.get("/reviews", adminController.getAllReviews);

module.exports = router;
