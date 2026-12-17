
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { verifyTicket } = require("../controllers/ticketVerificationController");

// Verify a ticket (organiser authentication required)
router.post("/", authMiddleware, verifyTicket);

module.exports = router;
