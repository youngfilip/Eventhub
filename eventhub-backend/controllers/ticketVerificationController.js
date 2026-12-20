
const DigitalTicket = require("../models/DigitalTicket");

// Verify a digital ticket and mark it as used
const verifyTicket = async (req, res) => {
    try {
        const { ticketCode } = req.body;

        if (!ticketCode) {
            return res.status(400).json({
                message: "Ticket code is required"
            });
        }

        const ticket = await DigitalTicket.findOne({
            ticketCode: ticketCode.trim(),
            organiser: req.organiserId
        })
            .populate("event", "title location date time")
            .populate("ticketCategory", "name price");

        if (!ticket) {
            return res.status(404).json({
                message: "Invalid ticket or ticket not found"
            });
        }

        if (ticket.status === "used") {
            return res.status(400).json({
                message: "This ticket has already been used",
                ticket
            });
        }

        if (ticket.status === "cancelled") {
            return res.status(400).json({
                message: "This ticket has been cancelled",
                ticket
            });
        }

        ticket.status = "used";
        ticket.checkedInAt = new Date();
        ticket.checkedInBy = req.organiserId;

        await ticket.save();

        res.status(200).json({
            message: "Ticket verified successfully. Entry allowed.",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to verify ticket",
            error: error.message
        });
    }
};

module.exports = {
    verifyTicket
};
