
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
    organiser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organiser",
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: ["draft", "published", "cancelled"],
        default: "draft"
    }

}, { timestamps: true });

const Event = mongoose.model("Event", eventSchema);

module.exports = Event;

