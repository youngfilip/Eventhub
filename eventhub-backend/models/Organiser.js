
const mongoose = require("mongoose");

const organiserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    }

}, { timestamps: true });

const Organiser = mongoose.model("Organiser", organiserSchema);

module.exports = Organiser;
