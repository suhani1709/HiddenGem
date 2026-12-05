
const db = require("../config/db");

// ADD PLACE TO FAVORITES
exports.addFavorite = async (req, res) => {
    try {
        const userId = req.user.id;
        const { place_id } = req.body;

        if (!place_id) {
            return res.status(400).json({
                message: "Place ID is required"
            });
        }

        // Check whether place exists
        const [places] = await db.execute(
            "SELECT id FROM places WHERE id = ?",
            [place_id]
        );

        if (places.length === 0) {
            return res.status(404).json({
                message: "Place not found"
            });
        }

        // Check whether already added
        const [existing] = await db.execute(
            "SELECT id FROM favorites WHERE user_id = ? AND place_id = ?",
            [userId, place_id]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                message: "Place already in favorites"
            });
        }

        await db.execute(
            "INSERT INTO favorites (user_id, place_id) VALUES (?, ?)",
            [userId, place_id]
        );

        res.status(201).json({
            message: "Place added to favorites successfully"
        });

    } catch (error) {
        console.error("Add Favorite Error:", error);

        res.status(500).json({
            message: "Failed to add favorite"
        });
    }
};


// GET USER FAVORITES
exports.getFavorites = async (req, res) => {
    try {
        const userId = req.user.id;

        const [favorites] = await db.execute(
            `SELECT 
                favorites.id AS favorite_id,
                places.*
             FROM favorites
             JOIN places ON favorites.place_id = places.id
             WHERE favorites.user_id = ?
             ORDER BY favorites.id DESC`,
            [userId]
        );

        res.status(200).json({
            message: "Favorites fetched successfully",
            favorites
        });

    } catch (error) {
        console.error("Get Favorites Error:", error);

        res.status(500).json({
            message: "Failed to fetch favorites"
        });
    }
};


// REMOVE FAVORITE
exports.removeFavorite = async (req, res) => {
    try {
        const userId = req.user.id;
        const { placeId } = req.params;

        const [result] = await db.execute(
            "DELETE FROM favorites WHERE user_id = ? AND place_id = ?",
            [userId, placeId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Favorite place not found"
            });
        }

        res.status(200).json({
            message: "Favorite removed successfully"
        });

    } catch (error) {
        console.error("Remove Favorite Error:", error);

        res.status(500).json({
            message: "Failed to remove favorite"
        });
    }
};
