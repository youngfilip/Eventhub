
const PaymentSettings = require("../models/PaymentSettings");
const Event = require("../models/Event");

// Get available payment methods for an event
const getEventPaymentMethods = async (req, res) => {
    try {
        const { eventId } = req.params;

        const event = await Event.findOne({
            _id: eventId,
            status: "published"
        });

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        const settings = await PaymentSettings.findOne({
            organiser: event.organiser
        });

        if (!settings) {
            return res.status(200).json({
                paymentMethods: {
                    paystack: false,
                    paypal: {
                        enabled: false,
                        email: ""
                    },
                    chime: {
                        enabled: false,
                        email: ""
                    }
                }
            });
        }

        res.status(200).json({
            paymentMethods: {
                paystack: settings.paystackEnabled,
                paypal: {
                    enabled: settings.paypalEnabled,
                    email: settings.paypalEnabled
                        ? settings.paypalEmail
                        : ""
                },
                chime: {
                    enabled: settings.chimeEnabled,
                    email: settings.chimeEnabled
                        ? settings.chimeEmail
                        : ""
                }
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve event payment methods",
            error: error.message
        });
    }
};

module.exports = {
    getEventPaymentMethods
};
