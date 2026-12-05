
const express = require("express");
const router = express.Router();

// Import place controller
const placeController = require("../controllers/place.controller");

// Import middleware
const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

// Get all places
router.get("/", placeController.getAllPlaces);

// Get one place by ID
router.get("/:id", placeController.getPlaceById);

// Add a new place (Admin only)
router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    placeController.addPlace
);

// Update a place (Admin only)
router.put(
    "/:id",
    authMiddleware,
    adminMiddleware,
    placeController.updatePlace
);

// Delete a place (Admin only)
router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    placeController.deletePlace
);

module.exports = router;
