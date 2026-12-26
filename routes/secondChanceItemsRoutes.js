
const express = require("express");
const multer = require("multer");
const { ObjectId } = require("mongodb");
const { connectToDatabase } = require("../db");

const router = express.Router();

// Configure file uploads
const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// GET all items
router.get("/", async (req, res) => {
    try {
        const db = await connectToDatabase();

        const items = await db
            .collection("secondChanceItems")
            .find({})
            .project({ imageData: 0 })
            .toArray();

        res.status(200).json(items);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET item by ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid item ID"
            });
        }

        const db = await connectToDatabase();

        const item = await db
            .collection("secondChanceItems")
            .findOne(
                { _id: new ObjectId(id) },
                { projection: { imageData: 0 } }
            );

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json(item);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// POST item with optional image upload
router.post("/", upload.single("image"), async (req, res) => {
    try {
        const {
            name,
            title,
            description,
            category,
            condition,
            location
        } = req.body;

        if (!name || !category) {
            return res.status(400).json({
                message: "Name and category are required"
            });
        }

        const db = await connectToDatabase();

        const newItem = {
            name,
            title: title || name,
            description: description || "",
            category,
            condition: condition || "Good",
            location: location || "",
            status: "available",
            imageUrl: "",
            createdAt: new Date()
        };

        if (req.file) {
            newItem.imageData = req.file.buffer;
            newItem.imageContentType = req.file.mimetype;
            newItem.imageName = req.file.originalname;
        }

        const result = await db
            .collection("secondChanceItems")
            .insertOne(newItem);

        res.status(201).json({
            message: "Item created successfully",
            insertedId: result.insertedId
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// DELETE item by ID
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid item ID"
            });
        }

        const db = await connectToDatabase();

        const result = await db
            .collection("secondChanceItems")
            .deleteOne({
                _id: new ObjectId(id)
            });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            message: "Item deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
