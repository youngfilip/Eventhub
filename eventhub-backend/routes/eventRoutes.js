
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createEvent,
    getMyEvents,
    getPublishedEvents,
    getEventById,
    updateEvent,
    deleteEvent
} = require("../controllers/eventController");

// Create event
router.post("/", protect, createEvent);

// Get my events
router.get("/my-events", protect, getMyEvents);

// Get a single published event
router.get("/:id", getEventById);

// Update event
router.put("/:id", protect, updateEvent);

// Delete event
router.delete("/:id", protect, deleteEvent);

// Get all published events (public)
router.get("/", getPublishedEvents);

module.exports = router;
