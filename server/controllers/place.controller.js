
const db = require("../config/db");

const localizedFields = [
    "name",
    "description",
    "location",
    "about_place",
    "history",
    "best_time_to_visit",
    "entry_fee",
    "opening_hours",
    "travel_tips",
    "safety_information",
    "how_to_reach"
];

function localizePlace(place, language) {
    if (language !== "mr") {
        return place;
    }

    const localizedPlace = { ...place };
    localizedFields.forEach(field => {
        if (localizedPlace[`${field}_mr`]) {
            localizedPlace[`${field}_en`] = localizedPlace[field];
            localizedPlace[field] = localizedPlace[`${field}_mr`];
        }
    });

    if (localizedPlace.category_name_mr) {
        localizedPlace.category_name_en = localizedPlace.category_name;
        localizedPlace.category_name = localizedPlace.category_name_mr;
    }

    return localizedPlace;
}

// =====================================
// 1. GET ALL PLACES
// =====================================

exports.getAllPlaces = async (req, res) => {
    try {
        const [places] = await db.execute(`
            SELECT
                places.*,
                categories.name AS category_name,
                categories.name_mr AS category_name_mr
            FROM places
            LEFT JOIN categories
                ON places.category_id = categories.id
            ORDER BY places.id DESC
        `);

        const language = req.query.lang === "mr" ? "mr" : "en";
        const translatedPlaces = places.map(place => localizePlace(place, language));

        return res.status(200).json({
            success: true,
            total: translatedPlaces.length,
            places: translatedPlaces
        });

    } catch (error) {
        console.error("Get All Places Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch places",
            error: error.message
        });
    }
};


// =====================================
// 2. GET PLACE BY ID
// =====================================

exports.getPlaceById = async (req, res) => {
    try {
        const placeId = Number(req.params.id);

        if (!Number.isInteger(placeId) || placeId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid place ID"
            });
        }

        const [places] = await db.execute(`
            SELECT
                places.*,
                categories.name AS category_name,
                categories.name_mr AS category_name_mr
            FROM places
            LEFT JOIN categories
                ON places.category_id = categories.id
            WHERE places.id = ?
            LIMIT 1
        `, [placeId]);

        if (places.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Place not found"
            });
        }

        const language = req.query.lang === "mr" ? "mr" : "en";
        return res.status(200).json({
            success: true,
            place: localizePlace(places[0], language)
        });

    } catch (error) {
        console.error("Get Place Details Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch place details",
            error: error.message
        });
    }
};


// =====================================
// 3. ADD NEW PLACE
// =====================================

exports.addPlace = async (req, res) => {
    try {
        const {
            name,
            name_mr,
            description,
            description_mr,
            location,
            location_mr,
            category_id,
            latitude,
            longitude,
            image_url,
            about_place,
            about_place_mr,
            history,
            history_mr,
            best_time_to_visit,
            best_time_to_visit_mr,
            entry_fee,
            entry_fee_mr,
            opening_hours,
            opening_hours_mr,
            travel_tips,
            travel_tips_mr,
            safety_information,
            safety_information_mr,
            how_to_reach,
            how_to_reach_mr
        } = req.body;

        if (!name || !location || !category_id) {
            return res.status(400).json({
                success: false,
                message: "Name, location and category are required"
            });
        }

        const [result] = await db.execute(`
            INSERT INTO places (
                name,
                name_mr,
                description,
                description_mr,
                location,
                location_mr,
                category_id,
                latitude,
                longitude,
                image_url,
                about_place,
                about_place_mr,
                history,
                history_mr,
                best_time_to_visit,
                best_time_to_visit_mr,
                entry_fee,
                entry_fee_mr,
                opening_hours,
                opening_hours_mr,
                travel_tips,
                travel_tips_mr,
                safety_information,
                safety_information_mr,
                how_to_reach,
                how_to_reach_mr
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            name,
            name_mr || null,
            description || null,
            description_mr || null,
            location,
            location_mr || null,
            category_id,
            latitude || null,
            longitude || null,
            image_url || null,
            about_place || null,
            about_place_mr || null,
            history || null,
            history_mr || null,
            best_time_to_visit || null,
            best_time_to_visit_mr || null,
            entry_fee || null,
            entry_fee_mr || null,
            opening_hours || null,
            opening_hours_mr || null,
            travel_tips || null,
            travel_tips_mr || null,
            safety_information || null,
            safety_information_mr || null,
            how_to_reach || null,
            how_to_reach_mr || null
        ]);

        return res.status(201).json({
            success: true,
            message: "Place added successfully",
            placeId: result.insertId
        });

    } catch (error) {
        console.error("Add Place Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add place",
            error: error.message
        });
    }
};


// =====================================
// 4. UPDATE PLACE
// =====================================

exports.updatePlace = async (req, res) => {
    try {
        const placeId = Number(req.params.id);

        if (!Number.isInteger(placeId) || placeId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid place ID"
            });
        }

        const {
            name,
            name_mr,
            description,
            description_mr,
            location,
            location_mr,
            category_id,
            latitude,
            longitude,
            image_url,
            about_place,
            about_place_mr,
            history,
            history_mr,
            best_time_to_visit,
            best_time_to_visit_mr,
            entry_fee,
            entry_fee_mr,
            opening_hours,
            opening_hours_mr,
            travel_tips,
            travel_tips_mr,
            safety_information,
            safety_information_mr,
            how_to_reach,
            how_to_reach_mr
        } = req.body;

        const [result] = await db.execute(`
            UPDATE places
            SET
                name = ?,
                name_mr = ?,
                description = ?,
                description_mr = ?,
                location = ?,
                location_mr = ?,
                category_id = ?,
                latitude = ?,
                longitude = ?,
                image_url = ?,
                about_place = ?,
                about_place_mr = ?,
                history = ?,
                history_mr = ?,
                best_time_to_visit = ?,
                best_time_to_visit_mr = ?,
                entry_fee = ?,
                entry_fee_mr = ?,
                opening_hours = ?,
                opening_hours_mr = ?,
                travel_tips = ?,
                travel_tips_mr = ?,
                safety_information = ?,
                safety_information_mr = ?,
                how_to_reach = ?,
                how_to_reach_mr = ?
            WHERE id = ?
        `, [
            name,
            name_mr || null,
            description || null,
            description_mr || null,
            location,
            location_mr || null,
            category_id,
            latitude || null,
            longitude || null,
            image_url || null,
            about_place || null,
            about_place_mr || null,
            history || null,
            history_mr || null,
            best_time_to_visit || null,
            best_time_to_visit_mr || null,
            entry_fee || null,
            entry_fee_mr || null,
            opening_hours || null,
            opening_hours_mr || null,
            travel_tips || null,
            travel_tips_mr || null,
            safety_information || null,
            safety_information_mr || null,
            how_to_reach || null,
            how_to_reach_mr || null,
            placeId
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Place not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Place updated successfully"
        });

    } catch (error) {
        console.error("Update Place Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update place",
            error: error.message
        });
    }
};


// =====================================
// 5. DELETE PLACE
// =====================================

exports.deletePlace = async (req, res) => {
    try {
        const placeId = Number(req.params.id);

        if (!Number.isInteger(placeId) || placeId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid place ID"
            });
        }

        const [result] = await db.execute(
            "DELETE FROM places WHERE id = ?",
            [placeId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Place not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Place deleted successfully"
        });

    } catch (error) {
        console.error("Delete Place Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete place",
            error: error.message
        });
    }
};
