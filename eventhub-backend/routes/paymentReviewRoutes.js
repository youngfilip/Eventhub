
const express = require("express");
const router = express.Router();

const {
    getPendingPayments,
    approvePayment,
    rejectPayment
} = require("../controllers/paymentReviewController");

const protect = require("../middleware/authMiddleware");

// Get payments awaiting organiser review
router.get("/pending", protect, getPendingPayments);

// Approve a manual payment
router.put("/approve", protect, approvePayment);

// Reject a manual payment
router.put("/reject", protect, rejectPayment);

module.exports = router;
