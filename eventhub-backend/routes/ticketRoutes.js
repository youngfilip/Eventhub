
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createTicket,
    getEventTickets,
    updateTicket,
    deleteTicket
} = require("../controllers/ticketController");

// Create ticket category
router.post("/", protect, createTicket);

// Get tickets for an event
router.get("/event/:eventId", protect, getEventTickets);

// Update ticket category
router.put("/:id", protect, updateTicket);

// Delete ticket category
router.delete("/:id", protect, deleteTicket);

module.exports = router;
