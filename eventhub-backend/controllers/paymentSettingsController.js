
const PaymentSettings = require("../models/PaymentSettings");

// Get organiser payment settings
const getPaymentSettings = async (req, res) => {
    try {
        let settings = await PaymentSettings.findOne({
            organiser: req.organiserId
        });

        if (!settings) {
            settings = await PaymentSettings.create({
                organiser: req.organiserId
            });
        }

        res.status(200).json({
            settings
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve payment settings",
            error: error.message
        });
    }
};


// Update organiser payment settings
const updatePaymentSettings = async (req, res) => {
    try {
        let settings = await PaymentSettings.findOne({
            organiser: req.organiserId
        });

        if (!settings) {
            settings = new PaymentSettings({
                organiser: req.organiserId
            });
        }

        const {
            paystackEnabled,
            paypalEnabled,
            paypalEmail,
            chimeEnabled,
            chimeEmail
        } = req.body;

        if (typeof paystackEnabled === "boolean") {
            settings.paystackEnabled = paystackEnabled;
        }

        if (typeof paypalEnabled === "boolean") {
            settings.paypalEnabled = paypalEnabled;
        }

        if (typeof paypalEmail === "string") {
            settings.paypalEmail = paypalEmail.trim().toLowerCase();
        }

        if (typeof chimeEnabled === "boolean") {
            settings.chimeEnabled = chimeEnabled;
        }

        if (typeof chimeEmail === "string") {
            settings.chimeEmail = chimeEmail.trim().toLowerCase();
        }

        if (settings.paypalEnabled && !settings.paypalEmail) {
            return res.status(400).json({
                message: "Please provide your PayPal email"
            });
        }

        if (settings.chimeEnabled && !settings.chimeEmail) {
            return res.status(400).json({
                message: "Please provide your Chime email"
            });
        }

        await settings.save();

        res.status(200).json({
            message: "Payment settings updated successfully",
            settings
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update payment settings",
            error: error.message
        });
    }
};


module.exports = {
    getPaymentSettings,
    updatePaymentSettings
};
