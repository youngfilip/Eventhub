
const Order = require("../models/Order");
const Event = require("../models/Event");
const Ticket = require("../models/Ticket");
const PaymentSettings = require("../models/PaymentSettings");

// Create a customer order
const createOrder = async (req, res) => {
    try {
        const {
            eventId,
            attendeeName,
            attendeeEmail,
            tickets,
            paymentMethod
        } = req.body;

        // Check required information
        if (
            !eventId ||
            !attendeeName ||
            !attendeeEmail ||
            !tickets ||
            !Array.isArray(tickets) ||
            tickets.length === 0 ||
            !paymentMethod
        ) {
            return res.status(400).json({
                message: "Please provide all required order information"
            });
        }

        // Check payment method
        const allowedMethods = ["paystack", "paypal", "chime"];

        if (!allowedMethods.includes(paymentMethod)) {
            return res.status(400).json({
                message: "Invalid payment method"
            });
        }

        // Find the event
        const event = await Event.findById(eventId);

        if (!event || event.status !== "published") {
            return res.status(404).json({
                message: "Published event not found"
            });
        }

        // Check organiser payment settings
        const settings = await PaymentSettings.findOne({
            organiser: event.organiser
        });

        if (!settings || !settings[`${paymentMethod}Enabled`]) {
            return res.status(400).json({
                message: "This payment method is not available for this event"
            });
        }

        // Calculate order items using database prices
        const orderTickets = [];
        let totalAmount = 0;

        for (const item of tickets) {
            const { ticketId, quantity } = item;

            if (
                !ticketId ||
                !Number.isInteger(quantity) ||
                quantity < 1
            ) {
                return res.status(400).json({
                    message: "Invalid ticket selection or quantity"
                });
            }

            const ticket = await Ticket.findOne({
                _id: ticketId,
                event: eventId,
                organiser: event.organiser
            });

            if (!ticket) {
                return res.status(404).json({
                    message: "Ticket category not found"
                });
            }

            const availableQuantity =
                ticket.quantity - ticket.quantitySold;

            if (quantity > availableQuantity) {
                return res.status(400).json({
                    message: `Only ${availableQuantity} ${ticket.name} tickets are available`
                });
            }

            const subtotal = ticket.price * quantity;

            orderTickets.push({
                ticket: ticket._id,
                ticketName: ticket.name,
                quantity,
                unitPrice: ticket.price,
                subtotal
            });

            totalAmount += subtotal;
        }

        // Create the order
        const order = await Order.create({
            event: event._id,
            organiser: event.organiser,
            attendeeName,
            attendeeEmail,
            tickets: orderTickets,
            totalAmount,
            paymentMethod,
            paymentStatus: "pending"
        });

        res.status(201).json({
            message: "Order created successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create order",
            error: error.message
        });
    }
};

module.exports = {
    createOrder
};
