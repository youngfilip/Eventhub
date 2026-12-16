
const Order = require("../models/Order");
const PaymentSettings = require("../models/PaymentSettings");

// Submit a manual payment for organiser review
const submitManualPayment = async (req, res) => {
    try {
        const { orderId, paymentReference } = req.body;

        // Validate required information
        if (!orderId || !paymentReference) {
            return res.status(400).json({
                message: "Order ID and payment reference are required"
            });
        }

        // Find the order
        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        // Only PayPal and Chime use manual verification
        if (!["paypal", "chime"].includes(order.paymentMethod)) {
            return res.status(400).json({
                message: "This payment method does not support manual submission"
            });
        }

        // Prevent resubmitting an already paid order
        if (order.paymentStatus === "paid") {
            return res.status(400).json({
                message: "This order has already been paid"
            });
        }

        // Check organiser payment settings
        const settings = await PaymentSettings.findOne({
            organiser: order.organiser
        });

        if (
            !settings ||
            !settings[`${order.paymentMethod}Enabled`]
        ) {
            return res.status(400).json({
                message: "This payment method is no longer available"
            });
        }

        // Save payment reference
        order.paymentReference = paymentReference.trim();
        order.paymentStatus = "awaiting_review";

        await order.save();

        res.status(200).json({
            message: "Payment submitted successfully. Awaiting organiser verification.",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to submit payment",
            error: error.message
        });
    }
};

module.exports = {
    submitManualPayment
};
