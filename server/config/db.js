
const mysql = require("mysql2/promise");
require("dotenv").config();

// MySQL database connection
const db = mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "suhani8857",
    database: process.env.DB_NAME || "hidden_gems",
    port: Number(process.env.DB_PORT) || 3306,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Check database connection
async function checkDatabaseConnection() {
    try {
        const connection = await db.getConnection();

        console.log("MySQL database connected successfully!");

        connection.release();
    } catch (error) {
        console.error("MySQL connection failed:", error.message);
    }
}

checkDatabaseConnection();

module.exports = db;
