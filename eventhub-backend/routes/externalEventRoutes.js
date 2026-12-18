
const express = require("express");
const router = express.Router();

const {
    searchExternalAgendas,
    getExternalAgendaEvents,
    discoverEvents
} = require("../controllers/externalEventController");

// Search public OpenAgenda calendars
router.get("/agendas", searchExternalAgendas);

// Discover combined EventHub and external events
router.get("/discover", discoverEvents);

// Retrieve events from a selected calendar
router.get(
    "/agendas/:agendaUID/events",
    getExternalAgendaEvents
);

module.exports = router;
