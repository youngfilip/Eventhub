
const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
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

    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    quantitySold: {
        type: Number,
        default: 0,
        min: 0
    },

    salesStart: {
        type: Date
    },

    salesEnd: {
        type: Date
    }

}, { timestamps: true });

const Ticket = mongoose.model("Ticket", ticketSchema);

module.exports = Ticket;
