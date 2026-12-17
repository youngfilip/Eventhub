const axios = require("axios");
const mongoose = require("mongoose");
const Order = require("../models/Order");
const PaymentSettings = require("../models/PaymentSettings");
const Ticket = require("../models/Ticket");
const { generateDigitalTickets } = require("./digitalTicketController");

// Initialize Paystack payment
const initializePayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        message: "Order ID is required"
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (order.paymentMethod !== "paystack") {
      return res.status(400).json({
        message: "This order is not using Paystack"
      });
    }

    if (order.paymentStatus !== "pending") {
      return res.status(400).json({
        message: "This order is not available for payment"
      });
    }

    const settings = await PaymentSettings.findOne({
      organiser: order.organiser
    });

    if (!settings || !settings.paystackEnabled) {
      return res.status(400).json({
        message: "Paystack is not enabled for this organiser"
      });
    }

    const amountInKobo = Math.round(order.totalAmount * 100);

    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email: order.attendeeEmail,
        amount: amountInKobo,
        currency: order.currency,
        reference: `EVENTHUB-${order._id}-${Date.now()}`,
        callback_url: process.env.PAYSTACK_CALLBACK_URL,
        metadata: {
          orderId: order._id.toString(),
          eventId: order.event.toString()
        }
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    order.paymentReference = response.data.data.reference;
    await order.save();

    res.status(200).json({
      message: "Paystack payment initialized successfully",
      authorizationUrl: response.data.data.authorization_url,
      reference: response.data.data.reference,
      accessCode: response.data.data.access_code
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to initialize Paystack payment",
      error: error.response?.data?.message || error.message
    });
  }
};


const verifyPayment = async (req, res) => {
  try {
    const { reference } = req.body;

    if (!reference) {
      return res.status(400).json({
        message: "Payment reference is required"
      });
    }

    // Find the order using its Paystack reference
    const order = await Order.findOne({
      paymentReference: reference,
      paymentMethod: "paystack"
    });

    if (!order) {
      return res.status(404).json({
        message: "Payment order not found"
      });
    }

    if (order.paymentStatus === "paid") {
      return res.status(200).json({
        message: "This payment has already been verified",
        order
      });
    }

    if (order.paymentStatus !== "pending") {
      return res.status(400).json({
        message: "This order is not available for verification"
      });
    }

    // Ask Paystack to verify the transaction
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
        }
      }
    );

    const payment = response.data.data;

    if (!response.data.status || !payment) {
      return res.status(400).json({
        message: "Paystack verification failed"
      });
    }

    // Confirm transaction status
    if (payment.status !== "success") {
      return res.status(400).json({
        message: "Payment has not been completed successfully",
        paymentStatus: payment.status
      });
    }

    // Confirm reference, amount and currency
    const expectedAmount = Math.round(order.totalAmount * 100);

    if (
      payment.reference !== order.paymentReference ||
      payment.amount !== expectedAmount ||
      payment.currency !== order.currency
    ) {
      return res.status(400).json({
        message: "Payment details do not match this order"
      });
    }

    // Update order and ticket inventory atomically
    const session = await mongoose.startSession();

    let verifiedOrder;

    try {
      await session.withTransaction(async () => {
        const currentOrder = await Order.findOne({
          _id: order._id,
          paymentReference: reference,
          paymentStatus: "pending"
        }).session(session);

        if (!currentOrder) {
          throw new Error("ORDER_ALREADY_PROCESSED");
        }

        for (const item of currentOrder.tickets) {
          const result = await Ticket.updateOne(
            {
              _id: item.ticket,
              event: currentOrder.event,
              organiser: currentOrder.organiser,
              $expr: {
                $lte: [
                  {
                    $add: [
                      "$quantitySold",
                      item.quantity
                    ]
                  },
                  "$quantity"
                ]
              }
            },
            {
              $inc: {
                quantitySold: item.quantity
              }
            },
            { session }
          );

          if (result.modifiedCount !== 1) {
            throw new Error("INSUFFICIENT_TICKETS");
          }
        }

        currentOrder.paymentStatus = "paid";

        await currentOrder.save({ session });

        // Generate individual digital tickets and QR codes
        const digitalTickets = await generateDigitalTickets(currentOrder, session);

        verifiedOrder = {
          ...currentOrder.toObject(),
          digitalTickets
        };
      });

    } finally {
      await session.endSession();
    }

    res.status(200).json({
      message: "Payment verified successfully",
      order: verifiedOrder
    });

  } catch (error) {
    if (error.message === "ORDER_ALREADY_PROCESSED") {
      return res.status(409).json({
        message: "This order has already been processed"
      });
    }

    if (error.message === "INSUFFICIENT_TICKETS") {
      return res.status(400).json({
        message: "Not enough tickets available to complete this order"
      });
    }

    res.status(500).json({
      message: "Failed to verify payment",
      error: error.response?.data?.message || error.message
    });
  }
};


module.exports = {
  initializePayment,
  verifyPayment
};
