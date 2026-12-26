
const express = require("express");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const secondChanceItemsRoutes = require("./routes/secondChanceItemsRoutes");
const searchRoutes = require("./routes/searchRoutes");
const authRoutes = require("./routes/authRoutes");

// Register API routes
app.use(
    "/api/secondchance/items",
    secondChanceItemsRoutes
);

app.use(
    "/api/secondchance/search",
    searchRoutes
);

app.use(
    "/api/secondchance/auth",
    authRoutes
);

// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to SecondChance API"
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

module.exports = app;
