
const express = require("express");
const router = express.Router();

const {
    getEventPaymentMethods
} = require("../controllers/publicPaymentController");

// Public route: customers do not need to log in
router.get("/:eventId", getEventPaymentMethods);

module.exports = router;
