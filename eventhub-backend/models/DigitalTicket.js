
const mongoose = require("mongoose");

const digitalTicketSchema = new mongoose.Schema({

  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
    required: true
  },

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

  ticketCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Ticket",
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
    lowercase: true,
    trim: true
  },

  ticketCode: {
    type: String,
    required: true,
    unique: true
  },

  qrCode: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ["valid", "used", "cancelled"],
    default: "valid"
  },

  checkedInAt: {
    type: Date,
    default: null
  },

  checkedInBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Organiser",
    default: null
  }

}, { timestamps: true });

const DigitalTicket = mongoose.model("DigitalTicket", digitalTicketSchema);

module.exports = DigitalTicket;
