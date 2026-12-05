
const db = require("../config/db");

// GET ALL PLACES
exports.getAllPlaces = async (req, res) => {
    try {
        const [places] = await db.execute(`
            SELECT p.*, c.name AS category_name
            FROM places p
            LEFT JOIN categories c ON p.category_id = c.id
            ORDER BY p.id DESC
        `);

        res.json(places);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to fetch places"
        });
    }
};


// GET SINGLE PLACE
exports.getPlaceById = async (req, res) => {
    try {
        const [places] = await db.execute(
            "SELECT * FROM places WHERE id = ?",
            [req.params.id]
        );

        if (places.length === 0) {
            return res.status(404).json({
                message: "Place not found"
            });
        }

        res.json(places[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to fetch place"
        });
    }
};


// ADD NEW PLACE
exports.addPlace = async (req, res) => {
    try {
        const {
            name,
            description,
            location,
            image_url,
            category_id
        } = req.body;

        if (!name || !location) {
            return res.status(400).json({
                message: "Name and location are required"
            });
        }

        const [result] = await db.execute(
            `INSERT INTO places
            (name, description, location, image_url, category_id)
            VALUES (?, ?, ?, ?, ?)`,
            [
                name,
                description || null,
                location,
                image_url || null,
                category_id || null
            ]
        );

        res.status(201).json({
            message: "Place added successfully",
            placeId: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to add place"
        });
    }
};


// UPDATE PLACE
exports.updatePlace = async (req, res) => {
    try {
        const {
            name,
            description,
            location,
            image_url,
            category_id
        } = req.body;

        const [result] = await db.execute(
            `UPDATE places
             SET name = ?, description = ?, location = ?,
                 image_url = ?, category_id = ?
             WHERE id = ?`,
            [
                name,
                description || null,
                location,
                image_url || null,
                category_id || null,
                req.params.id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Place not found"
            });
        }

        res.json({
            message: "Place updated successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to update place"
        });
    }
};


// DELETE PLACE
exports.deletePlace = async (req, res) => {
    try {
        const [result] = await db.execute(
            "DELETE FROM places WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Place not found"
            });
        }

        res.json({
            message: "Place deleted successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to delete place"
        });
    }
};
