
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },

    organiser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organiser",
        required: true
    },

    attendeeName: {
        type: String,
        required: true,
        trim: true
    },

    attendeeEmail: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },

    tickets: [
        {
            ticket: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Ticket",
                required: true
            },

            ticketName: {
                type: String,
                required: true
            },

            quantity: {
                type: Number,
                required: true,
                min: 1
            },

            unitPrice: {
                type: Number,
                required: true,
                min: 0
            },

            subtotal: {
                type: Number,
                required: true,
                min: 0
            }
        }
    ],

    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },

    currency: {
        type: String,
        default: "NGN"
    },

    paymentMethod: {
        type: String,
        enum: ["paystack", "paypal", "chime"],
        required: true
    },

    paymentReference: {
        type: String,
        default: ""
    },

    paymentProof: {
        type: String,
        default: ""
    },

    paymentStatus: {
        type: String,
        enum: [
            "pending",
            "awaiting_review",
            "paid",
            "failed",
            "rejected"
        ],
        default: "pending"
    },

    paymentRejectionReason: {
        type: String,
        default: ""
    }

}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
