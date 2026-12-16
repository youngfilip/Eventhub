
const express = require("express");
const router = express.Router();

const {
    createOrder
} = require("../controllers/orderController");

// Create a customer order
router.post("/", createOrder);

module.exports = router;
