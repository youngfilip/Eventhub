const express = require("express");
const router = express.Router();

const {
    submitManualPayment
} = require("../controllers/manualPaymentController");

// Submit a manual payment for verification
router.post("/submit", submitManualPayment);

module.exports = router;
