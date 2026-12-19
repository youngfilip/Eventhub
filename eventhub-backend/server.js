
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const eventRoutes = require("./routes/eventRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const paymentSettingsRoutes = require("./routes/paymentSettingsRoutes");
const orderRoutes = require("./routes/orderRoutes");
const manualPaymentRoutes = require("./routes/manualPaymentRoutes");
const paymentReviewRoutes = require("./routes/paymentReviewRoutes");
const publicPaymentRoutes = require("./routes/publicPaymentRoutes");
const paystackRoutes = require("./routes/paystackRoutes");
const ticketVerificationRoutes = require("./routes/ticketVerificationRoutes");
const externalEventRoutes = require("./routes/externalEventRoutes");
const digitalTicketRoutes = require("./routes/digitalTicketRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/payment-settings", paymentSettingsRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/manual-payments", manualPaymentRoutes);
app.use("/api/payment-reviews", paymentReviewRoutes);
app.use("/api/public/payments", publicPaymentRoutes);
app.use("/api/paystack", paystackRoutes);
app.use("/api/ticket-verification", ticketVerificationRoutes);
app.use("/api/digital-tickets", digitalTicketRoutes);
app.use("/api/external-events", externalEventRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error.message);
    });

app.get("/", (req, res) => {
    res.send("EventHub API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`EventHub server running on port ${PORT}`);
});
