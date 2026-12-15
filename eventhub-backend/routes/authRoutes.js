
const express = require("express");

const router = express.Router();

const {
    registerOrganiser,
    loginOrganiser
} = require("../controllers/authController");

// Register organiser
router.post("/register", registerOrganiser);

// Login organiser
router.post("/login", loginOrganiser);

module.exports = router;
