const express = require("express");
const router = express.Router();

const {
    getAttendeeTickets
} = require("../controllers/digitalTicketController");

// Retrieve an attendee's digital tickets
router.get("/", getAttendeeTickets);

module.exports = router;