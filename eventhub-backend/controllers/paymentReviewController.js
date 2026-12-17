const Ticket = require("../models/Ticket");
const Order = require("../models/Order");

// Get orders awaiting manual payment verification
const getPendingPayments = async (req, res) => {
  try {
    const orders = await Order.find({
      organiser: req.organiserId,
      paymentStatus: "awaiting_review",
      paymentMethod: {
        $in: ["paypal", "chime"]
      }
    })
      .populate("event", "title date location")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve pending payments",
      error: error.message
    });
  }
};


const approvePayment = async (req, res) => {
  const mongoose = require("mongoose");
  const session = await mongoose.startSession();

  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        message: "Order ID is required"
      });
    }

    let approvedOrder;

    await session.withTransaction(async () => {

      // Find an order belonging to this organiser
      const order = await Order.findOne({
        _id: orderId,
        organiser: req.organiserId
      }).session(session);

      if (!order) {
        throw new Error("ORDER_NOT_FOUND");
      }

      if (
        !["paypal", "chime"].includes(order.paymentMethod) ||
        order.paymentStatus !== "awaiting_review"
      ) {
        throw new Error("ORDER_NOT_PENDING");
      }

      // Update ticket quantities sold
      for (const item of order.tickets) {
        const result = await Ticket.updateOne(
          {
            _id: item.ticket,
            event: order.event,
            organiser: req.organiserId,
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

      // Mark the order as paid
      order.paymentStatus = "paid";
      await order.save({ session });

      approvedOrder = order;
    });

    res.status(200).json({
      message: "Payment approved successfully",
      order: approvedOrder
    });

  } catch (error) {

    if (error.message === "ORDER_NOT_FOUND") {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (error.message === "ORDER_NOT_PENDING") {
      return res.status(400).json({
        message: "This order is not awaiting manual payment review"
      });
    }

    if (error.message === "INSUFFICIENT_TICKETS") {
      return res.status(400).json({
        message: "Not enough tickets available to approve this order"
      });
    }

    res.status(500).json({
      message: "Failed to approve payment",
      error: error.message
    });

  } finally {
    await session.endSession();
  }
};

const rejectPayment = async (req, res) => {
  try {
    const { orderId, reason } = req.body;

    if (!orderId || !reason || !reason.trim()) {
      return res.status(400).json({
        message: "Order ID and rejection reason are required"
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      organiser: req.organiserId
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (
      !["paypal", "chime"].includes(order.paymentMethod) ||
      order.paymentStatus !== "awaiting_review"
    ) {
      return res.status(400).json({
        message: "This order is not awaiting manual payment review"
      });
    }

    order.paymentStatus = "rejected";
    order.paymentRejectionReason = reason.trim();

    await order.save();

    res.status(200).json({
      message: "Payment rejected successfully",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to reject payment",
      error: error.message
    });
  }
};

module.exports = {
  getPendingPayments,
  approvePayment,
  rejectPayment
};
