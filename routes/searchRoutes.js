
const express = require("express");
const { connectToDatabase } = require("../db");

const router = express.Router();

// Search items by category
router.get("/", async (req, res) => {
    try {
        const db = await connectToDatabase();

        const { category } = req.query;

        const filter = {};

        if (category) {
            filter.category = {
                $regex: category,
                $options: "i"
            };
        }

        const items = await db
            .collection("secondChanceItems")
            .find(filter)
            .toArray();

        res.status(200).json({
            success: true,
            count: items.length,
            items
        });

    } catch (error) {
        console.error("Search error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to search items",
            error: error.message
        });
    }
});

module.exports = router;
