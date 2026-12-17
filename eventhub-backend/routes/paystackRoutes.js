
const express = require("express");
const router = express.Router();

const {
    initializePayment,
    verifyPayment
} = require("../controllers/paystackController");

// Initialize a Paystack transaction
router.post("/initialize", initializePayment);

// Verify a Paystack transaction
router.post("/verify", verifyPayment);

module.exports = router;
