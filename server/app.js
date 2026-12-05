const express = require("express");
const cors = require("cors");
const path = require("node:path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const app = express();

app.use(cors());
app.use(express.json());

const clientPath = path.resolve(__dirname, "../client");
app.use(express.static(clientPath));

const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

const placeRoutes = require("./routes/place.routes");
app.use("/api/places", placeRoutes);

const reviewRoutes = require("./routes/review.routes");

app.use("/api/reviews", reviewRoutes);


app.get("/", (req, res) => {
    res.sendFile(path.join(clientPath, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`HiddenGems is running at http://localhost:${PORT}`);
});
