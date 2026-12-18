
const Event = require("../models/Event");

// Create event
const createEvent = async (req, res) => {
    try {
        const { title, description, location, date, time, image } = req.body;

        if (!title || !description || !location || !date || !time) {
            return res.status(400).json({
                message: "Please provide all required event details"
            });
        }

        const event = await Event.create({
            organiser: req.organiserId,
            title,
            description,
            location,
            date,
            time,
            image
        });

        res.status(201).json({
            message: "Event created successfully",
            event
        });

    } catch (error) {
        res.status(500).json({
            message: "Event creation failed",
            error: error.message
        });
    }
};

// Get all events belonging to the logged-in organiser
const getMyEvents = async (req, res) => {
    try {
        const events = await Event.find({
            organiser: req.organiserId
        });

        res.status(200).json({
            events
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve events",
            error: error.message
        });
    }
};

// Get all published events for public viewing
const getPublishedEvents = async (req, res) => {
    try {
        const events = await Event.find({
            status: "published"
        }).sort({ date: 1 });

        res.status(200).json({
            events
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve published events",
            error: error.message
        });
    }
};

// Get a single published event by ID
const getEventById = async (req, res) => {
    try {
        const event = await Event.findOne({
            _id: req.params.id,
            status: "published"
        });

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.status(200).json({
            event
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve event",
            error: error.message
        });
    }
};

// Update event
const updateEvent = async (req, res) => {
    try {
        const event = await Event.findOne({
            _id: req.params.id,
            organiser: req.organiserId
        });

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        const { title, description, location, date, time, image, status } = req.body;

        if (title !== undefined) event.title = title;
        if (description !== undefined) event.description = description;
        if (location !== undefined) event.location = location;
        if (date !== undefined) event.date = date;
        if (time !== undefined) event.time = time;
        if (image !== undefined) event.image = image;
        if (status !== undefined) event.status = status;

        await event.save();

        res.status(200).json({
            message: "Event updated successfully",
            event
        });

    } catch (error) {
        res.status(500).json({
            message: "Event update failed",
            error: error.message
        });
    }
};

// Delete event
const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findOneAndDelete({
            _id: req.params.id,
            organiser: req.organiserId
        });

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.status(200).json({
            message: "Event deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Event deletion failed",
            error: error.message
        });
    }
};

module.exports = {
    createEvent,
    getMyEvents,
    getPublishedEvents,
    getEventById,
    updateEvent,
    deleteEvent
};
