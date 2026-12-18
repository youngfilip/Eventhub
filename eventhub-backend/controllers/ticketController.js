
const Ticket = require("../models/Ticket");
const Event = require("../models/Event");

// Create ticket category
const createTicket = async (req, res) => {
    try {
        const { eventId, name, description, price, quantity, salesStart, salesEnd } = req.body;

        if (!eventId || !name || price === undefined || !quantity) {
            return res.status(400).json({
                message: "Please provide event, ticket name, price and quantity"
            });
        }

        if (!Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Price must be zero or greater and quantity must be a positive whole number"
            });
        }

        const event = await Event.findOne({
            _id: eventId,
            organiser: req.organiserId
        });

        if (!event) {
            return res.status(404).json({
                message: "Event not found or you do not own this event"
            });
        }

        const ticket = await Ticket.create({
            event: eventId,
            organiser: req.organiserId,
            name,
            description,
            price,
            quantity,
            salesStart,
            salesEnd
        });

        res.status(201).json({
            message: "Ticket category created successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: "Ticket creation failed",
            error: error.message
        });
    }
};

// Get ticket categories for an event
const getEventTickets = async (req, res) => {
    try {
        const event = await Event.findOne({
            _id: req.params.eventId,
            organiser: req.organiserId
        });

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        const tickets = await Ticket.find({
            event: event._id,
            organiser: req.organiserId
        });

        res.status(200).json({
            tickets
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve ticket categories",
            error: error.message
        });
    }
};


// Get publicly available tickets for a published event
const getPublicEventTickets = async (req, res) => {
    try {
        const event = await Event.findOne({
            _id: req.params.eventId,
            status: "published"
        });

        if (!event) {
            return res.status(404).json({
                message: "Published event not found"
            });
        }

        const tickets = await Ticket.find({
            event: event._id
        });

        const availableTickets = tickets.map((ticket) => ({
            ...ticket.toObject(),
            quantityAvailable: ticket.quantity - ticket.quantitySold
        }));

        res.status(200).json({
            tickets: availableTickets
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve available tickets",
            error: error.message
        });
    }
};


// Update ticket category
const updateTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({
            _id: req.params.id,
            organiser: req.organiserId
        });

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket category not found"
            });
        }

        const { name, description, price, quantity, salesStart, salesEnd } = req.body;

        if (price !== undefined && (!Number.isFinite(price) || price < 0)) {
            return res.status(400).json({
                message: "Price must be zero or greater"
            });
        }

        if (quantity !== undefined &&
            (!Number.isInteger(quantity) || quantity < ticket.quantitySold)) {
            return res.status(400).json({
                message: "Quantity must be a whole number and cannot be less than tickets already sold"
            });
        }

        if (name !== undefined) ticket.name = name;
        if (description !== undefined) ticket.description = description;
        if (price !== undefined) ticket.price = price;
        if (quantity !== undefined) ticket.quantity = quantity;
        if (salesStart !== undefined) ticket.salesStart = salesStart;
        if (salesEnd !== undefined) ticket.salesEnd = salesEnd;

        await ticket.save();

        res.status(200).json({
            message: "Ticket category updated successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: "Ticket update failed",
            error: error.message
        });
    }
};

// Delete ticket category
const deleteTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({
            _id: req.params.id,
            organiser: req.organiserId
        });

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket category not found"
            });
        }

        if (ticket.quantitySold > 0) {
            return res.status(400).json({
                message: "Cannot delete a ticket category that has already been sold"
            });
        }

        await ticket.deleteOne();

        res.status(200).json({
            message: "Ticket category deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Ticket deletion failed",
            error: error.message
        });
    }
};

module.exports = {
    createTicket,
    getEventTickets,
    getPublicEventTickets,
    updateTicket,
    deleteTicket
};
