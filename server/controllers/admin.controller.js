
const db = require("../config/db");

// =====================================
// 1. ADMIN DASHBOARD STATISTICS
// =====================================

exports.getDashboardStats = async (req, res) => {
    try {
        const [users] = await db.execute(
            "SELECT COUNT(*) AS totalUsers FROM users"
        );

        const [places] = await db.execute(
            "SELECT COUNT(*) AS totalPlaces FROM places"
        );

        const [reviews] = await db.execute(
            "SELECT COUNT(*) AS totalReviews FROM reviews"
        );

        return res.status(200).json({
            success: true,
            statistics: {
                totalUsers: users[0].totalUsers,
                totalPlaces: places[0].totalPlaces,
                totalReviews: reviews[0].totalReviews
            }
        });

    } catch (error) {
        console.error("Dashboard Statistics Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch dashboard statistics",
            error: error.message
        });
    }
};


// =====================================
// 2. GET ALL USERS
// =====================================

exports.getAllUsers = async (req, res) => {
    try {
        const [users] = await db.execute(
            `SELECT id, name, email, role, created_at
             FROM users
             ORDER BY id DESC`
        );

        return res.status(200).json({
            success: true,
            total: users.length,
            users: users
        });

    } catch (error) {
        console.error("Get All Users Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch users",
            error: error.message
        });
    }
};


// =====================================
// 3. GET ALL PLACES
// =====================================

exports.getAllPlaces = async (req, res) => {
    try {
        const [places] = await db.execute(
            `SELECT
                places.*,
                categories.name AS category_name
             FROM places
             LEFT JOIN categories
                ON places.category_id = categories.id
             ORDER BY places.id DESC`
        );

        return res.status(200).json({
            success: true,
            total: places.length,
            places: places
        });

    } catch (error) {
        console.error("Admin Get Places Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch places",
            error: error.message
        });
    }
};


// =====================================
// 4. GET ALL REVIEWS
// =====================================

exports.getAllReviews = async (req, res) => {
    try {
        const [reviews] = await db.execute(
            `SELECT
                reviews.id,
                reviews.rating,
                reviews.review_text,
                reviews.created_at,
                users.name AS user_name,
                places.name AS place_name
             FROM reviews
             INNER JOIN users
                ON reviews.user_id = users.id
             INNER JOIN places
                ON reviews.place_id = places.id
             ORDER BY reviews.created_at DESC`
        );

        return res.status(200).json({
            success: true,
            total: reviews.length,
            reviews: reviews
        });

    } catch (error) {
        console.error("Get All Reviews Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch reviews",
            error: error.message
        });
    }
};
