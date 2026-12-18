
const {
  getPublicAgendas,
  getAgendaEvents
} = require("../services/openAgendaService");

const Event = require("../models/Event");

// Convert OpenAgenda events into EventHub's standard event format
const formatExternalEvent = (event) => {
  const title = event.title?.en || event.title?.fr || "";

  const description =
    event.description?.en ||
    event.description?.fr ||
    "";

  const date =
    event.nextTiming?.begin ||
    event.firstTiming?.begin ||
    event.lastTiming?.begin;

  const location = [
    event.location?.name,
    event.location?.city
  ].filter(Boolean).join(", ");

  const image =
    event.image?.base && event.image?.filename
      ? `${event.image.base}${event.image.filename}`
      : "";

  return {
    id: `openagenda-${event.uid}`,
    externalEventId: event.uid,
    source: "openagenda",
    sourceName: event.originAgenda?.title || "OpenAgenda",
    title,
    description,
    date,
    location: location || event.location?.address || "Location not provided",
    image,
    externalUrl: event.canonicalUrl
  };
};

// Search public OpenAgenda calendars
const searchExternalAgendas = async (req, res) => {
  try {
    const { search } = req.query;

    const data = await getPublicAgendas(search || "");

    res.status(200).json({
      source: "OpenAgenda",
      total: data.total,
      agendas: data.agendas || []
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Retrieve events from a selected public calendar
const getExternalAgendaEvents = async (req, res) => {
  try {
    const { agendaUID } = req.params;
    const { search } = req.query;

    const data = await getAgendaEvents(
      agendaUID,
      search || ""
    );

    res.status(200).json({
      source: "OpenAgenda",
      total: data.total,
      events: data.events || []
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Discover and combine EventHub and external events
const discoverEvents = async (req, res) => {
    try {
        const { search = "" } = req.query;

        // Get published EventHub events
        let eventHubEvents = await Event.find({
            status: "published"
        });

        // Add a source label to EventHub events
        eventHubEvents = eventHubEvents.map((event) => ({
            ...event.toObject(),
            source: "eventhub",
            sourceName: "EventHub"
        }));

        // Filter EventHub events when a search term is provided
        if (search.trim()) {
            const searchTerm = search.toLowerCase();

            eventHubEvents = eventHubEvents.filter((event) =>
                `${event.title} ${event.location} ${event.description}`
                    .toLowerCase()
                    .includes(searchTerm)
            );
        }

        // Retrieve external events
        let externalEvents = [];

        if (process.env.OPENAGENDA_AGENDA_UID) {
            try {
                const data = await getAgendaEvents(
                    process.env.OPENAGENDA_AGENDA_UID,
                    search
                );

                externalEvents = (data.events || [])
                    .map(formatExternalEvent)
                    .filter((event) =>
                        event.externalEventId &&
                        event.title &&
                        event.date &&
                        event.externalUrl
                    );

            } catch (externalError) {
                console.error(
                    "External event discovery failed:",
                    externalError.message
                );
            }
        }

        // Combine both event sources and sort by date
        const events = [
            ...eventHubEvents,
            ...externalEvents
        ].sort((a, b) =>
            new Date(a.date) - new Date(b.date)
        );

        res.status(200).json({
            total: events.length,
            events
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to discover events",
            error: error.message
        });
    }
};

module.exports = {
  searchExternalAgendas,
  getExternalAgendaEvents,
  discoverEvents
};
