import { useState } from "react";
import "./MyTickets.css";
import { jsPDF } from "jspdf";

import api from "../../services/api";
import Loader from "../../components/Loader";
import Alert from "../../components/Alert";

function MyTickets() {
  const [email, setEmail] = useState("");
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const downloadTicket = (ticket) => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.setTextColor(37, 99, 235);
    doc.text("EventHub", 20, 25);

    doc.setFontSize(18);
    doc.setTextColor(31, 41, 55);
    doc.text("DIGITAL EVENT TICKET", 20, 40);

    doc.setDrawColor(37, 99, 235);
    doc.line(20, 47, 190, 47);

    doc.setFontSize(12);
    doc.setTextColor(75, 85, 99);

    doc.text(`Event: ${ticket.event?.title || "Event"}`, 20, 62);
    doc.text(`Attendee: ${ticket.attendeeName}`, 20, 75);
    doc.text(`Email: ${ticket.attendeeEmail}`, 20, 88);
    doc.text(`Ticket Type: ${ticket.ticketCategory?.name || "N/A"}`, 20, 101);
    doc.text(
      `Date: ${ticket.event?.date ? new Date(ticket.event.date).toLocaleDateString() : "N/A"}`,
      20,
      114
    );
    doc.text(`Location: ${ticket.event?.location || "N/A"}`, 20, 127);

    doc.setFontSize(13);
    doc.setTextColor(37, 99, 235);
    doc.text("Ticket Code", 20, 148);

    doc.setFontSize(11);
    doc.setTextColor(31, 41, 55);
    doc.text(ticket.ticketCode, 20, 158);

    doc.setFontSize(11);
    doc.text(`Status: ${ticket.status}`, 20, 175);

    if (ticket.qrCode) {
      doc.addImage(ticket.qrCode, "PNG", 135, 135, 45, 45);
    }

    doc.setFontSize(9);
    doc.setTextColor(107, 114, 128);
    doc.text("Please present this ticket at the event entrance.", 20, 195);

    doc.save(`EventHub-Ticket-${ticket.ticketCode}.pdf`);
  };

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

              <button
                type="button"
                className="download-ticket-button"
                onClick={() => downloadTicket(ticket)}
              >
                Download Ticket (PDF)
              </button>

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