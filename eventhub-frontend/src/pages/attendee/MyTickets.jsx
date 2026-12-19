import { useState } from "react";
import "./MyTickets.css";

import api from "../../services/api";
import Loader from "../../components/Loader";
import Alert from "../../components/Alert";

function MyTickets() {
    const [email, setEmail] = useState("");
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);

    const handleSearch = async (event) => {
        event.preventDefault();

        setError("");
        setTickets([]);
        setSearched(false);

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.get("/digital-tickets", {
                params: {
                    email: email.trim()
                }
            });

            setTickets(response.data.tickets || []);
            setSearched(true);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to retrieve your tickets. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <Loader message="Retrieving your tickets..." />;
    }

    return (
        <div className="my-tickets-page">
            <h1>My Tickets</h1>

            <p>
                Enter the email address you used when purchasing
                your tickets.
            </p>

            <form onSubmit={handleSearch}>
                <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <button type="submit">
                    Find My Tickets
                </button>
            </form>

            {error && (
                <Alert type="error" message={error} />
            )}

            {searched && tickets.length === 0 && (
                <p>No tickets were found for this email address.</p>
            )}

            {tickets.length > 0 && (
                <section className="ticket-list">
                    <h2>Your Digital Tickets ({tickets.length})</h2>

                    {tickets.map((ticket) => (
                        <article key={ticket._id} className="digital-ticket">
                            <h3>{ticket.event?.title || "Event"}</h3>

                            <p>
                                Ticket: {ticket.ticketCategory?.name || "N/A"}
                            </p>

                            <p>
                                Attendee: {ticket.attendeeName}
                            </p>

                            <p>
                                Event date: {
                                    ticket.event?.date
                                        ? new Date(ticket.event.date).toLocaleDateString()
                                        : "N/A"
                                }
                            </p>

                            <p>
                                Location: {ticket.event?.location || "N/A"}
                            </p>

                            <p>
                                Ticket code: {ticket.ticketCode}
                            </p>

                            <p>
                                Status: {ticket.status}
                            </p>

                            {ticket.qrCode && (
                                <img
                                    src={ticket.qrCode}
                                    alt={`QR code for ticket ${ticket.ticketCode}`}
                                    className="ticket-qr-code"
                                />
                            )}
                        </article>
                    ))}
                </section>
            )}
        </div>
    );
}

export default MyTickets;