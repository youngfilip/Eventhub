
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

// Protected test route
router.get("/protected", protect, (req, res) => {
    res.status(200).json({
        message: "You are authorized",
        organiserId: req.organiserId
    });
});

module.exports = router;

