
const axios = require("axios");

const OPENAGENDA_BASE_URL = "https://api.openagenda.com/v2";

// Retrieve public agendas from OpenAgenda
const getPublicAgendas = async (search = "") => {
    try {
        const response = await axios.get(
            `${OPENAGENDA_BASE_URL}/agendas`,
            {
                headers: {
                    key: process.env.OPENAGENDA_API_KEY
                },
                params: {
                    size: 20,
                    search: search || undefined
                }
            }
        );

        return response.data;

    } catch (error) {
        console.error(
            "OpenAgenda API error:",
            error.response?.data || error.message
        );

        throw new Error("Unable to retrieve public agendas from OpenAgenda");
    }
};


// Retrieve published events from a specific agenda
const getAgendaEvents = async (agendaUID, search = "") => {
    try {
        const response = await axios.get(
            `${OPENAGENDA_BASE_URL}/agendas/${agendaUID}/events`,
            {
                headers: {
                    key: process.env.OPENAGENDA_API_KEY
                },
                params: {
                    size: 20,
                    relative: ["current", "upcoming"],
                    search: search || undefined
                }
            }
        );

        return response.data;

    } catch (error) {
        console.error(
            "OpenAgenda events API error:",
            error.response?.data || error.message
        );

        throw new Error("Unable to retrieve events from OpenAgenda");
    }
};


module.exports = {
    getPublicAgendas,
    getAgendaEvents
};
