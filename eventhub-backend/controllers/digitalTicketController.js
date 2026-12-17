
const crypto = require("crypto");
const QRCode = require("qrcode");
const DigitalTicket = require("../models/DigitalTicket");

// Generate digital tickets for a successfully paid order
const generateDigitalTickets = async (order, session = null) => {

    if (order.paymentStatus !== "paid") {
        throw new Error("Tickets can only be generated for paid orders");
    }

    // Prevent duplicate ticket generation
    const existingTickets = await DigitalTicket.find({
        order: order._id
    }).session(session);

    if (existingTickets.length > 0) {
        return existingTickets;
    }

    const digitalTickets = [];

    for (const item of order.tickets) {

        for (let i = 0; i < item.quantity; i++) {

            const ticketCode = `EH-${crypto.randomUUID()}`;

            const qrCode = await QRCode.toDataURL(ticketCode);

            const digitalTicket = new DigitalTicket({
                order: order._id,
                event: order.event,
                organiser: order.organiser,
                ticketCategory: item.ticket,
                attendeeName: order.attendeeName,
                attendeeEmail: order.attendeeEmail,
                ticketCode,
                qrCode
            });

            await digitalTicket.save(
                session ? { session } : {}
            );

            digitalTickets.push(digitalTicket);
        }
    }

    return digitalTickets;
};

module.exports = {
    generateDigitalTickets
};
