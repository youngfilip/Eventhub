
const mongoose = require("mongoose");

const paymentSettingsSchema = new mongoose.Schema({

    organiser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organiser",
        required: true,
        unique: true
    },

    paystackEnabled: {
        type: Boolean,
        default: true
    },

    paypalEnabled: {
        type: Boolean,
        default: false
    },

    paypalEmail: {
        type: String,
        trim: true,
        lowercase: true,
        default: ""
    },

    chimeEnabled: {
        type: Boolean,
        default: false
    },

    chimeEmail: {
        type: String,
        trim: true,
        lowercase: true,
        default: ""
    }

}, { timestamps: true });

const PaymentSettings = mongoose.model(
    "PaymentSettings",
    paymentSettingsSchema
);

module.exports = PaymentSettings;
