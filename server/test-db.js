
const db = require("./config/db");

async function testDatabase() {
    try {
        console.log("Testing MySQL connection...");

        const [result] = await db.execute(
            "SELECT DATABASE() AS databaseName"
        );

        console.log("--------------------------------");
        console.log("Database connected successfully!");
        console.log("Database Name:", result[0].databaseName);
        console.log("--------------------------------");

        // Check tables
        const [tables] = await db.execute(
            "SHOW TABLES"
        );

        console.log("Available Tables:");

        tables.forEach((table) => {
            console.log(Object.values(table)[0]);
        });

    } catch (error) {
        console.error("--------------------------------");
        console.error("Database connection failed!");
        console.error("Error:", error.message);
        console.error("--------------------------------");

    } finally {
        await db.end();
    }
}

testDatabase();
