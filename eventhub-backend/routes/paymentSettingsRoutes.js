
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getPaymentSettings,
    updatePaymentSettings
} = require("../controllers/paymentSettingsController");

// Get payment settings
router.get("/", protect, getPaymentSettings);

// Update payment settings
router.put("/", protect, updatePaymentSettings);

module.exports = router;
